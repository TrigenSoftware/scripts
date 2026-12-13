# @trigen/scripts

[![NPM version][npm]][npm-url]
[![Node version][node]][node-url]
[![Build status][build]][build-url]

[npm]: https://img.shields.io/npm/v/%40trigen/scripts.svg
[npm-url]: https://www.npmjs.com/package/@trigen/scripts

[node]: https://img.shields.io/node/v/%40trigen/scripts.svg
[node-url]: https://nodejs.org

[build]: https://img.shields.io/github/actions/workflow/status/TrigenSoftware/scripts/tests.yml?branch=main
[build-url]: https://github.com/TrigenSoftware/scripts/actions

Scripts and configs for TrigenSoftware's projects.

## Available packages

| Package | Version |
|---------|---------|
| [`@trigen/scripts`](packages/scripts#readme) | [![NPM version][npm]][npm-url] |
| [`@trigen/browserslist-config`](packages/browserslist-config#readme) | [![NPM version][browserslist-config-npm]][browserslist-config-npm-url] |
| [`@trigen/oxlint-config`](packages/oxlint-config#readme) | [![NPM version][oxlint-config-npm]][oxlint-config-npm-url] |
| [`@trigen/stylelint-config`](packages/stylelint-config#readme) | [![NPM version][stylelint-config-npm]][stylelint-config-npm-url] |
| [`@trigen/lint-package-json`](packages/lint-package-json#readme) | [![NPM version][lint-package-json-npm]][lint-package-json-npm-url] |
| [`@trigen/npm-package-json-lint-config`](packages/npm-package-json-lint-config#readme) | [![NPM version][npm-package-json-lint-config-npm]][npm-package-json-lint-config-npm-url] |

<!-- browserslist-config -->

[browserslist-config-npm]: https://img.shields.io/npm/v/%40trigen/browserslist-config.svg
[browserslist-config-npm-url]: https://www.npmjs.com/package/@trigen/browserslist-config

<!-- oxlint-config -->

[oxlint-config-npm]: https://img.shields.io/npm/v/%40trigen/oxlint-config.svg
[oxlint-config-npm-url]: https://www.npmjs.com/package/@trigen/oxlint-config

<!-- stylelint-config -->

[stylelint-config-npm]: https://img.shields.io/npm/v/%40trigen/stylelint-config.svg
[stylelint-config-npm-url]: https://www.npmjs.com/package/@trigen/stylelint-config

<!-- lint-package-json -->

[lint-package-json-npm]: https://img.shields.io/npm/v/%40trigen/lint-package-json.svg
[lint-package-json-npm-url]: https://www.npmjs.com/package/@trigen/lint-package-json

<!-- npm-package-json-lint-config -->

[npm-package-json-lint-config-npm]: https://img.shields.io/npm/v/%40trigen/npm-package-json-lint-config.svg
[npm-package-json-lint-config-npm-url]: https://www.npmjs.com/package/@trigen/npm-package-json-lint-config

## Available skills

- [`project`](skills/project/SKILL.md)
- [`flat-layers-design`](skills/flat-layers-design/SKILL.md)
- [`code-design`](skills/code-design/SKILL.md)
- [`design-system`](skills/design-system/SKILL.md)
- [`layout-stability`](skills/layout-stability/SKILL.md)
- [`native-overlays`](skills/native-overlays/SKILL.md)
- [`form-states`](skills/form-states/SKILL.md)
- [`ux-writing`](skills/ux-writing/SKILL.md)
- [`eslint-to-oxlint`](skills/eslint-to-oxlint/SKILL.md)
- [`css-mixin`](skills/css-mixin/SKILL.md)
- [`css-containers`](skills/css-containers/SKILL.md)
- [`css-light-dark`](skills/css-light-dark/SKILL.md)
- [`ui-component`](skills/ui-component/SKILL.md)
- [`react-component`](skills/react-component/SKILL.md)
- [`nanoviews-component`](skills/nanoviews-component/SKILL.md)
- [`svg-sprite-icons`](skills/svg-sprite-icons/SKILL.md)
- [`storybook`](skills/storybook/SKILL.md)
- [`unit-tests`](skills/unit-tests/SKILL.md)
- [`ui-verification`](skills/ui-verification/SKILL.md)
- [`tree-shaking`](skills/tree-shaking/SKILL.md)
- [`size-limit`](skills/size-limit/SKILL.md)
- [`codex`](skills/codex/SKILL.md)
- [`chrome-mcp`](skills/chrome-mcp/SKILL.md)
- [`browserstack-mcp`](skills/browserstack-mcp/SKILL.md)
- [`work-efficiency`](skills/work-efficiency/SKILL.md)
- [`skill-efficiency`](skills/skill-efficiency/SKILL.md)
- [`item-by-item`](skills/item-by-item/SKILL.md)
- [`weekly-audit`](skills/weekly-audit/SKILL.md)

## Skill sets

### Frontend library

```sh
pnpx skills add TrigenSoftware/scripts --skill \
  project unit-tests tree-shaking size-limit item-by-item
```

### Node.js library

```sh
pnpx skills add TrigenSoftware/scripts --skill \
  project unit-tests item-by-item
```

### React application

```sh
pnpx skills add TrigenSoftware/scripts --skill \
  project flat-layers-design design-system \
  layout-stability native-overlays form-states ux-writing \
  css-mixin css-containers css-light-dark ui-component react-component svg-sprite-icons storybook \
  unit-tests ui-verification tree-shaking \
  chrome-mcp browserstack-mcp item-by-item weekly-audit
```
