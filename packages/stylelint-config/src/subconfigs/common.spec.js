import {
  describe,
  it,
  expect
} from 'vitest'
import stylelint from 'stylelint'
import config from './common.js'

async function fix(rule, declarations) {
  const { code } = await stylelint.lint({
    code: `.root { ${declarations.join('; ')} }`,
    config: {
      rules: {
        [rule]: config.rules[rule]
      }
    },
    fix: true
  })

  return code.slice('.root { '.length, -' }'.length).split('; ')
}

describe('stylelint-config', () => {
  describe('subconfigs', () => {
    describe('common', () => {
      describe('value-keyword-case', () => {
        it('should lower the case of keywords', async () => {
          expect(await fix('value-keyword-case', [
            'display: BLOCK',
            'color: currentColor',
            'transition: Opacity 200ms',
            'grid-template-columns: [start] Auto [end]'
          ])).toEqual([
            'display: block',
            'color: currentcolor',
            'transition: opacity 200ms',
            'grid-template-columns: [start] auto [end]'
          ])
        })

        it('should keep the case of names that begin with two dashes', async () => {
          const declarations = [
            'transition: --pullProgress 200ms',
            'transition-property: opacity, --pullProgress',
            'will-change: --pullProgress',
            'anchor-name: --menuAnchor',
            'position-anchor: --menuAnchor',
            'position-try-fallbacks: --menuAbove',
            'top: anchor(--menuAnchor bottom)',
            'animation-timeline: --scrollMain',
            'font-palette: --brandPalette'
          ]

          expect(await fix('value-keyword-case', declarations)).toEqual(declarations)
        })

        it('should keep the case of names of containers, counters, pages and view transitions', async () => {
          const declarations = [
            'container: sideBar / inline-size',
            'container-name: sideBar',
            'counter-set: itemCount 2',
            'page: chapterOne',
            'view-transition-class: pullHeader',
            'view-transition-group: pullHeader',
            'view-transition-name: pullHeader'
          ]

          expect(await fix('value-keyword-case', declarations)).toEqual(declarations)
        })

        it('should keep the case of grid line names', async () => {
          const declarations = [
            'grid-template-columns: [fullStart] 1fr [fullEnd]',
            'grid-template-rows: [fullStart mainStart] auto [mainEnd fullEnd]'
          ]

          expect(await fix('value-keyword-case', declarations)).toEqual(declarations)
        })

        it('should keep the case of what a custom property holds', async () => {
          const declarations = ['--enterAnimation: FadeIn 200ms', '--menuPosition: --menuAnchor']

          expect(await fix('value-keyword-case', declarations)).toEqual(declarations)
        })

        it('should keep the case of class names in `composes`', async () => {
          const declarations = ['composes: focusOutline from \'./mixins.module.css\'']

          expect(await fix('value-keyword-case', declarations)).toEqual(declarations)
        })
      })
    })
  })
})
