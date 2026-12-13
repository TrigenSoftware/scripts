---
name: eslint-to-oxlint
description: Migrate Trigen-style repositories from @trigen/eslint-config to @trigen/oxlint-config, including package scripts, Node runtime setup, oxlint.config.ts files, nested monorepo configs, and cleanup of old ESLint config usage.
license: MIT
compatibility:
  - Claude Code
  - Codex
  - Cursor
  - Gemini CLI
  - GitHub Copilot
  - Windsurf
  - Cline
  - Roo Code
  - Goose
  - Continue
  - OpenCode
  - Amp
  - universal
metadata:
  author: dangreen
  tags:
    - eslint
    - oxlint
    - trigen
    - migration
    - javascript
    - typescript
---

# ESLint To Oxlint

Migrate a repository from `@trigen/eslint-config` to `@trigen/oxlint-config` with the same intent:

- root and package lint configs use `@trigen/oxlint-config`
- root and package `oxlint.config.ts` files wrap config objects with `defineConfig` from `@trigen/oxlint`
- direct ESLint CLI scripts become direct Oxlint CLI scripts
- staged-file ESLint hooks, such as `.nano-staged.json`, become Oxlint hooks
- workspace orchestration scripts keep their orchestration behavior
- old `eslint.config.*` and `.eslintrc.*` consumers are removed

## First Pass

Inspect before editing:

```bash
rg --files -g 'eslint.config.*' -g '.eslintrc*' -g 'package.json' -g '.nano-staged.json'
rg -n '@trigen/eslint-config|eslint\.config|eslintrc|eslint' package.json packages examples website .github README.md
test -f .nano-staged.json && rg -n 'eslint|oxlint' .nano-staged.json || true
rg -n '"lint"\s*:|"format"\s*:|"eslint"\s*:|"@trigen/eslint-config"' package.json packages/*/package.json examples/**/package.json website/package.json
rg --files -g 'tsconfig.json' packages examples website
```

Tell these apart:

- Active usage, to migrate: root/package `eslint.config.*`, `.eslintrc.*`, package deps on `@trigen/eslint-config`, scripts and staged-file hooks running `eslint`.
- Oxlint rule IDs like `eslint/no-console` inside Oxlint configs: keep.
- JS plugins used by `@trigen/oxlint-config`, such as `@stylistic/eslint-plugin`: keep.
- `engines.node` values in `package.json`: do not edit during this migration.
- Generated output (`.next/`, `.svelte-kit/`, `dist/`, `build/`, `coverage/`, package manager stores): do not edit, even when it contains copied ESLint comments.

If the repository already has staged migration work, read it first, so as not to duplicate it and to follow the config shapes already chosen. When the user asks what changed, summarize only the current step.

```bash
git diff --staged --stat
git diff --staged --name-only
```

## Dependencies And Engines

Use the repository package manager. Prefer `pnpm` if present.

```bash
pnpm add -D oxlint @trigen/oxlint @trigen/oxlint-config
```

For TypeScript repositories, also the optional type-aware backend:

```bash
pnpm add -D oxlint-tsgolint
```

`@trigen/oxlint` and `@trigen/oxlint-config` require Node 22+. If local tooling or CI uses an older one, tell the user and offer to update only runtime selectors: `.tool-versions` (minimum `nodejs 22.18.0`) and GitHub Actions `node-version`. Suggest removing older Node matrix entries only when the repository is ready to drop them.

## Scripts

Replace only direct ESLint CLI invocations:

```json
"lint": "oxlint"
```

Keep workspace orchestration scripts and update the package-level scripts they call:

```json
"lint": "pnpm -r --parallel --if-present --filter './packages/*' lint"
```

Add `format` scripts beside `lint` only when requested or when the migration policy includes formatting:

```json
"format": "oxlint --fix"
```

In a workspace root, orchestrated as `lint` is:

```json
"format": "pnpm -r --parallel --if-present --filter './packages/*' format"
```

### Staged Hooks

In `.nano-staged.json` replace direct ESLint commands, with the same file patterns:

