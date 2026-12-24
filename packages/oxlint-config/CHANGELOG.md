# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [12.7.0](https://github.com/TrigenSoftware/scripts/compare/v12.6.0...v12.7.0) (2026-12-24)

### Features

* support store folders in `flat-layers` rule ([#249](https://github.com/TrigenSoftware/scripts/issues/249)) ([d9f3fc6](https://github.com/TrigenSoftware/scripts/commit/d9f3fc6edc7ed9366b797f1a0d5e8cff0f372f5d))

## [12.6.0](https://github.com/TrigenSoftware/scripts/compare/v12.5.0...v12.6.0) (2026-12-24)

### Features

* update `@stylistic/eslint-plugin` to v6 and use `list-style` ([#213](https://github.com/TrigenSoftware/scripts/issues/213)) ([1a071ec](https://github.com/TrigenSoftware/scripts/commit/1a071eca82b15c6413adf640d988ec0d03f67031))

## [12.5.0](https://github.com/TrigenSoftware/scripts/compare/v12.4.2...v12.5.0) (2026-12-20)

### Features

* add `export-order` rule ([#241](https://github.com/TrigenSoftware/scripts/issues/241)) ([d1de069](https://github.com/TrigenSoftware/scripts/commit/d1de069f9b2a9f3b39265de4d27d62a718ca79c3))

### Bug Fixes

* keep code between imports in `import-order` autofix ([#242](https://github.com/TrigenSoftware/scripts/issues/242)) ([d921e93](https://github.com/TrigenSoftware/scripts/commit/d921e93562b78d708e332302a79bce7f827b5a1a))

## [12.4.2](https://github.com/TrigenSoftware/scripts/compare/v12.4.1...v12.4.2) (2026-12-07)

### Bug Fixes

* skip vitest rules in mock files ([#237](https://github.com/TrigenSoftware/scripts/issues/237)) ([198d603](https://github.com/TrigenSoftware/scripts/commit/198d6034e91af005c8e71da30450ea993fcf7958))

## [12.4.1](https://github.com/TrigenSoftware/scripts/compare/v12.4.0...v12.4.1) (2026-12-02)

### Bug Fixes

* disable `vitest/require-mock-type-parameters` and `vitest/expect-expect` rules in tests ([c7b597a](https://github.com/TrigenSoftware/scripts/commit/c7b597a953762353185c634d00687082c4c3d840))

## [12.4.0](https://github.com/TrigenSoftware/scripts/compare/v12.1.0...v12.4.0) (2026-11-26)

### Features

* add `props-order` rule ([a7b9e4c](https://github.com/TrigenSoftware/scripts/commit/a7b9e4cdddff9cac0bbd28f5510493dbf4b7f0a9))

## [12.1.0](https://github.com/TrigenSoftware/scripts/compare/v12.0.0...v12.1.0) (2026-11-25)

### Features

* add `consistent-function-scoping`, `no-clone-element` and `no-react-children` rules ([#215](https://github.com/TrigenSoftware/scripts/issues/215)) ([f4fc671](https://github.com/TrigenSoftware/scripts/commit/f4fc671bb3abbb34c364f8cbb536ca0033757a71))
* add `flat-layers` config ([#218](https://github.com/TrigenSoftware/scripts/issues/218)) ([a30c330](https://github.com/TrigenSoftware/scripts/commit/a30c3306a85d1a5ac71d0dbade6fe73fd6d7ac8a))
* add `no-enum`, `english-only-comments`, `suspense-fallback`, `time-datetime` and `no-classname-props` rules ([#219](https://github.com/TrigenSoftware/scripts/issues/219)) ([02dd071](https://github.com/TrigenSoftware/scripts/commit/02dd0715646abf9ee4dedd3c14a6b78de29dd327))
* add `react-compiler` config ([#217](https://github.com/TrigenSoftware/scripts/issues/217)) ([897430d](https://github.com/TrigenSoftware/scripts/commit/897430d2e85b168cb322caf3fa6145c7ccdc65bb))
* check test files and titles with the `vitest` plugin ([#216](https://github.com/TrigenSoftware/scripts/issues/216)) ([d096731](https://github.com/TrigenSoftware/scripts/commit/d09673144272e88a109d8a0643b29d76ad166687))

## [12.0.0](https://github.com/TrigenSoftware/scripts/compare/v11.0.0...v12.0.0) (2026-11-24)

### Features

* add `jsx-a11y` config ([c2bc2b3](https://github.com/TrigenSoftware/scripts/commit/c2bc2b31d90bb074b81b14020dac1d44fdb24855))

## [11.0.0](https://github.com/TrigenSoftware/scripts/compare/v10.1.2...v11.0.0) (2026-10-15)

### ⚠ BREAKING CHANGES

* rename `import-order` option `newlines-between` to `newlinesBetween`

### Features

* quote only object keys that need quotes ([cf2e9a8](https://github.com/TrigenSoftware/scripts/commit/cf2e9a82f1657a90b3be2dde581a6c0ce76f28ee))
* rename `import-order` option `newlines-between` to `newlinesBetween` ([083c2b9](https://github.com/TrigenSoftware/scripts/commit/083c2b93009867bfe9320359d535f35bdd7db1a1))

### Bug Fixes

* allow parentheses around calls in arrow bodies and ternary branches ([ad6746d](https://github.com/TrigenSoftware/scripts/commit/ad6746d2843cda22a325c037b8d8d8682492e764))

## [10.1.2](https://github.com/TrigenSoftware/scripts/compare/v10.1.1...v10.1.2) (2026-07-11)

### Bug Fixes

* disable `func-style` rule in tests and stories ([77574c1](https://github.com/TrigenSoftware/scripts/commit/77574c10f6281b362a0dd0448f6cc55be134abc5))

## [10.1.1](https://github.com/TrigenSoftware/scripts/compare/v10.0.0...v10.1.1) (2026-07-11)

### Bug Fixes

* add `./package.json` export to all packages ([10639ac](https://github.com/TrigenSoftware/scripts/commit/10639ac513b637c8fc59b1c0a687c47d5fbe6d4a))

## [10.0.0](https://github.com/TrigenSoftware/scripts/compare/v9.3.0...v10.0.0) (2026-07-10)

### Features

* add func-style rule ([e37030b](https://github.com/TrigenSoftware/scripts/commit/e37030b3fee067286458301bce59959867fc131d))
* support interfaces and type literals in member-ordering rule ([b4d05de](https://github.com/TrigenSoftware/scripts/commit/b4d05deded8d62ef0791f04036784627d8d2d866))

## [9.3.0](https://github.com/TrigenSoftware/scripts/compare/v9.2.3...v9.3.0) (2026-06-25)

### Features

* enforce named export order ([85e754e](https://github.com/TrigenSoftware/scripts/commit/85e754e6fabc6b1d7071f540d6a1aebddf303e2f))

## [9.2.3](https://github.com/TrigenSoftware/scripts/compare/v9.2.2...v9.2.3) (2026-06-09)

### Bug Fixes

* fix naming-convention rule for object types ([bce2bf1](https://github.com/TrigenSoftware/scripts/commit/bce2bf1c20e5d95e56299607e9f27fef7727f7e5))

## [9.2.2](https://github.com/TrigenSoftware/scripts/compare/v9.2.1...v9.2.2) (2026-06-09)

### Bug Fixes

* rules tunning ([0665f1e](https://github.com/TrigenSoftware/scripts/commit/0665f1e683618ec76f43778fe0181136afce78bb))

## [9.2.1](https://github.com/TrigenSoftware/scripts/compare/v9.2.0...v9.2.1) (2026-06-05)

### Bug Fixes

* fix type-import-style autofix ([589ad4b](https://github.com/TrigenSoftware/scripts/commit/589ad4b5351b4ade1a12d4ca12a05cbc6dd9d474))

## [9.2.0](https://github.com/TrigenSoftware/scripts/compare/v9.1.0...v9.2.0) (2026-06-05)

### Features

* named-import-order newlines ([1f3f270](https://github.com/TrigenSoftware/scripts/commit/1f3f270dd4e8a6aee4643d7fb5af930f422be8c3))

## [9.1.0](https://github.com/TrigenSoftware/scripts/compare/v9.0.4...v9.1.0) (2026-06-05)

### Features

* enhacne rules and plugins ([#172](https://github.com/TrigenSoftware/scripts/issues/172)) ([d040660](https://github.com/TrigenSoftware/scripts/commit/d040660f19a765cecd993aafc87e8b2d46db2748))

## [9.0.3](https://github.com/TrigenSoftware/scripts/compare/v9.0.2...v9.0.3) (2026-06-02)

### Bug Fixes

* tune some rules ([752f648](https://github.com/TrigenSoftware/scripts/commit/752f648e195fc9a5777a64b1078ce91b94126c94))

## [9.0.2](https://github.com/TrigenSoftware/scripts/compare/v9.0.1...v9.0.2) (2026-06-02)

### Bug Fixes

* rm unsupported rules ([c6b77fe](https://github.com/TrigenSoftware/scripts/commit/c6b77fef09c2d154a34798eb42a395338bc9a30c))

## [9.0.1](https://github.com/TrigenSoftware/scripts/compare/v9.0.0...v9.0.1) (2026-06-02)

### Bug Fixes

* add empty d.ts files to escape ts errors ([62f4c83](https://github.com/TrigenSoftware/scripts/commit/62f4c834465ad81a08c0ddaba3b45bf1b6468457))

## [9.0.0](https://github.com/TrigenSoftware/scripts/compare/v8.4.0...v9.0.0) (2026-06-01)

### ⚠ BREAKING CHANGES

* node >= 22 now is minimal supported version

### Features

* brand new oxlint config ([#162](https://github.com/TrigenSoftware/scripts/issues/162)) ([073316d](https://github.com/TrigenSoftware/scripts/commit/073316d95569906318add265217c5b5b03fa7afd))
* node >= 22 now is minimal supported version ([fbfaf0d](https://github.com/TrigenSoftware/scripts/commit/fbfaf0d6cdf19a0c1e8128b67b8e472c5844533e))
