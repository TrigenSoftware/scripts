import {
  createOrderFix,
  getItems,
  getNewlineProblem,
  getOptions,
  getOrderProblem,
  getSchema
} from './module-order.js'

function isReExport(node) {
  return node.type === 'ExportAllDeclaration'
    || (node.type === 'ExportNamedDeclaration' && Boolean(node.source))
}

function isTypeExport(node) {
  return node.exportKind === 'type'
    || (
      node.type === 'ExportNamedDeclaration'
      && node.specifiers.length > 0
      && node.specifiers.every(specifier => specifier.exportKind === 'type')
    )
}

// Unlike imports, re-exports may stand among other code, so each unbroken run of them is ordered on its own
function getReExportRuns(body) {
  const runs = [[]]

  body.forEach((node) => {
    if (isReExport(node)) {
      runs.at(-1).push(node)
    } else {
      runs.push([])
    }
  })

  return runs.filter(run => run.length > 1)
}

export default {
  meta: {
    type: 'layout',
    fixable: 'code',
    docs: {
      description: 'Enforce re-export order by configured groups.'
    },
    schema: getSchema('typeExports')
  },
  create(context) {
    const options = getOptions(context, 'typeExports')

    return {
      Program(program) {
        const sourceCode = context.sourceCode

        getReExportRuns(program.body).forEach((run) => {
          const items = getItems(run, isTypeExport, options)
          const problem = getOrderProblem(items, 'export')
            ?? getNewlineProblem(sourceCode, items, options, 'export')

          if (!problem) {
            return
          }

          context.report({
            ...problem,
            fix: createOrderFix(sourceCode, items, options)
          })
        })
      }
    }
  }
}
