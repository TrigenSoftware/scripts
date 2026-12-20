import { builtinModules } from 'node:module'

const builtinModuleNames = new Set(
  builtinModules.flatMap(moduleName => [
    moduleName,
    moduleName.replace(/^node:/, '')
  ])
)
const defaultGroups = [
  'builtin',
  'external',
  'internal',
  'parent',
  'sibling',
  'index'
]

function isBuiltin(source) {
  return source.startsWith('node:')
    || builtinModuleNames.has(source.split('/')[0])
}

function isExternal(source) {
  return !source.startsWith('.')
    && !source.startsWith('/')
    && !source.startsWith('~')
    && !source.startsWith('#')
    && !source.startsWith('@/')
}

function isIndex(source) {
  return source === '.'
    || source === './'
    || source === './index'
    || source.startsWith('./index.')
}

function getGroup(source) {
  if (isBuiltin(source)) {
    return 'builtin'
  }

  if (isExternal(source)) {
    return 'external'
  }

  if (source.startsWith('../')) {
    return 'parent'
  }

  if (isIndex(source)) {
    return 'index'
  }

  if (source.startsWith('./')) {
    return 'sibling'
  }

  return 'internal'
}

function matchesPathGroup(source, pattern) {
  if (pattern === '~/**') {
    return source.startsWith('~/')
  }

  if (pattern === '#*/**') {
    return /^#[^/]+\/.+/.test(source)
  }

  if (pattern === '@/**') {
    return source.startsWith('@/') || source === '@'
  }

  return false
}

function getPathGroup(source, pathGroups) {
  return pathGroups.find(({ pattern }) => matchesPathGroup(source, pattern))
}

function getTypeRank(isType, options) {
  if (options.types === 'first') {
    return isType ? 0 : 1
  }

  if (options.types === 'last') {
    return isType ? 1 : 0
  }

  return 0
}

function getRank(node, isType, options) {
  const source = node.source.value
  const pathGroup = getPathGroup(source, options.pathGroups)
  const group = pathGroup?.group ?? getGroup(source)
  const groupIndex = options.groups.indexOf(group)
  const positionRank = pathGroup?.position === 'before'
    ? 0
    : pathGroup?.position === 'after'
      ? 2
      : 1

  return {
    group,
    groupIndex: groupIndex === -1 ? Number.POSITIVE_INFINITY : groupIndex,
    positionRank,
    kind: isType ? 'type' : 'value',
    typeRank: getTypeRank(isType, options)
  }
}

function compareRanks(left, right) {
  return left.groupIndex - right.groupIndex
    || left.positionRank - right.positionRank
    || left.typeRank - right.typeRank
}

function getLinebreak(text) {
  return text.includes('\r\n') ? '\r\n' : '\n'
}

function compareItems(left, right) {
  return compareRanks(left.rank, right.rank)
    || left.index - right.index
}

function getFirstUnorderedPair(items) {
  for (let index = 1; index < items.length; index++) {
    const previousItem = items[index - 1]
    const item = items[index]

    if (compareRanks(previousItem.rank, item.rank) > 0) {
      return [
        previousItem,
        item
      ]
    }
  }

  return null
}

function hasBlankLineBetween(sourceCode, left, right) {
  return sourceCode.text
    .slice(left.node.range[1], right.node.range[0])
    .split(/\r?\n/)
    .slice(1, -1)
    .some(line => line.trim() === '')
}

function getInvalidNewlinePair(sourceCode, items, options) {
  if (options.newlinesBetween === 'ignore') {
    return null
  }

  for (let index = 1; index < items.length; index++) {
    const previousItem = items[index - 1]
    const item = items[index]
    const hasBlankLine = hasBlankLineBetween(sourceCode, previousItem, item)
    const invalid = options.newlinesBetween === 'never'
      ? hasBlankLine
      : !hasBlankLine

    if (invalid) {
      return [
        previousItem,
        item
      ]
    }
  }

  return null
}

function hasInnerComments(sourceCode, items) {
  const firstNode = items[0].node
  const lastNode = items.at(-1).node

  return sourceCode.getAllComments().some(comment => comment.range[0] > firstNode.range[0]
    && comment.range[1] < lastNode.range[1])
}

