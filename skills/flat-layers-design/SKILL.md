---
name: flat-layers-design
description: Flat Layers Design (FLD), the folder structure and layering rules for simple frontend apps, framework-agnostic — app/ split into shared, services, stores, uikit, blocks and pages, each a flat list of modules with a one-way dependency direction. Covers what goes where, naming, imports, stories/tests placement and the steps to add a feature. Apply when scaffolding a new app, adding a feature, or deciding where a file belongs.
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

Flat Layers Design (FLD) splits the app into layers by *role* (what a module is), not by feature. Every layer is a flat list of modules, and dependencies point one way only. This is the structure for small and medium apps (SPA or SSR, one team). It deliberately does not slice layers by domain — see [When it grows](#when-it-grows).

Component-level conventions (folder per component, props, stories) live in the framework-agnostic `ui-component` skill and framework skills such as `react-component`; this skill only says which folder a module belongs to and what it may import.

The trees below are taken from a React + Vite app, so they show `.tsx` components, `*.stories.tsx` and hooks. With another framework keep the layout and swap the file types and idioms (`.vue`, `.svelte`, composables…).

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
  stores/          — application state: one file per domain + router, query, intl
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
| a helper, hook/composable or messages factory about a domain or a topic rather than one module's job, however many use it today | that layer's `shared/`: `blocks/shared/garden.ts`, `uikit/shared/readOnly.ts`; a hook in `shared/hooks.ts` or `shared/hooks/<domain>.ts` |
| a screen bound to a route, or a layout | `pages/<Name>/` |
| a route path | `stores/router.ts`, then register the page in `index.tsx` |
| domain state, derived state, queries, mutations, redirects after actions | `stores/<domain>.ts` |
| an API call, wire ↔ domain mapping, domain error codes | `services/<domain>/` |
| domain logic without external I/O (password policy, document parsing, image URL building) | `services/<domain>/` too — it is still a service |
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

Besides the app-wide `shared/`, every layer — `services`, `stores`, `uikit`, `blocks`, `pages` — may keep a `shared/` folder of its own for code that is about a domain or a topic of the layer rather than one module's own job. It is optional.

Where code goes follows what it is about, never how many modules use it today. Code never reaches a final state: a count changes with every feature, and code placed by it would move each time a consumer comes or goes. Code about a domain that already has a home (its service, its `<layer>/shared/<domain>.ts`) goes there from the start, with one consumer or none yet; code that serves one module's own job stays inside that module.

```
services/shared/  — wire-format helpers several adapters use
stores/shared/    — helpers several domain stores repeat
uikit/shared/     — readOnly.ts: read-only props for Checkbox and Radio
blocks/shared/    — messages.ts, garden.ts, hooks.ts…: message sets, per-domain helpers and hooks
pages/shared/     — messages.tsx: titles and breadcrumbs shared by pages
```

- It is part of its layer and imports only what the layer may import.
- It has no `index.ts`: import its files by name (`../shared/readOnly`).
- Files are named by domain (`garden.ts`) or, in a layer without domains such as uikit, by topic (`readOnly.ts`) — never by kind (no `utils.ts` dumps). Hooks are the one exception: they go to `hooks.ts`, or to a `hooks/` folder of files named by domain or topic, so the linter finds them (see the `react-component` skill).
- Domain-free code that needs nothing from the layer (array, date, hashing utils) goes to the app-wide `shared/` instead.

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

- The folder names the domain, so a file beside the service is named by what it holds: `types.ts`, `schemas.ts`, `adapters.ts`, `validators.ts`, never `garden.types.ts`. The service itself keeps the domain's name, `garden.ts`, and the mock its `.mock` suffix, which tools and globs match (`*.mock.ts`).
- Error codes are a `const` object of string constants; the service throws `new Error(GardenError.NotFound, await causeFromResponse(response))`. UI maps codes to messages, never reads `error.message` as copy.
- A service that needs another's failure under its own code catches it where it calls, in a plain `try`/`catch`, and throws its own `Error` with the caught one as its `cause`. A code is never handed down as a parameter to be thrown further in. The codes live in the service's `types.ts`, and a predicate such as `isUnauthorized` reads the causes to their end.
- `Raw*` types mirror the wire format; everything above `services` sees only domain types. Where the app checks its answers with a schema library (Valibot, Zod), every schema of the domain lives in `schemas.ts`, and `types.ts` infers the `Raw*` type from it through a type import (`type RawGarden = v.InferOutput<typeof RawGardenSchema>`), so `types.ts` stays types and error codes.
- A service does not need external I/O to be a service. Image URL building (`image/imageUrl.ts`), password policy (`password/password.ts`), document parsing (`document/`) work with domain data and carry business rules, so they are services here, not `shared/utils`; both stores and blocks may use them.
- In a tiny app a domain is two flat files, which name the domain themselves with no folder to do it: `services/<domain>.ts` + `services/<domain>.types.ts`.

### `stores/`

One file per domain plus infrastructure stores, and a file per subdomain once a domain has several concerns. camelCase file names — these are not components.

```
stores/
  router.ts   — routes map, public-routes set, route params
  query.ts    — query/cache client setup (dedupe, SSR, error logging), if a query library is used
  intl.ts     — locale + message loading
  user.ts  garden.ts  plant.ts  post.ts  report.ts   — domain stores
  plant.list.ts  plant.selection.ts                   — a domain's subdomains
```

A store holds the state and the actions of its domain (for `garden`: the current garden, its loading and error state, `createGarden`, `deleteGarden`), reads services for data and other stores for context (`./router` params, `./query` client). The state library is not prescribed (signals, atoms, observables, a query client); whatever it is, the store is the only layer that calls service methods, and navigation side effects of an action (redirect after login, go to the created entity) live in the store, not in the block.

A store file goes whole into every chunk whose code imports any one of its stores, so a page pays for every store beside the one it reads. Cut a domain by its subdomains:

- `stores/{domain}.ts` holds what its subdomains share: the domain's query keys and entities, and the stores the app's frame reads on every page.
- `stores/{domain}.{subdomain}.ts` holds the stores of one concern and what only they read, their keys, constants and helpers: `plant.list.ts`, `plant.selection.ts`. A subdomain is named in one word, by what its stores are about.
- A subdomain imports its base and other domains' files; a base imports none of its subdomains, so no cycle forms. A store is imported from the file that holds it, never through the base.
- A file of one store stays whole. A new store goes to the subdomain it serves, or opens one; the base takes it only when the frame reads it.
- What one page reads from the address is that page's store, in its subdomain, not the shared route-params store every chunk carries.

### `uikit/`

The UI kit tier (see `ui-component`, and framework skills such as `react-component`): no copy, no stores, no business logic; labels come through props. Root files are the design system:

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

- `hooks.ts` is exported from uikit at the same level as the components: blocks and pages import it (`~/uikit/hooks`). With many hooks it can be a `hooks/` folder instead.
- `shared/` is internal: only uikit components import it.

### `blocks/`

The business-logic tier: a block composes uikit components with stores and owns its copy. One folder per block, structured per the component skill of the framework (e.g. `react-component`). A block keeps inside it what serves its own job, its sub-parts and its variants; what is about a domain goes to `blocks/shared/<domain>.ts` from the start:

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
- Each block has its own translation namespace, camelCase block name (`gardenCard`, `loginForm`); the block's messages are declared privately in the block file, or in `messages.ts` when several files of the block need them.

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

- A page is the default export of its own file, and `index.ts` re-exports it so `index.tsx` can lazy-load pages; this is the only place default exports are allowed (lint override for `pages/*/*`).
- A router with SSR preloading may require extra named exports next to the component. E.g. with `@nano_kit/react-router` a page/layout module exports `Stores$()` (own messages + spread of its blocks' `*Stores$`) and `Head$()` (title, meta), and blocks export a matching `<Block>Stores$()`. Keep them in the file with the default export: tooling tells a page module by it, e.g. the `@nano_kit/ssr` plugin removes `Stores$()` from the client build only there, and an `index.ts` that adds the default export over `export *` leaves it in.
- Page translation namespaces: `<name>Page` (`homePage`, `gardenPage`) or the shared `pages`.

### Entry points

- **CSR:** `index.html` → `app/index.tsx` mounts the app (e.g. `createRoot` in React); the routes → pages tree lives in `app/App.ts`.
- **SSR:** `app/index.tsx` exports `routes` and the `pages` tree (e.g. `layout(RootLayout, [page('home', loadable(() => import('./pages/Home'), HomePageSkeleton)), …])`); `app/server.ts` is the HTTP server (Hono); the SSR Vite plugin points at both.

## Import conventions

- Cross-layer imports go through the alias: `~/uikit/Button`, `~/stores/garden`, `~/services/garden`.
- Same-layer imports are relative: `../shared/messages`, `../GardenLinks`, `../Text`, `./router`.
- Import through the folder's `index.ts`. Deep imports are reserved for opt-in entry points: `~/uikit/RichTextEditor/loadable`, `~/uikit/Form/skeleton`, `~/services/api/api.mock`. This is about code: a component's CSS module is never re-exported from `index.ts`, so a component that takes another one's classes imports that module by its path, `../RichText/RichText.module.css`.
- Order inside a file: packages → `~/…` → relative → the CSS module last.

## Stories and tests

- `*.stories.tsx` and `*.spec.ts(x)` sit next to the code they cover; the Storybook glob is `app/**/*.stories.*`.
- Story title's first segment is the layer: `UIKit/Button`, `Blocks/GardenCard`, `Pages/Home`.
- uikit stories are pure. Block and page stories provide the mock API (`MockApiService`) and a virtual navigation (through DI context, decorators or store setup), so the block runs against `services/*/*.mock.ts` data.
- Tests concentrate in `services` (adapters, parsers, pure rules) and uikit utils; blocks and pages are covered by stories.

## Adding a feature

1. `services/<domain>/` — types (`Raw*` and domain) and their schemas, service methods, adapters, mock routes + seed; export from `index.ts`.
2. `stores/<domain>.ts` — state, queries, mutations, redirects.
3. `uikit/` — new presentational pieces, if the existing kit lacks them.
4. `blocks/<Name>/` — the feature UI over the store; translations into `services/intl/translations/*.json`.
5. `stores/router.ts` — route; `pages/<Name>/` — page; register it in `index.tsx`.
6. Stories for the block and page; specs for the adapter.

## When it grows

- Keep layers flat. Cross-cutting code goes to `<layer>/shared/<domain>.ts`, not to nested feature folders.
- Sub-components and variants stay inside their block (`Block/Part.tsx`, `Block/types/`) while they are pieces of its job; one becomes a block of its own when it is a job of its own, a feature a screen shows by itself, not when a second consumer appears.
- A domain service that outgrows one file splits into files beside it in its folder, named by what they hold (`types.ts`, `schemas.ts`, `adapters.ts`, `validators.ts`, `garden.mock.ts`), not into sub-folders.
- When a layer stops fitting on one screen, that is the signal the app has outgrown this structure and layers need slicing by domain — out of scope here.