```json
{
  "*.{c,m,}{js,ts}{x,}": "oxlint --fix"
}
```

Keep `nano-staged`, the hook setup dependencies and unrelated commands. If a staged command chains formatting or tests with ESLint, replace only the ESLint segment.

## Config Files

Use `oxlint.config.ts`, and wrap every root and package config object in `defineConfig` from `@trigen/oxlint`: it fixes Oxlint's inheritance of `ignorePatterns`/`env` from extended configs and of top-level `rules`.

Oxlint does not read `oxlint.config.mts`. In a CommonJS package make `oxlint.config.ts` loadable under the current Node/Oxlint setup, or discuss converting the package to ESM.

### Root Config

```ts
import { defineConfig } from '@trigen/oxlint'
import baseConfig from '@trigen/oxlint-config'
import testConfig from '@trigen/oxlint-config/test'

export default defineConfig({
  ignorePatterns: ['**/package/'],
  options: {
    typeAware: true,
    typeCheck: true
  },
  env: {
    node: true
  },
  extends: [
    baseConfig,
    testConfig
  ]
})
```

Add `options.typeAware` and `options.typeCheck` only when the repository uses TypeScript or type-aware Oxlint rules, with `oxlint-tsgolint` installed.

Translate ESLint environment configs to Oxlint `env`/`globals` fields. There is no `@trigen/oxlint-config/env` equivalent.

### Package Config

Use package-specific config files when the old ESLint setup had package-level configs. Put `rootConfig` first in `extends`, and do not spread it into the local object or reset `options`.

```ts
import { defineConfig } from '@trigen/oxlint'
import moduleConfig from '@trigen/oxlint-config/module'
import testConfig from '@trigen/oxlint-config/test'
import rootConfig from '../../oxlint.config.ts'

export default defineConfig({
  extends: [
    rootConfig,
    moduleConfig,
    testConfig
  ]
})
```

Import package configs before the relative `rootConfig`.

Every old config has an analog under the same subpath: `@trigen/eslint-config/<name>` becomes `@trigen/oxlint-config/<name>` for `commonjs`, `module`, `bundler`, `test`, `react`, `storybook`, `typescript`, `typescript-type-checked`. Do not silently downgrade `typescript-type-checked` to `typescript`.

For old `dom-test` or `react-test` configs, start from `test`, `react`, and explicit `env`/`globals` overrides; add custom rules only if the repo actually needs them.

For Svelte configs, set `env.svelte = true` and usually disable rules that misread Svelte files:

```ts
rules: {
  'stylistic-js/indent': 'off',
  'eslint/no-undef': 'off'
}
```

After `oxlint --fix` on Svelte files, inspect `<script>` blocks for broken indentation, such as an `import type` line moved to column 0.

### Monorepo And Nested Configs

Migrate all active config scopes, not only package roots:

- root config
- `packages/*/oxlint.config.ts`
- nested package configs such as `packages/*/src/internals/oxlint.config.ts`
- `examples/**/oxlint.config.ts`
- `website/oxlint.config.ts`

Base a nested config on the nearest old `eslint.config.js` and the sibling Oxlint configs already in place. Keep custom `rules`, `env`, `globals`, and `overrides` local to that scope.

An override that remaps imported configs only to force module JS files may not be needed after moving to the bundler config: remove it then.

### TypeScript Project Includes

When `oxlint.config.ts` appears at a package/example root:

- add `"*.ts"` to an explicit `include` array of its `tsconfig.json`, so the config file is inside the project. Leave tsconfigs that rely on the default or framework-generated include alone, unless the config file is otherwise excluded
- enable `compilerOptions.allowImportingTsExtensions`, as the configs import each other with explicit `.ts`
- in an emit-capable base config also enable `compilerOptions.rewriteRelativeImportExtensions`, otherwise TypeScript rejects emit
- exclude `**/*.config.ts` in `tsconfig.build.json`, beside the excludes it already has, to keep config files out of declaration emit

Root of emit-capable packages:

```jsonc
// tsconfig.json
{
  "compilerOptions": {
    "moduleResolution": "NodeNext",
    "allowImportingTsExtensions": true,
    "rewriteRelativeImportExtensions": true,
    "declaration": true
  }
}
```

Package build:

```jsonc
// tsconfig.build.json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "dist"
  },
  "include": [
    "src"
  ],
  "exclude": [
    "**/*.config.ts",
    "**/*.spec.ts"
  ]
}
```

## Cleanup

After creating Oxlint configs:

- delete active `eslint.config.*` files
- delete active `.eslintrc.*` files
- remove `@trigen/eslint-config` from consumer package dependencies
- remove `eslint` CLI dependencies from consumers when they are no longer used
- remove direct `eslint` commands from `.nano-staged.json`, if present
- keep `@trigen/oxlint`, `oxlint`, and `@trigen/oxlint-config`; they are active migration dependencies
- remove `.eslintrc.*` entries from template file lists, if the repo has them
- remove or update README references to `@trigen/eslint-config`

Then offer the user a separate pass over ESLint inline directives (`eslint-disable`, `eslint-enable`, `eslint-disable-line`, `eslint-disable-next-line`). Do not do it silently. On an explicit request, loop over files and comments:

1. Remove one `eslint-disable*` comment.
2. Run `pnpm oxlint ./path/to/file`.
3. A new diagnostic: restore the comment as the corresponding `oxlint-disable*` directive with Oxlint rule IDs. None: leave it removed.

Exclude generated directories, and use a timeout and visible progress on long runs. Parse the output for diagnostics: Oxlint warnings may not produce a non-zero exit code.

Common rule namespace conversions:

| ESLint directive rule | Oxlint directive rule |
|---|---|
| `@typescript-eslint/no-explicit-any` | `typescript/no-explicit-any` |
| `@typescript-eslint/no-magic-numbers` | `eslint/no-magic-numbers` |
| `@typescript-eslint/naming-convention` | usually delete if no diagnostic, otherwise use the reported Oxlint rule |
| `prefer-const` | `eslint/prefer-const` |
| `max-params` | `eslint/max-params` |
| `react-hooks/exhaustive-deps` | `react-hooks/exhaustive-deps` |
| `import/extensions` | often delete if no diagnostic |

## Oxlint Config Gotchas

- Top-level ignores use `ignorePatterns`.
- `overrides` take `files`, `excludeFiles`, `env`, `globals`, `plugins`, `jsPlugins` and `rules`, not `ignores`. For negation use `files` patterns with `!pattern`.
- Valid rule IDs look like `eslint/no-unused-vars`, `import/no-default-export`, `typescript/no-explicit-any`, `trigen/import-order`.
- `typescript/unbound-method` may flag methods that are bound at runtime but typed as class methods. Prefer a narrow type-level fix, such as a `Bound<T, K>` helper for returned objects, over broad rule suppression.
- In React/Preact/Solid prop types, prefer callback properties (`onChange: (value: string) => void`) over method signatures (`onChange(value: string): void`) where Oxlint or TypeScript tells them apart.

## Verification

Run focused checks while migrating:

```bash
pnpm oxlint --deny-warnings
pnpm test:unit
```

Validate by running Oxlint on real files: `oxlint --print-config` has produced misleading output for nested/extended configs.

If newly enabled rules catch existing code, fix it when the fix is mechanical and local, such as import order. If the failure is broad or changes project policy, report it and ask before relaxing rules.

Before finishing, confirm (the first two searches should be empty):

```bash
rg --files -g 'eslint.config.*' -g '.eslintrc*'
rg -n '@trigen/eslint-config|eslint\.config|eslintrc' --glob '!**/CHANGELOG.md'
test -f .nano-staged.json && rg -n 'eslint --|eslint ' .nano-staged.json || true
git grep -n 'eslint-disable' -- '*.js' '*.jsx' '*.ts' '*.tsx' '*.d.ts' || true
```

Do not run checks the user told you not to run, and say plainly in the final response which were skipped.