function getFixedText(sourceCode, items, options) {
  const linebreak = getLinebreak(sourceCode.text)
  const separator = options.newlinesBetween === 'always'
    ? `${linebreak}${linebreak}`
    : linebreak

  return [...items]
    .sort(compareItems)
    .map(({ node }) => sourceCode.getText(node))
    .join(separator)
}

function getUnorderedMessage(left, right, noun) {
  if (
    left.groupIndex === right.groupIndex
    && left.positionRank === right.positionRank
    && left.typeRank !== right.typeRank
  ) {
    return `Expected ${right.kind} ${noun} to come before ${left.kind} ${noun}.`
  }

  return `Expected ${right.group} ${noun} to come before ${left.group} ${noun}.`
}

/**
 * Build the options schema of an order rule.
 * @param {string} typesOption - Name of the option that places type declarations.
 * @returns {object[]} Rule schema.
 */
export function getSchema(typesOption) {
  return [
    {
      type: 'object',
      properties: {
        groups: {
          type: 'array',
          items: {
            type: 'string'
          }
        },
        pathGroups: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              pattern: {
                type: 'string'
              },
              group: {
                type: 'string'
              },
              position: {
                enum: [
                  'before',
                  'after'
                ]
              }
            },
            required: ['pattern', 'group'],
            additionalProperties: true
          }
        },
        newlinesBetween: {
          enum: [
            'ignore',
            'always',
            'never'
          ]
        },
        [typesOption]: {
          enum: [
            'first',
            'last',
            'none'
          ]
        }
      },
      additionalProperties: true
    }
  ]
}

/**
 * Read the options of an order rule.
 * @param {object} context - Rule context.
 * @param {string} typesOption - Name of the option that places type declarations.
 * @returns {object} Options with defaults applied.
 */
export function getOptions(context, typesOption) {
  const options = context.options[0]

  return {
    groups: options?.groups ?? defaultGroups,
    pathGroups: options?.pathGroups ?? [],
    newlinesBetween: options?.newlinesBetween ?? 'ignore',
    types: options?.[typesOption] ?? 'none'
  }
}

/**
 * Rank declarations by their source and kind.
 * @param {object[]} nodes - Declarations with a source, in the order of the file.
 * @param {(node: object) => boolean} isType - Whether a declaration holds only types.
 * @param {object} options - Rule options.
 * @returns {object[]} Ranked declarations.
 */
export function getItems(nodes, isType, options) {
  return nodes.map((node, index) => ({
    index,
    node,
    rank: getRank(node, isType(node), options)
  }))
}

/**
 * Find the first declaration that breaks the order.
 * @param {object[]} items - Ranked declarations.
 * @param {string} noun - What the declarations are called in the message.
 * @returns {{ node: object, message: string } | null} Report, or null when the order is right.
 */
export function getOrderProblem(items, noun) {
  const pair = getFirstUnorderedPair(items)

  return pair && {
    node: pair[1].node,
    message: getUnorderedMessage(pair[0].rank, pair[1].rank, noun)
  }
}

/**
 * Find the first declaration with wrong empty lines before it.
 * @param {object} sourceCode - Source code of the file.
 * @param {object[]} items - Ranked declarations.
 * @param {object} options - Rule options.
 * @param {string} noun - What the declarations are called in the message.
 * @returns {{ node: object, message: string } | null} Report, or null when the empty lines are right.
 */
export function getNewlineProblem(sourceCode, items, options, noun) {
  const pair = getInvalidNewlinePair(sourceCode, items, options)

  return pair && {
    node: pair[1].node,
    message: `${noun[0].toUpperCase()}${noun.slice(1)} declarations have invalid empty lines.`
  }
}

/**
 * Create a fix that sorts declarations. Comments between them have no certain owner, so such a block is left alone.
 * The fix replaces the whole block, so nothing but the declarations may stand in it.
 * @param {object} sourceCode - Source code of the file.
 * @param {object[]} items - Ranked declarations.
 * @param {object} options - Rule options.
 * @returns {((fixer: object) => object) | null} Fix, or null when it is not safe.
 */
export function createOrderFix(sourceCode, items, options) {
  if (hasInnerComments(sourceCode, items)) {
    return null
  }

  return fixer => fixer.replaceTextRange(
    [
      items[0].node.range[0],
      items.at(-1).node.range[1]
    ],
    getFixedText(sourceCode, items, options)
  )
}
