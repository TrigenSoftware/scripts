---
name: flat-layers-design
description: Flat Layers Design (FLD), the folder structure and layering rules for simple frontend apps in any framework. Apply when scaffolding an app, adding a feature, or deciding where a file belongs and what it may import.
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
    - architecture
    - project-structure
    - frontend
    - layering
---

# Flat Layers Design

Flat Layers Design (FLD) splits an app into layers by *role* (what a module is), not by feature. Every layer is a flat list of modules, and dependencies point one way. It is for small and medium apps (SPA or SSR, one team) and deliberately does not slice layers by domain, see [When it grows](#when-it-grows).

This skill says only which folder a module belongs to and what it may import. Conventions inside a component (folder, props, stories) live in `ui-component` and framework skills such as `react-component`.

The trees come from a React + Vite app. With another framework keep the layout and swap the file types and idioms (`.vue`, `.svelte`, composables).

## Layout

```
index.html         — CSR only: loads /app/index.tsx and /app/styles.css
scripts/           — build helpers (svg-sprite.js, precompress.js)
.storybook/        — main.ts (stories glob ../app/**/*.stories.*), preview.ts (imports app/styles.css)
app/
  index.tsx        — entry point: mounts the app (CSR) or exports the routes → pages tree (SSR)
  server.ts        — SSR server (optional)
  styles.css       — global CSS entry: normalize, fonts, uikit/variables.css, uikit/globals.css
  vite-env.d.ts    — Vite env typings (ImportMetaEnv)
  oxlint.config.ts — browser-env lint config extending the root one (optional)
  assets/          — favicon.svg, logo.svg, fonts/, icons/*.svg → sprite.svg
  shared/          — app-wide constants, types, pure utils
  services/        — data access and domain logic: API clients, adapters, types, mocks
  stores/          — application state: one folder per domain + router, query, intl
  uikit/           — presentational components and design tokens
  blocks/          — business blocks: uikit + stores composed into features
  pages/           — route pages and layouts
```

Source lives in `app/`, not `src/`. The `~` alias points to `app/` (`resolve.alias` in Vite, `paths` in tsconfig).

## Dependency direction

```
pages ──► blocks ──► uikit
  │          │
  ▼          ▼
stores ──► services ──► shared
```

| Layer | May import | Must not import |
|-------|------------|-----------------|
| `shared` | packages only | any app layer |
| `services` | `services`, `shared` | `stores`, `uikit`, `blocks`, `pages` |
| `stores` | `stores`, `services`, `shared` | `uikit`, `blocks`, `pages` |
| `uikit` | `uikit`, `assets`, `shared` | `stores`, `blocks`, `pages`; `services` only as a `type` import, and only when the type can't reasonably be declared in `uikit` |
| `blocks` | `blocks`, `uikit`, `stores`, `services`, `shared`, `assets` | `pages` |
| `pages` | everything | — |

Blocks and pages take from `services` only types, error codes, constants and pure helpers; queries and mutations go through `stores`.

## Where does it go?

| You have… | Put it in |
|-----------|-----------|
| a visual element with no copy and no data knowledge | `uikit/<Name>/` |
| a component that reads a store, has copy, or collects analytics | `blocks/<Name>/` |
| a part of one block's own job: a sub-part, a variant | inside that block: `blocks/<Name>/<Part>.tsx`, `blocks/<Name>/types/` |
| a helper, hook/composable or messages factory about a domain or a topic, however many use it today | that layer's `shared/`: `blocks/shared/garden.ts`, `uikit/shared/readOnly.ts`; a hook in `shared/hooks.ts` or `shared/hooks/<domain>.ts` |
| a screen bound to a route, or a layout | `pages/<Name>/` |
| a route path | `stores/router/index.ts`, then register the page in `index.tsx` |
| domain state, derived state, queries, mutations, redirects after actions | `stores/<domain>/` |
| an API call, wire ↔ domain mapping, domain error codes | `services/<domain>/` |
| domain logic without external I/O (password policy, document parsing, image URL building) | `services/<domain>/` too |
| a pure util with no domain (array, date, hashing) | `shared/utils/<topic>.ts` |
| an app-wide constant or type | `shared/constants.ts`, `shared/types.ts` |
| a design token, breakpoint, mixin, typography class | `uikit/variables.css`, `media.css`, `mixins.module.css`, `typography.module.css` |
| an icon | `assets/icons/<name>.svg`, then rebuild `sprite.svg` (see `svg-sprite-icons`) |
| a translation | `services/intl/translations/<locale>.json` |

## Layers

### `shared/`

```
shared/
  constants.ts   — INPUT_DELAY, SECOND, MINUTE…
  types.ts       — app-wide types not owned by a domain
  utils/
    index.ts     — re-exports
    array.ts  dateTime.ts  number.ts  sha256.ts   — one file per topic
```

Imports nothing from the app. In a tiny app this collapses into a single `app/constants.ts`.

### `<layer>/shared/`

Every layer may keep an optional `shared/` folder of its own for code that is about a domain or a topic of the layer rather than one module's own job.

Where code goes follows what it is about, never how many modules use it today: placed by a count, it would move each time a consumer comes or goes. Code about a domain goes to that domain's home (its service, its `<layer>/shared/<domain>.ts`) from the start, with one consumer or none yet. Code that serves one module's own job stays inside that module.

```
services/shared/  — wire-format helpers several adapters use
stores/shared/    — helpers several domain stores repeat
uikit/shared/     — readOnly.ts: read-only props for Checkbox and Radio
blocks/shared/    — messages.ts, garden.ts, hooks.ts…: message sets, per-domain helpers and hooks
pages/shared/     — messages.tsx: titles and breadcrumbs shared by pages
```

- It imports only what its layer may import.
- It has no `index.ts`: import its files by name (`../shared/readOnly`).
- Files are named by domain (`garden.ts`) or, in a layer without domains such as uikit, by topic (`readOnly.ts`), never by kind (no `utils.ts` dumps). The one exception is hooks: `hooks.ts`, or a `hooks/` folder of files named by domain or topic, so the linter finds them (see the `react-component` skill).
- Domain-free code that needs nothing from the layer (array, date, hashing utils) goes to the app-wide `shared/`.

### `services/`

Data access and domain logic. No state, no UI, no imports from the component framework.

```
services/
  api/
    index.ts             — export * from './api', './types', './causeFromResponse'
    api.ts               — ApiService interface + env switch (SSR → server, else client)
    api.client.ts        — browser fetch wrapper (relative /api/ base)
    api.server.ts        — SSR fetch wrapper (absolute host, forwards cookies / Accept-Language)
    api.mock.ts          — in-memory mock API assembled from the domain *.mock.ts modules
    types.ts             — HttpStatus, Page<T>, PageParams
    causeFromResponse.ts — builds Error `cause` from a failed Response
  mock/db.mock.ts        — in-memory collections used by the mocks
  intl/                  — IntlService + translations/<locale>.json
  logger/                — LoggerService
  garden/                — a domain, see below
  plant/  post/  report/  user/  image/  audio/  document/  password/
```

A domain folder:

```
services/garden/
  index.ts           — export * from './garden', './types', './schemas' and './validators' (never the mock)
  garden.ts          — GardenService: one method per endpoint; throws GardenError codes
  types.ts           — RawGarden (wire shape), Garden (domain shape), GardenParams, GardenError
  schemas.ts         — RawGardenSchema: what an answer is checked by, where the app checks it
  validators.ts      — gardenLink(), gardenUserUnique(): the rules of a domain's value that a form checks
  adapters.ts        — unpackGarden(raw) / packGarden(params) — the only place that knows both shapes
  garden.mock.ts     — seed(db) + routes(app, db) for the mock API
  adapters.spec.ts   — tests for adapters and other pure logic
```

- The folder names the domain, so a file beside the service is named by what it holds: `types.ts`, `schemas.ts`, `adapters.ts`, `validators.ts`, never `garden.types.ts`. The service keeps the domain's name, `garden.ts`, and the mock its `.mock` suffix, which tools and globs match (`*.mock.ts`).
- Error codes are a `const` object of string constants in the service's `types.ts`; the service throws `new Error(GardenError.NotFound, await causeFromResponse(response))`. UI maps codes to messages, never reads `error.message` as copy.
- A service that needs another's failure under its own code catches it where it calls, in a plain `try`/`catch`, and throws its own `Error` with the caught one as its `cause`. A code is never handed down as a parameter to be thrown further in. A predicate such as `isUnauthorized` reads the causes to their end.
- `Raw*` types mirror the wire format; everything above `services` sees only domain types. Where the app checks its answers with a schema library (Valibot, Zod), every schema of the domain lives in `schemas.ts`, and `types.ts` infers the `Raw*` type from it through a type import (`type RawGarden = v.InferOutput<typeof RawGardenSchema>`).
- A service does not need external I/O. Image URL building (`image/imageUrl.ts`), password policy (`password/password.ts`), document parsing (`document/`) carry business rules, so they are services, not `shared/utils`; stores and blocks may both use them.
- In a tiny app a domain is two flat files, which name the domain themselves: `services/<domain>.ts` + `services/<domain>.types.ts`.

### `stores/`

One folder per domain and per infrastructure store, with a file per subdomain once a domain has several concerns. Names are camelCase.

```
stores/
  router/
    index.ts    — routes map, public-routes set, route params
  query/
    index.ts    — query/cache client setup (dedupe, SSR, error logging), if a query library is used
  intl/
    index.ts    — locale + message loading
  user/  garden/  plant/  post/     — domain stores
  report/
    index.ts                        — the domain's base
    list.ts  write.ts               — its subdomains
    write.water.ts  write.pest.ts   — parts of write.ts
    index.spec.ts  write.spec.ts
```

A store holds the state and the actions of its domain (for `garden`: the current garden, its loading and error state, `createGarden`, `deleteGarden`), reads services for data and other stores for context (`../router` params, `../query` client). Any state library will do. The store is the only layer that calls service methods, and navigation after an action (redirect after login, go to the created entity) lives in the store, not in the block.

A store file goes whole into every chunk that imports any one of its stores, so cut a domain by its subdomains:

- `{domain}/index.ts`, the base, holds what its subdomains share: the domain's query keys and entities, and the stores the app's frame reads on every page.
- `{domain}/{subdomain}.ts` holds the stores of one concern and what only they read, their keys, constants and helpers: `plant/list.ts`, `plant/selection.ts`, never `plant/plant.list.ts`. A subdomain is named in one word, by what its stores are about.
- `index.ts` is the base's own code, never a barrel as in the other layers: it re-exports nothing, and a subdomain or a part is imported from its file, `~/stores/plant/list`. Behind a barrel, what else a chunk carries depends on `sideEffects` in the app's `package.json`.
- A subdomain imports its base, `./index`, and other domains' files; a base imports none of its subdomains, so no cycle forms.
- A new store goes to the subdomain it serves, or opens one; the base takes it only when the frame reads it.
- What one page reads from the address is that page's store, in its subdomain, not the shared route-params store every chunk carries.

A file still too long after that, such as a form with many variants, is cut into parts. Parts load with their store, so this cut is for the reader, not for the chunks:

- What needs no state goes to `services/<domain>/` first.
- A part is `{subdomain}.{part}.ts` beside its subdomain's file, named by what it holds: `write.pest.ts` has the fields of a pest and what they send. The prefix tells it from a subdomain.
- The stores stay in `write.ts`, which imports its parts, never the reverse. What declares a store of its own is a subdomain, not a part.
- A base has no parts: what makes it too long goes to a subdomain.

In a tiny app a domain is one flat file, `stores/<domain>.ts`.

### `uikit/`

The UI kit tier (see `ui-component`): no copy, no stores, no business logic; labels come through props. Root files are the design system:

```
uikit/
  variables.css          — design tokens as CSS custom properties (colors, fonts, sizes, durations, shadows)
  globals.css            — element defaults (body, a); the only global styles besides styles.css
  media.css              — @custom-media breakpoints (--screenSm, --screenMd, --screenReducedMotion…)
  mixins.module.css      — classes each component applies from its tsx (see css-mixin skill)
  typography.module.css  — h1/h2/text/muted/link classes + typography.stories.tsx
  types.ts               — ElementType, AsElementProps<T> for polymorphic `as` components
  hooks.ts               — generic UI hooks/composables (e.g. useFormValidity, useTextBlink), optional
  shared/                — internal code several components share (readOnly.ts), optional
  Icon/                  — sprite icon component (svg-sprite-icons skill)
  Button/  Input/  Form/  FormGroup/  Text/ …
```

- `hooks.ts` is exported at the same level as the components: blocks and pages import it (`~/uikit/hooks`). With many hooks it can be a `hooks/` folder.
- `shared/` is internal: only uikit components import it.

### `blocks/`

A block composes uikit components with stores and owns its copy. One folder per block, structured per the framework's component skill. Sub-parts and variants that serve the block's own job stay inside it; what is about a domain goes to `blocks/shared/<domain>.ts` from the start:

```
blocks/
  shared/
    messages.ts      — message sets used by many blocks (common, password…)
    garden.ts  post.ts  report.tsx  image.ts   — per-domain helpers: messages, render helpers
    hooks.ts         — hooks several blocks share; a `hooks/` folder of domain files when there are many
  GardenForm/
    index.ts
    GardenForm.tsx
    GardenForm.stories.tsx
    GardenFormLinks.tsx   — sub-component used only here
  ReportFormModal/
    ReportFormModal.tsx
    messages.ts           — block's messages factory when several files need it
    VoiceField.tsx
    types/                — one file per variant (water.tsx, pest.tsx…) + index.tsx
```

- Blocks may use other blocks (`../GardenLinks`).
- Each block has its own translation namespace, the camelCase block name (`gardenCard`, `loginForm`). Its messages are declared privately in the block file, or in `messages.ts` when several files of the block need them.

### `pages/`

One folder per route plus layouts. A page composes blocks and uikit; its own CSS is only layout (grid, spacing between blocks).

```
pages/
  shared/messages.tsx   — page-level messages: titles, breadcrumbs shared by pages
  RootLayout/           — head/meta, link behaviour; renders the child route outlet
  AppLayout/  AuthLayout/   — layouts with chrome (header, nav) — or a single Layout/
  Home/
    index.ts            — export * from './Home'; export { default } from './Home'
    Home.tsx            — export default function Home()
    Home.module.css
    skeleton.tsx        — HomePageSkeleton: the page's shape while its code comes
```

- A page is the default export of its own file, and `index.ts` re-exports it so `index.tsx` can lazy-load pages. Default exports are allowed only here (lint override for `pages/*/*`).
- A router with SSR preloading may require extra named exports next to the component. With `@nano_kit/react-router` a page/layout module exports `Stores$()` (own messages + spread of its blocks' `*Stores$`) and `Head$()` (title, meta), and blocks export a matching `<Block>Stores$()`. Keep them in the file with the default export, as tooling tells a page module by it: `@nano_kit/ssr` removes `Stores$()` from the client build only there, and an `index.ts` that adds the default export over `export *` leaves it in.
- Page translation namespaces: `<name>Page` (`homePage`, `gardenPage`) or the shared `pages`.

### Entry points

- **CSR:** `index.html` → `app/index.tsx` mounts the app (e.g. `createRoot` in React); the routes → pages tree lives in `app/App.ts`.
- **SSR:** `app/index.tsx` exports `routes` and the `pages` tree (e.g. `layout(RootLayout, [page('home', loadable(() => import('./pages/Home'), HomePageSkeleton)), …])`); `app/server.ts` is the HTTP server (Hono); the SSR Vite plugin points at both.

## Import conventions

- Cross-layer imports go through the alias: `~/uikit/Button`, `~/stores/garden`, `~/services/garden`.
- Same-layer imports are relative: `../shared/messages`, `../GardenLinks`, `../Text`, `../router`.
- Import through the folder's `index.ts`. In `stores` it gives the base alone, and the rest is imported by file: `~/stores/garden/users`. Elsewhere deep imports are for opt-in entry points: `~/uikit/RichTextEditor/loadable`, `~/uikit/Form/skeleton`, `~/services/api/api.mock`. A component's CSS module is never re-exported from `index.ts`: a component that takes another one's classes imports it by path, `../RichText/RichText.module.css`.
- Order inside a file: packages → `~/…` → relative → the CSS module last.

## Stories and tests

- `*.stories.tsx` and `*.spec.ts(x)` sit next to the code they cover; the Storybook glob is `app/**/*.stories.*`.
- Story title's first segment is the layer: `UIKit/Button`, `Blocks/GardenCard`, `Pages/Home`.
- uikit stories are pure. Block and page stories provide the mock API (`MockApiService`) and a virtual navigation, so the block runs against `services/*/*.mock.ts` data.
- Tests concentrate in `services` (adapters, parsers, pure rules) and uikit utils; blocks and pages are covered by stories.

## Adding a feature

1. `services/<domain>/`: types (`Raw*` and domain) and their schemas, service methods, adapters, mock routes + seed; export from `index.ts`.
2. `stores/<domain>/`: state, queries, mutations, redirects.
3. `uikit/`: new presentational pieces, if the kit lacks them.
4. `blocks/<Name>/`: the feature UI over the store; translations into `services/intl/translations/*.json`.
5. `stores/router/index.ts`: route; `pages/<Name>/`: page; register it in `index.tsx`.
6. Stories for the block and page; specs for the adapter.

## When it grows

- Keep layers flat. Cross-cutting code goes to `<layer>/shared/<domain>.ts`, not to nested feature folders.
- The domains of `services` and `stores` take one form per layer: all folders or, in a tiny app, all flat files. When one outgrows its flat form, the whole layer moves to folders, never that one alone.
- A sub-component becomes a block when it is a job of its own, a feature a screen shows by itself, not when a second consumer appears.
- A domain service or a store that outgrows one file splits into files beside it in its folder, not into sub-folders.
- When a layer stops fitting on one screen, the app has outgrown this structure and its layers need slicing by domain, which is out of scope here.
