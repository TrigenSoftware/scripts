import {
  describe,
  it,
  expect,
  beforeAll
} from 'vitest'
import {
  lint,
  lintWithFix
} from './ruleTester.mock.js'

const rules = {
  'trigen/export-order': [
    'error',
    {
      groups: [
        'builtin',
        'external',
        'internal',
        'parent',
        'sibling',
        'index'
      ],
      pathGroups: [
        {
          pattern: '~/**',
          group: 'external',
          position: 'after'
        }
      ],
      newlinesBetween: 'never',
      typeExports: 'first'
    }
  ]
}

describe('oxlint-config', () => {
  describe('plugin', () => {
    describe('export-order', () => {
      let messages

      beforeAll(async () => {
        messages = await lint(rules, {
          'ordered.ts': "export { join } from 'node:path'\nexport type { A } from 'pkg'\nexport * from 'pkg'\nexport { b } from '~/app.js'\nexport { c } from '@/internal.js'\nexport * as d from '../parent.js'\nexport type * from './types.js'\nexport * from './sibling.js'\nexport { f } from './index.js'\n",
          'unordered-groups.js': "export * from './sibling.js'\nexport { a } from 'pkg'\n",
          'type-after-value.ts': "export { a } from './a.js'\nexport type { B } from './b.js'\n",
          'type-all-after-value.ts': "export * from './a.js'\nexport type * from './types.js'\n",
          'inline-type-after-value.ts': "export * from './a.js'\nexport { type B } from './b.js'\n",
          'blank-line.js': "export * from './a.js'\n\nexport * from './b.js'\n",
          'separated.ts': "export * from './a.js'\nexport const value = 1\nexport type * from './types.js'\n",
          'local-exports.ts': 'const value = 1\ntype Value = number\n\nexport { value }\nexport type { Value }\n'
        })
      })

      it('should allow re-exports ordered by groups', () => {
        expect(messages['ordered.ts']).toEqual([])
      })

      it('should report unordered re-export groups', () => {
        expect(messages['unordered-groups.js']).toEqual(['Expected external export to come before sibling export.'])
      })

      it('should report value re-export before type re-export', () => {
        expect(messages['type-after-value.ts']).toEqual(['Expected type export to come before value export.'])
      })

      it('should report value re-export before type re-export of everything', () => {
        expect(messages['type-all-after-value.ts']).toEqual(['Expected type export to come before value export.'])
      })

      it('should report value re-export before re-export with only inline types', () => {
        expect(messages['inline-type-after-value.ts']).toEqual(['Expected type export to come before value export.'])
      })

      it('should report blank line between re-exports when newlines are never', () => {
        expect(messages['blank-line.js']).toEqual(['Export declarations have invalid empty lines.'])
      })

      it('should allow any order of re-exports separated by other code', () => {
        expect(messages['separated.ts']).toEqual([])
      })

      it('should ignore exports without source', () => {
        expect(messages['local-exports.ts']).toEqual([])
      })

      it('should sort re-exports with autofix', async () => {
        const { files } = await lintWithFix(rules, {
          'fix-me.ts': "export * from './a.js'\nexport {\n  b,\n  c\n} from './b.js'\n\nexport type * from './types.js'\nexport { d } from 'pkg'\n"
        })

        expect(files['fix-me.ts']).toBe("export { d } from 'pkg'\nexport type * from './types.js'\nexport * from './a.js'\nexport {\n  b,\n  c\n} from './b.js'\n")
      })

      it('should keep code between re-exports with autofix', async () => {
        const { files } = await lintWithFix(rules, {
          'fix-me.ts': "export * from './a.js'\nexport type * from './a.types.js'\n\nexport const value = 1\n\nexport * from './b.js'\nexport type * from './b.types.js'\n"
        })

        expect(files['fix-me.ts']).toBe("export type * from './a.types.js'\nexport * from './a.js'\n\nexport const value = 1\n\nexport type * from './b.types.js'\nexport * from './b.js'\n")
      })

      it('should not fix re-exports with comments between them', async () => {
        const content = "export * from './a.js'\n// Types\nexport type * from './types.js'\n"
        const { files, messages } = await lintWithFix(rules, {
          'commented.ts': content
        })

        expect(files['commented.ts']).toBe(content)
        expect(messages['commented.ts']).toEqual(['Expected type export to come before value export.'])
      })
    })
  })
})
