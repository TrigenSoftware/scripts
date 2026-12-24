# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.


## [12.7.0](https://github.com/TrigenSoftware/scripts/compare/v12.6.0...v12.7.0) (2026-12-24)

### Features

* **oxlint-config:** support store folders in `flat-layers` rule ([#249](https://github.com/TrigenSoftware/scripts/issues/249)) ([d9f3fc6](https://github.com/TrigenSoftware/scripts/commit/d9f3fc6edc7ed9366b797f1a0d5e8cff0f372f5d))

## [12.6.0](https://github.com/TrigenSoftware/scripts/compare/v12.5.0...v12.6.0) (2026-12-24)

### Features

* **oxlint-config:** update `@stylistic/eslint-plugin` to v6 and use `list-style` ([#213](https://github.com/TrigenSoftware/scripts/issues/213)) ([1a071ec](https://github.com/TrigenSoftware/scripts/commit/1a071eca82b15c6413adf640d988ec0d03f67031))

### Bug Fixes

* **deps:** update dependency stylelint-order to v9 ([#224](https://github.com/TrigenSoftware/scripts/issues/224)) ([73c5bb3](https://github.com/TrigenSoftware/scripts/commit/73c5bb36d3ad78c0d21db963958577fd54c38205))
* **stylelint-config:** keep the case of author-defined names in `value-keyword-case` ([#248](https://github.com/TrigenSoftware/scripts/issues/248)) ([a70d7a5](https://github.com/TrigenSoftware/scripts/commit/a70d7a5af62414d7853f61e9251ff709f803464f)), closes [#246](https://github.com/TrigenSoftware/scripts/issues/246)

## [12.5.0](https://github.com/TrigenSoftware/scripts/compare/v12.4.2...v12.5.0) (2026-12-20)

### Features

* **oxlint-config:** add `export-order` rule ([#241](https://github.com/TrigenSoftware/scripts/issues/241)) ([d1de069](https://github.com/TrigenSoftware/scripts/commit/d1de069f9b2a9f3b39265de4d27d62a718ca79c3))

### Bug Fixes

* **oxlint-config:** keep code between imports in `import-order` autofix ([#242](https://github.com/TrigenSoftware/scripts/issues/242)) ([d921e93](https://github.com/TrigenSoftware/scripts/commit/d921e93562b78d708e332302a79bce7f827b5a1a))

## [12.4.2](https://github.com/TrigenSoftware/scripts/compare/v12.4.1...v12.4.2) (2026-12-07)

### Bug Fixes

* **oxlint-config:** skip vitest rules in mock files ([#237](https://github.com/TrigenSoftware/scripts/issues/237)) ([198d603](https://github.com/TrigenSoftware/scripts/commit/198d6034e91af005c8e71da30450ea993fcf7958))

## [12.4.1](https://github.com/TrigenSoftware/scripts/compare/v12.4.0...v12.4.1) (2026-12-02)

### Bug Fixes

* **oxlint-config:** disable `vitest/require-mock-type-parameters` and `vitest/expect-expect` rules in tests ([c7b597a](https://github.com/TrigenSoftware/scripts/commit/c7b597a953762353185c634d00687082c4c3d840))

## [12.4.0](https://github.com/TrigenSoftware/scripts/compare/v12.3.0...v12.4.0) (2026-11-26)

### Features

* **oxlint-config:** add `props-order` rule ([a7b9e4c](https://github.com/TrigenSoftware/scripts/commit/a7b9e4cdddff9cac0bbd28f5510493dbf4b7f0a9))
* **stylelint-config:** add `no-root-placement` and ban a root's place in flex and grid in `strict` ([f0224c4](https://github.com/TrigenSoftware/scripts/commit/f0224c403ad88e848874bd282abd9344c1ce99e6))

## [12.3.0](https://github.com/TrigenSoftware/scripts/compare/v12.2.1...v12.3.0) (2026-11-25)

### Features

* **stylelint-config:** let a color function derive a color from tokens in `flat-layers` ([#229](https://github.com/TrigenSoftware/scripts/issues/229)) ([fc2602f](https://github.com/TrigenSoftware/scripts/commit/fc2602f6e58fa2205745b7d137f5d6fef7a80a1d))

## [12.2.1](https://github.com/TrigenSoftware/scripts/compare/v12.2.0...v12.2.1) (2026-11-25)

### Bug Fixes

* **stylelint-config:** let a root place its own pseudo-elements in `strict` ([#227](https://github.com/TrigenSoftware/scripts/issues/227)) ([ac8a44f](https://github.com/TrigenSoftware/scripts/commit/ac8a44fecd6dba3474c2c5ad4fba2a1aefa762d1))

## [12.2.0](https://github.com/TrigenSoftware/scripts/compare/v12.1.0...v12.2.0) (2026-11-25)

### Features

* **stylelint-config:** replace `a11y/selector-pseudo-class-focus` with `focus-includes-hover` and let hover pins pass `hover-in-media` ([#225](https://github.com/TrigenSoftware/scripts/issues/225)) ([6d82b38](https://github.com/TrigenSoftware/scripts/commit/6d82b381af71692a3929feea1bfb5e9f3136320a))

## [12.1.0](https://github.com/TrigenSoftware/scripts/compare/v12.0.0...v12.1.0) (2026-11-25)

### Features

* **oxlint-config:** add `consistent-function-scoping`, `no-clone-element` and `no-react-children` rules ([#215](https://github.com/TrigenSoftware/scripts/issues/215)) ([f4fc671](https://github.com/TrigenSoftware/scripts/commit/f4fc671bb3abbb34c364f8cbb536ca0033757a71))
* **oxlint-config:** add `flat-layers` config ([#218](https://github.com/TrigenSoftware/scripts/issues/218)) ([a30c330](https://github.com/TrigenSoftware/scripts/commit/a30c3306a85d1a5ac71d0dbade6fe73fd6d7ac8a))
* **oxlint-config:** add `no-enum`, `english-only-comments`, `suspense-fallback`, `time-datetime` and `no-classname-props` rules ([#219](https://github.com/TrigenSoftware/scripts/issues/219)) ([02dd071](https://github.com/TrigenSoftware/scripts/commit/02dd0715646abf9ee4dedd3c14a6b78de29dd327))
* **oxlint-config:** add `react-compiler` config ([#217](https://github.com/TrigenSoftware/scripts/issues/217)) ([897430d](https://github.com/TrigenSoftware/scripts/commit/897430d2e85b168cb322caf3fa6145c7ccdc65bb))
* **oxlint-config:** check test files and titles with the `vitest` plugin ([#216](https://github.com/TrigenSoftware/scripts/issues/216)) ([d096731](https://github.com/TrigenSoftware/scripts/commit/d09673144272e88a109d8a0643b29d76ad166687))
* **stylelint-config:** add rules for hover and scrollbar media, bare lengths and root margins ([#221](https://github.com/TrigenSoftware/scripts/issues/221)) ([d66b9fb](https://github.com/TrigenSoftware/scripts/commit/d66b9fb7a5609b333ba1d6ed00b92559e8908a64))
* **stylelint-config:** take values through tokens in `strict` and add `flat-layers` config ([#220](https://github.com/TrigenSoftware/scripts/issues/220)) ([fee88c9](https://github.com/TrigenSoftware/scripts/commit/fee88c90f668727fd41931f2bc4ed52436340381))

## [12.0.0](https://github.com/TrigenSoftware/scripts/compare/v11.0.0...v12.0.0) (2026-11-24)

### ⚠ BREAKING CHANGES

* **stylelint-config:** require stylelint 18 and remove SCSS config ([#207](https://github.com/TrigenSoftware/scripts/issues/207))

### Features

* **oxlint-config:** add `jsx-a11y` config ([c2bc2b3](https://github.com/TrigenSoftware/scripts/commit/c2bc2b31d90bb074b81b14020dac1d44fdb24855))
* **stylelint-config:** require stylelint 18 and remove SCSS config ([#207](https://github.com/TrigenSoftware/scripts/issues/207)) ([a857615](https://github.com/TrigenSoftware/scripts/commit/a857615acd4800f908f6d7b49ef923e8d14655dc))

## [11.0.0](https://github.com/TrigenSoftware/scripts/compare/v10.1.3...v11.0.0) (2026-10-15)

### ⚠ BREAKING CHANGES

* **oxlint-config:** rename `import-order` option `newlines-between` to `newlinesBetween`

### Features

* **oxlint-config:** quote only object keys that need quotes ([cf2e9a8](https://github.com/TrigenSoftware/scripts/commit/cf2e9a82f1657a90b3be2dde581a6c0ce76f28ee))
* **oxlint-config:** rename `import-order` option `newlines-between` to `newlinesBetween` ([083c2b9](https://github.com/TrigenSoftware/scripts/commit/083c2b93009867bfe9320359d535f35bdd7db1a1))

### Bug Fixes

* **deps:** update dependency npm-package-json-lint to v11 ([#193](https://github.com/TrigenSoftware/scripts/issues/193)) ([a69beca](https://github.com/TrigenSoftware/scripts/commit/a69beca9073c38d32fb0d7721a4c3ed7e48b39da))
* **deps:** update dependency npm-package-json-lint-config-default to v10 ([#194](https://github.com/TrigenSoftware/scripts/issues/194)) ([1f54e2c](https://github.com/TrigenSoftware/scripts/commit/1f54e2c6924a9e668f42ca5f36d0b8e4ee68a3df))
* **oxlint-config:** allow parentheses around calls in arrow bodies and ternary branches ([ad6746d](https://github.com/TrigenSoftware/scripts/commit/ad6746d2843cda22a325c037b8d8d8682492e764))
* **stylelint-config:** allow CSS Modules `:global` and `:local` pseudo-classes ([64c4fef](https://github.com/TrigenSoftware/scripts/commit/64c4fefe452da6e778f90af2f0bfb1a9e108a7a1))

## [10.1.4](https://github.com/TrigenSoftware/scripts/compare/v10.1.3...v10.1.4) (2026-10-13)

### Bug Fixes

* **stylelint-config:** allow CSS Modules `:global` and `:local` pseudo-classes ([64c4fef](https://github.com/TrigenSoftware/scripts/commit/64c4fefe452da6e778f90af2f0bfb1a9e108a7a1))

## [10.1.3](https://github.com/TrigenSoftware/scripts/compare/v10.1.2...v10.1.3) (2026-07-21)

### Bug Fixes

* **stylelint-config:** ignore `composes` in `value-keyword-case` ([053aa10](https://github.com/TrigenSoftware/scripts/commit/053aa10efc89477fa95ae23bb98d9cab93c6fe9c))

## [10.1.2](https://github.com/TrigenSoftware/scripts/compare/v10.1.1...v10.1.2) (2026-07-11)

### Bug Fixes

* **oxlint-config:** disable `func-style` rule in tests and stories ([77574c1](https://github.com/TrigenSoftware/scripts/commit/77574c10f6281b362a0dd0448f6cc55be134abc5))

## [10.1.1](https://github.com/TrigenSoftware/scripts/compare/v10.1.0...v10.1.1) (2026-07-11)

### Bug Fixes

* add `./package.json` export to all packages ([10639ac](https://github.com/TrigenSoftware/scripts/commit/10639ac513b637c8fc59b1c0a687c47d5fbe6d4a))
* **deps:** update dependency argue-cli to v3 ([#186](https://github.com/TrigenSoftware/scripts/issues/186)) ([7c2da23](https://github.com/TrigenSoftware/scripts/commit/7c2da2312bad17010a72fd96f3437308418855de))
* **deps:** update dependency npm-package-json-lint-config-default to v9 ([#187](https://github.com/TrigenSoftware/scripts/issues/187)) ([73eccda](https://github.com/TrigenSoftware/scripts/commit/73eccdae223ce20143554c7b76af9a82531a6936))

## [10.1.0](https://github.com/TrigenSoftware/scripts/compare/v10.0.0...v10.1.0) (2026-07-10)

### Features

* **stylelint-config:** require leading zero in numbers ([f7f348f](https://github.com/TrigenSoftware/scripts/commit/f7f348f82c0905c501b6ba975e007e7c3e652a2c))

## [10.0.0](https://github.com/TrigenSoftware/scripts/compare/v9.3.0...v10.0.0) (2026-07-10)

### ⚠ BREAKING CHANGES

* **stylelint-config:** require stylelint 17

### Features

* **oxlint-config:** add func-style rule ([e37030b](https://github.com/TrigenSoftware/scripts/commit/e37030b3fee067286458301bce59959867fc131d))
* **oxlint-config:** support interfaces and type literals in member-ordering rule ([b4d05de](https://github.com/TrigenSoftware/scripts/commit/b4d05deded8d62ef0791f04036784627d8d2d866))
* **stylelint-config:** require stylelint 17 ([a5d49c0](https://github.com/TrigenSoftware/scripts/commit/a5d49c0b80372109c9232027549d39881930335e))

### Bug Fixes

* **deps:** update dependency @simple-libs/child-process-utils to v2 ([#181](https://github.com/TrigenSoftware/scripts/issues/181)) ([ac1ab63](https://github.com/TrigenSoftware/scripts/commit/ac1ab63e2e5d38cfbc276486a829a0f3d82bd80b))
* **deps:** update dependency @simple-libs/stream-utils to v2 ([#184](https://github.com/TrigenSoftware/scripts/issues/184)) ([45d5c3b](https://github.com/TrigenSoftware/scripts/commit/45d5c3bfa28d134e4c0ef272de48edc18a88a713))
* **deps:** update dependency npm-package-json-lint to v10 ([#180](https://github.com/TrigenSoftware/scripts/issues/180)) ([5371873](https://github.com/TrigenSoftware/scripts/commit/537187343104a5dba0e50605dc2c092bd43549af))

## [9.3.0](https://github.com/TrigenSoftware/scripts/compare/v9.2.3...v9.3.0) (2026-06-25)

### Features

* **oxlint-config:** enforce named export order ([85e754e](https://github.com/TrigenSoftware/scripts/commit/85e754e6fabc6b1d7071f540d6a1aebddf303e2f))

## [9.2.3](https://github.com/TrigenSoftware/scripts/compare/v9.2.2...v9.2.3) (2026-06-09)

### Bug Fixes

* **oxlint-config:** fix naming-convention rule for object types ([bce2bf1](https://github.com/TrigenSoftware/scripts/commit/bce2bf1c20e5d95e56299607e9f27fef7727f7e5))

## [9.2.2](https://github.com/TrigenSoftware/scripts/compare/v9.2.1...v9.2.2) (2026-06-09)

### Bug Fixes

* **oxlint-config:** rules tunning ([0665f1e](https://github.com/TrigenSoftware/scripts/commit/0665f1e683618ec76f43778fe0181136afce78bb))

## [9.2.1](https://github.com/TrigenSoftware/scripts/compare/v9.2.0...v9.2.1) (2026-06-05)

### Bug Fixes

* **oxlint-config:** fix type-import-style autofix ([589ad4b](https://github.com/TrigenSoftware/scripts/commit/589ad4b5351b4ade1a12d4ca12a05cbc6dd9d474))

## [9.2.0](https://github.com/TrigenSoftware/scripts/compare/v9.1.0...v9.2.0) (2026-06-05)

### Features

* **oxlint-config:** named-import-order newlines ([1f3f270](https://github.com/TrigenSoftware/scripts/commit/1f3f270dd4e8a6aee4643d7fb5af930f422be8c3))

## [9.1.0](https://github.com/TrigenSoftware/scripts/compare/v9.0.4...v9.1.0) (2026-06-05)

### Features

* **oxlint-config:** enhacne rules and plugins ([#172](https://github.com/TrigenSoftware/scripts/issues/172)) ([d040660](https://github.com/TrigenSoftware/scripts/commit/d040660f19a765cecd993aafc87e8b2d46db2748))

## [9.0.4](https://github.com/TrigenSoftware/scripts/compare/v9.0.3...v9.0.4) (2026-06-03)

### Features

* **oxlint:** add auto plugins inference ([f43d936](https://github.com/TrigenSoftware/scripts/commit/f43d936306344131f07bd5784967da02e0942f03))
* **oxlint:** introduce oxlint config helper which fixes inheritance problems in Oxlint's default config behavior ([637e956](https://github.com/TrigenSoftware/scripts/commit/637e95676d666f6b2e85c1d189e85b77a1c8ee61))

## [9.0.3](https://github.com/TrigenSoftware/scripts/compare/v9.0.2...v9.0.3) (2026-06-02)

### Bug Fixes

* **oxlint-config:** tune some rules ([752f648](https://github.com/TrigenSoftware/scripts/commit/752f648e195fc9a5777a64b1078ce91b94126c94))

## [9.0.2](https://github.com/TrigenSoftware/scripts/compare/v9.0.1...v9.0.2) (2026-06-02)

### Bug Fixes

* **oxlint-config:** rm unsupported rules ([c6b77fe](https://github.com/TrigenSoftware/scripts/commit/c6b77fef09c2d154a34798eb42a395338bc9a30c))

## [9.0.1](https://github.com/TrigenSoftware/scripts/compare/v9.0.0...v9.0.1) (2026-06-02)

### Bug Fixes

* **oxlint-config:** add empty d.ts files to escape ts errors ([62f4c83](https://github.com/TrigenSoftware/scripts/commit/62f4c834465ad81a08c0ddaba3b45bf1b6468457))
* rm oxlint.config.ts from packages ([2779f76](https://github.com/TrigenSoftware/scripts/commit/2779f763c33c9712538a1181c18ec07ab9765492))

## [9.0.0](https://github.com/TrigenSoftware/scripts/compare/v8.4.0...v9.0.0) (2026-06-01)

### ⚠ BREAKING CHANGES

* **browserslist-config,eslint-config,lint-package-json,npm-package-json-lint-config,oxlint-config,project-files,scripts,stylelint-config:** node >= 22 now is minimal supported version
* **lint-package-json,npm-package-json-lint-config:** package type changed to `module` (#161)
* **browserslist-config:** package type changed to `module` (#159)

### Features

* **browserslist-config,eslint-config,lint-package-json,npm-package-json-lint-config,oxlint-config,project-files,scripts,stylelint-config:** node >= 22 now is minimal supported version ([fbfaf0d](https://github.com/TrigenSoftware/scripts/commit/fbfaf0d6cdf19a0c1e8128b67b8e472c5844533e))
* **browserslist-config:** package type changed to `module` ([#159](https://github.com/TrigenSoftware/scripts/issues/159)) ([64e020a](https://github.com/TrigenSoftware/scripts/commit/64e020ab6e3a23bf0fd449e3fabc4b2fe9dd1fa5))
* **lint-package-json,npm-package-json-lint-config:** package type changed to `module` ([#161](https://github.com/TrigenSoftware/scripts/issues/161)) ([5d3076d](https://github.com/TrigenSoftware/scripts/commit/5d3076d933a8863314e2ed58c57477cedf0af822))
* **oxlint-config:** brand new oxlint config ([#162](https://github.com/TrigenSoftware/scripts/issues/162)) ([073316d](https://github.com/TrigenSoftware/scripts/commit/073316d95569906318add265217c5b5b03fa7afd))

### Bug Fixes

* **deps:** update dependency stylelint-gamut to v2 ([#152](https://github.com/TrigenSoftware/scripts/issues/152)) ([abeb0f9](https://github.com/TrigenSoftware/scripts/commit/abeb0f99c2441e57a278675affd9b86f3084d08c))

## [8.4.0](https://github.com/TrigenSoftware/scripts/compare/v8.3.1...v8.4.0) (2026-03-29)

### Features

* **eslint-config:** add "@" alias to order rule ([e73d3a0](https://github.com/TrigenSoftware/scripts/commit/e73d3a09c41dbed08641186688e9912e93f2d74c))

## [8.3.1](https://github.com/TrigenSoftware/scripts/compare/v8.3.0...v8.3.1) (2026-03-01)

### Bug Fixes

* **deps:** update dependency globals to v17 ([#146](https://github.com/TrigenSoftware/scripts/issues/146)) ([450331d](https://github.com/TrigenSoftware/scripts/commit/450331d3ec8850981249a664577d77b39b6e243b))
* **eslint-config:** fix jsdoc rules for ts ([a5bea7d](https://github.com/TrigenSoftware/scripts/commit/a5bea7db28b3af1f32bda8a52bcc60c0dad680da))

## [8.3.0](https://github.com/TrigenSoftware/scripts/compare/v8.2.0...v8.3.0) (2026-01-20)

### Features

* **eslint-config:** add "#" alias to order rule ([e276dd2](https://github.com/TrigenSoftware/scripts/commit/e276dd2bf8801c3cb1e3f74c80e3136a61b9419c))

## [8.2.0](https://github.com/TrigenSoftware/scripts/compare/v8.1.2...v8.2.0) (2025-11-17)

### Features

* **eslint-config:** add "home" alias to order rule ([4c2e9c8](https://github.com/TrigenSoftware/scripts/commit/4c2e9c8070672b5cb55129d68e65f8e8d4a5c78e))

## [8.1.2](https://github.com/TrigenSoftware/scripts/compare/v8.1.1...v8.1.2) (2025-11-13)

### Bug Fixes

* **eslint-config:** fix typescript rules for js files ([4ec0a0b](https://github.com/TrigenSoftware/scripts/commit/4ec0a0b5aa432a15946b9604b5d4f4dbda3f77a4))

## [8.1.1](https://github.com/TrigenSoftware/scripts/compare/v8.1.0...v8.1.1) (2025-11-13)

### Bug Fixes

* **eslint-config:** fix typescript rules for js files ([c462d4e](https://github.com/TrigenSoftware/scripts/commit/c462d4e40949d0095a4593b72143e063befdf54f))

## [8.1.0](https://github.com/TrigenSoftware/scripts/compare/v8.0.7...v8.1.0) (2025-11-13)

### Features

* **eslint-config:** tune eslint config ([5726515](https://github.com/TrigenSoftware/scripts/commit/5726515b072e45378d2da365e44f73a0fc2e4962))

### Bug Fixes

* **deps:** update dependency @stylistic/stylelint-plugin to v4 ([#118](https://github.com/TrigenSoftware/scripts/issues/118)) ([db79dd3](https://github.com/TrigenSoftware/scripts/commit/db79dd31dbf74f5065a298d40fa9e035927c3426))
* **deps:** update dependency p-limit to v7 ([#123](https://github.com/TrigenSoftware/scripts/issues/123)) ([1943c9f](https://github.com/TrigenSoftware/scripts/commit/1943c9f59a82ebb260f47ad6d0c35e8e3178b33d))

## [8.0.7](https://github.com/TrigenSoftware/scripts/compare/v8.0.6...v8.0.7) (2025-07-16)

### Bug Fixes

* **eslint-config:** real life usage fixes ([b297419](https://github.com/TrigenSoftware/scripts/commit/b297419d4a98bc332ba532faa8543adae9a21937))

## [8.0.6](https://github.com/TrigenSoftware/scripts/compare/v8.0.5...v8.0.6) (2025-07-16)

### Bug Fixes

* **eslint-config:** real life usage fixes ([f3a6fa4](https://github.com/TrigenSoftware/scripts/commit/f3a6fa463f04ef08a02cc735a94ddd5eea7b24a6))

## [8.0.5](https://github.com/TrigenSoftware/scripts/compare/v8.0.4...v8.0.5) (2025-07-16)

### Bug Fixes

* **eslint-config:** edit stylistic/quotes rule ([83423f0](https://github.com/TrigenSoftware/scripts/commit/83423f0d8d74266e3ba10bcf2616d4dfe975ac1b))

## [8.0.4](https://github.com/TrigenSoftware/scripts/compare/v8.0.3...v8.0.4) (2025-07-13)

### Bug Fixes

* **scripts:** remove dotenv from dependencies ([b6a2c39](https://github.com/TrigenSoftware/scripts/commit/b6a2c39d428577d9c1e350868fc257e367752aa8))

## [8.0.3](https://github.com/TrigenSoftware/scripts/compare/v8.0.2...v8.0.3) (2025-07-08)

### Bug Fixes

* **eslint-config:** fix curly-newline ([3636330](https://github.com/TrigenSoftware/scripts/commit/3636330a34b252b1e7da21e088b344e36a40f561))

## [8.0.2](https://github.com/TrigenSoftware/scripts/compare/v8.0.1...v8.0.2) (2025-07-08)

### Bug Fixes

* **eslint-config:** allow interfaces in no-empty-object-type rule ([601deb0](https://github.com/TrigenSoftware/scripts/commit/601deb05b88a4256a2bd47c1db91e16cc576f063))

## [8.0.1](https://github.com/TrigenSoftware/scripts/compare/v8.0.0...v8.0.1) (2025-07-08)

### Bug Fixes

* **eslint-config:** remove deprecated typescript rules ([6f16210](https://github.com/TrigenSoftware/scripts/commit/6f16210c6f96c527790f847a3a1e15103ca015fb))

## [8.0.0](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.34...v8.0.0) (2025-07-08)

### Features

* **eslint-config:** migrate to stylistic plugin ([e5393ad](https://github.com/TrigenSoftware/scripts/commit/e5393ade8c3b5a5a3e14a5114aee131c3dc5aebe))
* **scripts:** enhacne output streaming ([a56fc43](https://github.com/TrigenSoftware/scripts/commit/a56fc43bbf83484e9d205be7ffa258b16970694c))
* **stylelint-config:** introduce stylelint config ([#107](https://github.com/TrigenSoftware/scripts/issues/107)) ([a3437f3](https://github.com/TrigenSoftware/scripts/commit/a3437f3f375b5e6c5bd6e904c58cefd9b13ce698))

### Bug Fixes

* **deps:** update dependency @octokit/rest to v22 ([#90](https://github.com/TrigenSoftware/scripts/issues/90)) ([9aee0a1](https://github.com/TrigenSoftware/scripts/commit/9aee0a1d20db458d0f05fc77fbeada4a01033c6c))
* **deps:** update dependency npm-package-json-lint to v9 ([#104](https://github.com/TrigenSoftware/scripts/issues/104)) ([30502c4](https://github.com/TrigenSoftware/scripts/commit/30502c4d4af0befcd61affd3053e9b98f361ad80))
* **deps:** update dependency npm-package-json-lint-config-default to v8 ([#105](https://github.com/TrigenSoftware/scripts/issues/105)) ([466a941](https://github.com/TrigenSoftware/scripts/commit/466a941ae43bc53de69b95191f2c49c4a096022e))
* **deps:** update dependency p-limit to v6 ([#106](https://github.com/TrigenSoftware/scripts/issues/106)) ([7853178](https://github.com/TrigenSoftware/scripts/commit/785317899c62fd09bc5b5560696d81f379609f7b))
* **eslint-config:** turn off radix ([f83d1fd](https://github.com/TrigenSoftware/scripts/commit/f83d1fd5f51549f2090047da1f8864d244d5d869))

## [8.0.0-alpha.34](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.33...v8.0.0-alpha.34) (2025-07-06)

### Features

* **eslint-config:** add rc files to configs files list ([ff5cfb5](https://github.com/TrigenSoftware/scripts/commit/ff5cfb5bf43165fb47a79c13f61073aeb60fefe1))
* **eslint-config:** enable consistent-type-imports ([f0d6ced](https://github.com/TrigenSoftware/scripts/commit/f0d6cedcb8ff7bae1fea3136430956a727278210))
* **eslint-config:** upgrade to v9 ([#97](https://github.com/TrigenSoftware/scripts/issues/97)) ([399fe4d](https://github.com/TrigenSoftware/scripts/commit/399fe4dfc0be81ee4bea793d853e43d8cc0cc57f))

## [8.0.0-alpha.33](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.32...v8.0.0-alpha.33) (2025-01-01)

### Bug Fixes

* **lint-package-json:** fix package.json ([beafc53](https://github.com/TrigenSoftware/scripts/commit/beafc53de744578b92b691a43370b1c5b9930328))
* **lint-package-json:** fix package.json ([717ed25](https://github.com/TrigenSoftware/scripts/commit/717ed258dd7d4e4ff30cd1ffb9cfcbe70b57575c))
* **npm-package-json-lint-config:** fix monorepo config ([6d5da33](https://github.com/TrigenSoftware/scripts/commit/6d5da339a798a9524f247aa400e3a71b400f16c0))
* **scripts:** fix spawn util ([2198ca8](https://github.com/TrigenSoftware/scripts/commit/2198ca806b8f44decc8021a39a0c89cc05c2215d))

### Features

* **eslint-config:** minor tweaks ([6118b4e](https://github.com/TrigenSoftware/scripts/commit/6118b4e18e4d2ea4b2f1faa9439983ca72032d9e))

## [8.0.0-alpha.32](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.31...v8.0.0-alpha.32) (2024-03-29)

### Bug Fixes

* **eslint-config:** fix ts rules ([2fa1c00](https://github.com/TrigenSoftware/scripts/commit/2fa1c004fe01e68f231eed12d24621046b27efa1))

## [8.0.0-alpha.31](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.30...v8.0.0-alpha.31) (2024-03-13)

### Bug Fixes

* **eslint-config:** fix rulres for storybook ([1f62af8](https://github.com/TrigenSoftware/scripts/commit/1f62af8aa0e05fc7e1727d44906a1b2ef0970636))

## [8.0.0-alpha.30](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.29...v8.0.0-alpha.30) (2024-03-10)

### Bug Fixes

* **eslint-config:** fix rulres for storybook ([fce9c10](https://github.com/TrigenSoftware/scripts/commit/fce9c1014175cdffec3ad698abbdae712aa6f6bd))
* **scripts:** spawn util minor fix ([982ac6e](https://github.com/TrigenSoftware/scripts/commit/982ac6ebdf475d57bc9427d020b5abc05020d5fc))

## [8.0.0-alpha.29](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.28...v8.0.0-alpha.29) (2023-12-01)

### Bug Fixes

* **deps:** update dependency p-limit to v5 ([#74](https://github.com/TrigenSoftware/scripts/issues/74)) ([e4a1e11](https://github.com/TrigenSoftware/scripts/commit/e4a1e11a352b6b76df23c4877c6caf03b765257c))
* **eslint-config:** fix rules for tests files ([488ca4b](https://github.com/TrigenSoftware/scripts/commit/488ca4b8a375b678e2e3dd939b5bfc3649b65bee))

## [8.0.0-alpha.28](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.27...v8.0.0-alpha.28) (2023-09-17)

### Bug Fixes

* **eslint-config:** mark @testing-library/dom as optional dep ([beca1ae](https://github.com/TrigenSoftware/scripts/commit/beca1ae46fb639bbee0fa47fac8052ee10ac74f4))

### Features

* add peerDependenciesMeta to properties order ([c3224b4](https://github.com/TrigenSoftware/scripts/commit/c3224b40dec8aa277f488d4a4f9130dfa652f236))

## [8.0.0-alpha.27](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.26...v8.0.0-alpha.27) (2023-09-15)

### Features

* **eslint-config:** change generator-star-spacing rule ([e10bcbc](https://github.com/TrigenSoftware/scripts/commit/e10bcbc4c2b844b29033ab5f68fc2681174d4c52))
* **project-files:** update files and sources ([7f42ec5](https://github.com/TrigenSoftware/scripts/commit/7f42ec519e397980fcd1e1dec83dd27664db916d))

## [8.0.0-alpha.26](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.25...v8.0.0-alpha.26) (2023-09-12)

### Bug Fixes

* **deps:** update dependency @octokit/rest to v20 ([#67](https://github.com/TrigenSoftware/scripts/issues/67)) ([46608f6](https://github.com/TrigenSoftware/scripts/commit/46608f661aa1c84e612fda74b2163090dc4f0d2d))
* **deps:** update dependency eslint-plugin-jsdoc to v46 ([#58](https://github.com/TrigenSoftware/scripts/issues/58)) ([c2043d5](https://github.com/TrigenSoftware/scripts/commit/c2043d57340722847e4162913ac012ae24af8f1e))
* **deps:** update dependency eslint-plugin-testing-library to v6 ([#68](https://github.com/TrigenSoftware/scripts/issues/68)) ([1e3894c](https://github.com/TrigenSoftware/scripts/commit/1e3894cc5db965670b01bffdead0f60c9801c189))
* **deps:** update dependency inquirer to v9 ([#45](https://github.com/TrigenSoftware/scripts/issues/45)) ([73f546f](https://github.com/TrigenSoftware/scripts/commit/73f546f4d4f4c3f1f55e61cdae1b1afeec84c362))
* **deps:** update dependency npm-package-json-lint to v7 ([#63](https://github.com/TrigenSoftware/scripts/issues/63)) ([fa9bca4](https://github.com/TrigenSoftware/scripts/commit/fa9bca4cb21c1c4efefce226a7878ac8e5318066))
* **deps:** update dependency npm-package-json-lint-config-default to v6 ([#64](https://github.com/TrigenSoftware/scripts/issues/64)) ([c58bd68](https://github.com/TrigenSoftware/scripts/commit/c58bd68245fa558dbd13b7860d97cae98a6d53d2))
* **deps:** update typescript-eslint monorepo to v6 ([#66](https://github.com/TrigenSoftware/scripts/issues/66)) ([b9bbe07](https://github.com/TrigenSoftware/scripts/commit/b9bbe070fe18e6b9b695831848bfda26078b9e2d))

### Features

* **eslint-config:** change yield-star-spacing rule ([dd50a17](https://github.com/TrigenSoftware/scripts/commit/dd50a17f0e95cf70d558f96669a48a7e942fa7bd))
* **npm-package-json-lint-config:** add 'overrides' property to order ([2c9ab9d](https://github.com/TrigenSoftware/scripts/commit/2c9ab9de98df4b86e0007ad6e8bf29132c9540d3))

## [8.0.0-alpha.25](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.24...v8.0.0-alpha.25) (2023-06-07)

### Bug Fixes

* **deps:** update dependency eslint-plugin-jest-dom to v5 ([#59](https://github.com/TrigenSoftware/scripts/issues/59)) ([948881f](https://github.com/TrigenSoftware/scripts/commit/948881f723d3df799662b535baf15c93b021e7d3))
* **eslint-config:** fix typescript rules ([181032d](https://github.com/TrigenSoftware/scripts/commit/181032da1d765e42ff835288c8f4944255097b7c))

## [8.0.0-alpha.24](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.23...v8.0.0-alpha.24) (2023-06-07)

### Features

* **eslint-config:** move jest-dom rules to separate entry ([2ae8c1d](https://github.com/TrigenSoftware/scripts/commit/2ae8c1d6c5742b9e0c5746ebc49ee43ad888fadb))

## [8.0.0-alpha.23](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.22...v8.0.0-alpha.23) (2022-11-20)

### Features

* **npm-package-json-lint-config:** add funding field ([f693578](https://github.com/TrigenSoftware/scripts/commit/f693578fa244d021e89eb6ca12cbcdaf20916927))
* **project-files:** add funding file ([8db1796](https://github.com/TrigenSoftware/scripts/commit/8db17963b941fbf97b023821d6e44eaa24a5a6cf))

## [8.0.0-alpha.22](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.21...v8.0.0-alpha.22) (2022-11-14)

### Bug Fixes

* **eslint-config:** disable naming convention for object literals ([5df1499](https://github.com/TrigenSoftware/scripts/commit/5df14998bcd784b5aefc80188053c34414a0e17a))

## [8.0.0-alpha.21](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.20...v8.0.0-alpha.21) (2022-11-06)

### Bug Fixes

* **deps:** update dependency dotenv to v16 ([#26](https://github.com/TrigenSoftware/scripts/issues/26)) ([4f34353](https://github.com/TrigenSoftware/scripts/commit/4f343531220970470e0de043538b3e1cff53f1ff))
* **deps:** update dependency eslint-plugin-jest to v27 ([#44](https://github.com/TrigenSoftware/scripts/issues/44)) ([1bba166](https://github.com/TrigenSoftware/scripts/commit/1bba166d2502066a86504d6967429d0d1a1b7ddb))
* **deps:** update dependency eslint-plugin-jsdoc to v39 ([#36](https://github.com/TrigenSoftware/scripts/issues/36)) ([d89ab27](https://github.com/TrigenSoftware/scripts/commit/d89ab2792f80dbff990c5b456bfd8b4529fd9488))

### Features

* **project-files:** vitest files ([3686394](https://github.com/TrigenSoftware/scripts/commit/3686394b05d087e1c2ef6fc8b180d034b6f0276d))
* **scripts:** update for pnpm 7 ([073831d](https://github.com/TrigenSoftware/scripts/commit/073831d7a5a9013f1dabbab0d3f7b692536e4d2a))

## [8.0.0-alpha.20](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.19...v8.0.0-alpha.20) (2022-10-21)

### Bug Fixes

* **eslint-config:** disable avoidQuotes for object-shorthand ([530c49d](https://github.com/TrigenSoftware/scripts/commit/530c49d001da2f69f02d6ccbadc8f39055930275))

## [8.0.0-alpha.19](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.18...v8.0.0-alpha.19) (2022-10-11)

### Bug Fixes

* **eslint-config:** disable import rules for *.config.js ([92c80dc](https://github.com/TrigenSoftware/scripts/commit/92c80dc1665fc48f5f6c94330985d0107c5dd20b))

## [8.0.0-alpha.18](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.17...v8.0.0-alpha.18) (2022-10-11)

### Features

* **eslint-config:** remove babel, add tsm config ([7933cb3](https://github.com/TrigenSoftware/scripts/commit/7933cb3da5b2a1139ded40417bcc4dae6c080977))

## [8.0.0-alpha.17](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.16...v8.0.0-alpha.17) (2022-10-07)

### Features

* **project-files:** project files tool ([#39](https://github.com/TrigenSoftware/scripts/issues/39)) ([f7ef29a](https://github.com/TrigenSoftware/scripts/commit/f7ef29a7eccfabf68c47102bed5d3b80d736e5e3))

## [8.0.0-alpha.16](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.15...v8.0.0-alpha.16) (2022-05-02)

### Bug Fixes

* **lint-package-json:** fix cli ([4a86b3e](https://github.com/TrigenSoftware/scripts/commit/4a86b3e8748b11ff1375fe58e6244bfb9f765f58))

## [8.0.0-alpha.15](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.14...v8.0.0-alpha.15) (2022-05-02)

### Features

* **lint-package-json:** ignore option ([000251f](https://github.com/TrigenSoftware/scripts/commit/000251fb56bc1abd977b60f09f8b4257c5a25169))

## [8.0.0-alpha.14](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.13...v8.0.0-alpha.14) (2022-02-18)

### Bug Fixes

* **eslint-config:** overrides for rollup.config.js ([0e7aa61](https://github.com/TrigenSoftware/scripts/commit/0e7aa61b693e91906c6b78e17a2352a7b7238511))

## [8.0.0-alpha.13](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.12...v8.0.0-alpha.13) (2022-02-18)

### Features

* **eslint-config:** remove no-unnecessary-condition rule ([67961bc](https://github.com/TrigenSoftware/scripts/commit/67961bc0d2f96438a8642bfa7df86ff0619f9f52))

## [8.0.0-alpha.12](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.11...v8.0.0-alpha.12) (2022-02-17)

### Bug Fixes

* **eslint-config:** remove naming-convention rule ([84d736b](https://github.com/TrigenSoftware/scripts/commit/84d736b25c224e18fb65ec986b4fd07ebbe9e427))

## [8.0.0-alpha.11](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.10...v8.0.0-alpha.11) (2022-02-17)

### Bug Fixes

* **eslint-config:** remove import/extensions rule ([541a3f9](https://github.com/TrigenSoftware/scripts/commit/541a3f95b9d863427434a462d34d67d0778f831d))

## [8.0.0-alpha.10](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.9...v8.0.0-alpha.10) (2022-02-17)

### Bug Fixes

* **eslint-config:** disable no-unnecessary-condition for tests ([4cb268c](https://github.com/TrigenSoftware/scripts/commit/4cb268cd93ad3823c4dbced552388bec59685b59))

## [8.0.0-alpha.9](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.8...v8.0.0-alpha.9) (2022-02-17)

### Features

* **scripts:** run scripts and bins ([e093e94](https://github.com/TrigenSoftware/scripts/commit/e093e94e83db0faa3bc73aef9630735d76303224))

## [8.0.0-alpha.8](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.7...v8.0.0-alpha.8) (2022-02-15)

### Bug Fixes

* **lint-package-json:** fix config resolve ([b8c4c9c](https://github.com/TrigenSoftware/scripts/commit/b8c4c9c51516719e4c347abc27cba2e39d464e23))

## [8.0.0-alpha.7](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.6...v8.0.0-alpha.7) (2022-02-09)

### Features

* **eslint-config:** disable @typescript-eslint/prefer-nullish-coalescing ([f438810](https://github.com/TrigenSoftware/scripts/commit/f4388109e6edf609ce6d0eaaef7d6c262d702488))

## [8.0.0-alpha.6](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.5...v8.0.0-alpha.6) (2022-02-07)

### Bug Fixes

* **eslint-config:** fix import/extensions for json ([6d0627a](https://github.com/TrigenSoftware/scripts/commit/6d0627a858674d68fe183737c206c1109fd0d900))

## [8.0.0-alpha.5](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.4...v8.0.0-alpha.5) (2022-02-07)

### Bug Fixes

* **eslint-config:** fix rules for lint .d.ts files ([078da34](https://github.com/TrigenSoftware/scripts/commit/078da34146d17b111cea6c75cbd6dc0e782be24f))

### Features

* **eslint-config:** eslint-plugin-security was added ([23d596a](https://github.com/TrigenSoftware/scripts/commit/23d596a44f58292595e71f74d5c5e140f5bf77b2))
* **eslint-config:** remove eslint-plugin-security ([93993be](https://github.com/TrigenSoftware/scripts/commit/93993bec7448a7d226999bef07fd282d35877f84))
* **lint-package-json:** lint-package-json util ([0ec0b35](https://github.com/TrigenSoftware/scripts/commit/0ec0b35321a7b2281cc69f08afcf7a6770d6025f))
* new `run` cli ([#24](https://github.com/TrigenSoftware/scripts/issues/24)) ([05f820a](https://github.com/TrigenSoftware/scripts/commit/05f820a6396b5f57ab2b645de71d4b2f7f9c58cf))
* **npm-package-json-lint-config:** npm-package-json-lint config ([14956cb](https://github.com/TrigenSoftware/scripts/commit/14956cb391ed70888d3ceb0a42ae317d269e4863))

### BREAKING CHANGES

* Use `run` cli to run scripts from package.json, instead of using custom file with
plugins.

## [8.0.0-alpha.4](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.3...v8.0.0-alpha.4) (2022-01-18)

### Bug Fixes

* **deps:** update dependency dotenv to v14 ([#21](https://github.com/TrigenSoftware/scripts/issues/21)) ([934f1a2](https://github.com/TrigenSoftware/scripts/commit/934f1a2f1fdd3035db1ab6916fafaad076e44190))
* **scripts:** remove specs from package ([ed1e3d9](https://github.com/TrigenSoftware/scripts/commit/ed1e3d9b20d0cd9c912a46d8cef443882e1f93e5))

## [8.0.0-alpha.3](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.2...v8.0.0-alpha.3) (2022-01-15)

### Features

* **eslint-config:** remove prefix for interfaces ([e20f481](https://github.com/TrigenSoftware/scripts/commit/e20f481c2c4995592e416b3571e364ea864a6f78))

## [8.0.0-alpha.2](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.1...v8.0.0-alpha.2) (2022-01-14)

### Bug Fixes

* **deps:** update dependency dotenv to v11 ([#16](https://github.com/TrigenSoftware/scripts/issues/16)) ([27e4ce7](https://github.com/TrigenSoftware/scripts/commit/27e4ce7414f6d50fec9fe363238d771cf49b4cd7))
* **deps:** update dependency eslint to v8 ([#17](https://github.com/TrigenSoftware/scripts/issues/17)) ([9dac68c](https://github.com/TrigenSoftware/scripts/commit/9dac68c423a53a53f6ccbd5c19905cdb851b6ea5))
* **deps:** update dependency eslint-plugin-jest-dom to v4 ([#15](https://github.com/TrigenSoftware/scripts/issues/15)) ([8133db1](https://github.com/TrigenSoftware/scripts/commit/8133db151811134b8fc2a22df5efd63bb8d51387))
* **deps:** update typescript-eslint monorepo to v5 ([#18](https://github.com/TrigenSoftware/scripts/issues/18)) ([87f8d42](https://github.com/TrigenSoftware/scripts/commit/87f8d42f749665b8df0daa1c1631b9ac9ca57048))

### Features

* **browserslist-config:** update queries, add esm queries ([3031c6b](https://github.com/TrigenSoftware/scripts/commit/3031c6b322330be57654bdebc1012bddc20e7972))

## [8.0.0-alpha.1](https://github.com/TrigenSoftware/scripts/compare/v8.0.0-alpha.0...v8.0.0-alpha.1) (2022-01-12)

**Note:** Version bump only for package scripts

## 8.0.0-alpha.0 (2022-01-12)

### Bug Fixes

* **deps:** update dependency eslint-plugin-jest to v25 ([#9](https://github.com/TrigenSoftware/scripts/issues/9)) ([9beb335](https://github.com/TrigenSoftware/scripts/commit/9beb3357361683b4cf72b728c4b3c6c0c7abbbbe))
* **deps:** update dependency eslint-plugin-jsdoc to v37 ([#10](https://github.com/TrigenSoftware/scripts/issues/10)) ([03c58c6](https://github.com/TrigenSoftware/scripts/commit/03c58c6d43e4df6bacd9ee531c6eb97c1c67dd12))
* **deps:** update dependency eslint-plugin-testing-library to v5 ([#11](https://github.com/TrigenSoftware/scripts/issues/11)) ([1584bf5](https://github.com/TrigenSoftware/scripts/commit/1584bf586bf0072b8bac37b47ad967a89dc18e37))
* **eslint-config:** remove experemental rule ([1cdce61](https://github.com/TrigenSoftware/scripts/commit/1cdce61d9ccf715ded3307cd27a359bf2ae8405a))
* **scripts:** enable colors in sh task ([19bf5e8](https://github.com/TrigenSoftware/scripts/commit/19bf5e82a7c39f4c165add7688c5788424d71b17))
