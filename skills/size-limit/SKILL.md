---
name: size-limit
description: Set up and maintain size-limit checks for browser-targeted, tree-shakeable library packages. Apply when adding size checks to a package, or updating limits after code changes.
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
    - size-limit
    - bundle-size
    - library
    - ci
---

# Size Limit

Pin bundle size as a tested contract with [size-limit](https://github.com/ai/size-limit), so a regression fails `npx size-limit` instead of silently shipping. It is for libraries that target the browser and are designed for tree-shaking (see the `tree-shaking` skill), not for Node-only tools, CLIs or server-side code.

## Setup

Per package with a public surface:

- dev dependencies: `size-limit` + `@size-limit/preset-small-lib`;
- a script: `"test:size": "size-limit"`;
- a `.size-limit.json` next to `package.json`.

Each entry measures one bundle (`path` + optional `import` subset) against a pinned `limit`:

```json
[
  {
    "name": "All publics",
    "path": "dist/index.js",
    "import": "*",
    "limit": "2.75 kB"
  },
  {
    "name": "Signal",
    "path": "dist/index.js",
    "import": "{ signal }",
    "limit": "1.35 kB"
  }
]
```

Brotli is the default compression, so entries need no flag and no suffix in the name.

For tree-shakeable libraries, measure several import subsets of the same dist file (minimal, popular, all publics via `import: "*"`). A regression then shows up as a specific entry blowing its limit, and the delta between subsets is the size of the subsystem that can be dropped.

## Noise, and how limits are pinned

Brotli output is noisy at small sizes: an unrelated one-line change can move it by a few bytes in either direction.

**Limits are pinned on a 0.05 kB step.** Round the measured size **up to the next multiple of 50 bytes**, with no extra headroom on top. Values under 1000 B are written in bytes (`600 B`), the rest in kB (`4.35 kB`).

**Optional Gzip twins.** Gzip is steadier at small sizes, so it helps when a Brotli number moves ambiguously. Only for projects that track size strictly. Each entry then exists twice, `<name> (Gzip)` with `"gzip": true` and `<name> (Brotli)` without it:

```json
[
  {
    "name": "Signal (Gzip)",
    "gzip": true,
    "path": "dist/index.js",
    "import": "{ signal }",
    "limit": "1.45 kB"
  },
  {
    "name": "Signal (Brotli)",
    "path": "dist/index.js",
    "import": "{ signal }",
    "limit": "1.35 kB"
  }
]
```

## Keeping limits current

After a change that can affect the output, rebuild and re-pin the limits: at most after every edit, at minimum before every commit. In a monorepo, base packages are bundled into dependents at measure time, so rebuild the whole chain first:

```sh
pnpm -r --filter './packages/*' build     # sequentially, never --parallel
# then, per package with a .size-limit.json — via the package script if it has one:
pnpm test:size   # or: npx size-limit --json
```

Re-pin each changed entry by the rounding rule above. A limit that went **up** is a size regression: surface it to the user, never raise the number silently.
