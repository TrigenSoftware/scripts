import {
  createOrderFix,
  getItems,
  getNewlineProblem,
  getOptions,
  getOrderProblem,
  getSchema
} from './module-order.js'

function isTypeImport(node) {
  return node.importKind === 'type'
    || (
      node.specifiers.length > 0
      && node.specifiers.every(specifier => specifier.importKind === 'type')
    )
}

// The fix rewrites the whole block, so anything else standing in it would be lost
function isUnbroken(items) {
  const { body } = items[0].node.parent
  const start = body.indexOf(items[0].node)

  return items.every(({ node }, index) => body[start + index] === node)
}

export default {
  meta: {
    type: 'layout',
    fixable: 'code',
    docs: {
      description: 'Enforce import order by configured groups.'
    },
    schema: getSchema('typeImports')
  },
  create(context) {
    const options = getOptions(context, 'typeImports')
    const imports = []

    return {
      ImportDeclaration(node) {
        // Side effect imports keep their place
        if (node.specifiers.length === 0) {
          return
        }

        imports.push(node)
      },
      'Program:exit'() {
        const sourceCode = context.sourceCode
        const items = getItems(imports, isTypeImport, options)

        if (items.length < 2) {
          return
        }

        const unbroken = isUnbroken(items)
        const problem = getOrderProblem(items, 'import')
          ?? (unbroken ? getNewlineProblem(sourceCode, items, options, 'import') : null)

        if (!problem) {
          return
        }

        context.report({
          ...problem,
          fix: unbroken ? createOrderFix(sourceCode, items, options) : null
        })
      }
    }
  }
}
