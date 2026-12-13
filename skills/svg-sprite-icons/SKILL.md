---
name: svg-sprite-icons
description: SVG icons as one symbol sprite rendered by an Icon component. Apply when setting up an icon system, adding icons to a project that uses the sprite, sizing icons or setting their stroke width, or reviewing icon code.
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
    - svg
    - icons
    - sprite
    - ui
    - react
---

# SVG Sprite Icons

Icons are individual SVG files, compiled into one symbol sprite by a script and rendered through an `Icon` component that references sprite symbols with `<use>`. The browser downloads one sprite file instead of icons inlined into the JS bundle.

## Structure

```
app/assets/icons/*.svg   — source icons, one file per icon; the file name becomes the symbol id
app/assets/sprite.svg    — generated sprite, committed to the repo
scripts/svg-sprite.js    — generation script
app/uikit/Icon/          — Icon component (see the react-component skill for folder conventions)
```

## Source icons

- One SVG file per icon; the file base name (`copy.svg` → `copy`) becomes the `<symbol>` id and the `Icon` component's `name` value.
- Monochrome icons use `currentColor` for `stroke`/`fill`, so consumers set the color with CSS `color`.
- Multicolor icons, such as status badges, keep their hardcoded colors.
- Brand art is a picture, not an icon: a logo, a wordmark or an illustration is an SVG file of its own, shown with `<img>` in its own colors and proportions and handed to a kit component as its children, never a symbol of the sprite or a `path` string in code. A theme that needs other inks gets a second picture (the `css-light-dark` skill).
- A directional icon is drawn once per direction, `chevron-up`, `chevron-down`, `chevron-left`, `chevron-right`, never one symbol turned by CSS.
- An icon with an adornment, such as a plus or a badge, keeps its main shape centred on its grid, at 12, 12 on a 24 grid; the adornment stands in a gap cut in the shape's stroke, clear of it by about a stroke's width. Check it in a round icon button at a high pixel ratio.
- A component's own simple mark, such as a ring or a tick drawn from its state, is CSS, not an icon of the set (the `ui-component` skill).
- Keep the original `viewBox` by default; the rendered size is set on the `Icon` element.
- Rescale the source geometry when its grid makes the icon clash with its family, and note the reason next to the icon source. Icons drawn on different grids get different stroke weights at the same rendered size, so judge consistency at the sizes the icons are rendered at, not by `viewBox` values.

## Generation script

`scripts/svg-sprite.js` uses the `svg-sprite` package in `symbol` mode:

```js
import {
  resolve,
  join,
  basename
} from 'node:path'
import {
  readFile,
  writeFile,
  glob
} from 'node:fs/promises'
import SVGSpriter from 'svg-sprite'

const rootDir = resolve(import.meta.dirname, '..')
const spriter = new SVGSpriter({
  mode: {
    symbol: true
  }
})
const iconFiles = glob(join(rootDir, 'app', 'assets', 'icons', '*.svg'))
const tasks = []

for await (const filePath of iconFiles) {
  const fileName = basename(filePath)

  tasks.push(readFile(filePath, 'utf-8').then((content) => {
    spriter.add(fileName, fileName, content)
  }))
}

await Promise.all(tasks)

const { result } = await spriter.compileAsync()

await writeFile(join(rootDir, 'app', 'assets', 'sprite.svg'), result.symbol.sprite.contents)
```

Wire it up in `package.json`, with `svg-sprite` (and `@types/svg-sprite` in TypeScript repos) as dev dependencies:

```json
"build:sprite": "node ./scripts/svg-sprite.js"
```

The `build` script does not regenerate the sprite: run `pnpm build:sprite` whenever source icons change and commit the result.

## Icon component

A simple UI kit component (see the `react-component` skill). The exported `IconName` union gives autocomplete and a compile-time check that the icon exists.

The code below is a reference, not a required shape: add a size scale, a `title` prop for meaningful icons, `ref` forwarding, `href` instead of the deprecated `xlinkHref`, whatever the app needs. The pattern is what matters: one sprite loaded as a URL, `<use>` referencing a symbol id, names checked at compile time. A better variant exports the names as an array and derives the union from it, so anything listing icons (Storybook `options`, a gallery page) stays in sync:

```ts
export const icons = ['copy', 'flower', 'home'] as const

export type IconName = typeof icons[number]
```

```tsx
// Icon.tsx
import type { SVGAttributes } from 'react'
import spriteUrl from '~/assets/sprite.svg?no-inline'

export type IconName = 'copy' | 'flower' | 'home' | 'plus' | 'retry' | 'trash' | 'check'

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  name: IconName
  width?: number
  height?: number
}

export function Icon({
  name,
  width,
  height,
  ...props
}: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      aria-hidden='true'
      {...props}
    >
      <use xlinkHref={`${spriteUrl}#${name}`}/>
    </svg>
  )
}
```

- Import the sprite as a URL. The Vite `?no-inline` query is required: Vite inlines small assets as data URIs, and `<use>` fragment references (`#name`) do not work with those. In other bundlers use the equivalent "emit as file, give me the URL" import.
- `aria-hidden='true'` goes before the `...props` spread: icons are decorative by default, and consumers override it for meaningful icons (with `role='img'` and a label).
- `width`/`height` set the rendered size; the symbol's own `viewBox` handles proportions.

## Adaptive stroke width

An outline icon's line thins as the icon shrinks: a 24-grid icon with `stroke-width="1.6"` draws a 1.33px line at 20px but a 1.07px one at 16px, lighter than the text beside it. Let the size step set the stroke, so that a smaller icon keeps the line of a reference size:

```
stroke at a size = the set's stroke × reference size / size
```

With a 1.6 stroke and 20px as the reference, that is 2 at 16 and 2.67 at 12. At and above the reference, keep the set's own stroke.

The `Icon` component derives the stroke from its `size`, and no consumer writes a stroke width:

```css
/* Icon.module.css */

/* The set draws 1.6 on its 24 grid; a smaller icon draws heavier, to keep a 20px icon's line */

.root {
  stroke-width: 1.6;
}

.sm {
  block-size: var(--sizeIconSm);
  inline-size: var(--sizeIconSm);
  stroke-width: 2; /* 1.6 × 20 / 16 */
}

.md {
  block-size: var(--sizeIconMd);
  inline-size: var(--sizeIconMd);
}

.lg {
  block-size: var(--sizeIconLg);
  inline-size: var(--sizeIconLg);
}
```

- **Leave `stroke-width` out of each source's root `<svg>`, and nothing else.**
  - A symbol's own attribute beats whatever it inherits through `<use>`.
  - Keep `stroke="currentColor"` on the root. Without it, svgo (run by `svg-sprite`) drops a filled shape's `stroke="none"`, and filled dots grow an outline.
- **Size only through `size`.**
  - The component drops its `width` and `height` props, since they bypass the scale and the stroke with it. It always applies `.root` and its `size` class.
  - A parent passes the step, it does not resize its icon in its own CSS.
  - The one exception: a parent whose icons change step with the width, as a sidebar's do on its narrow rail. It renders the icons at one step and resizes them in its own CSS to another, only between steps that draw one stroke, and says so beside the rule.
- **Never thicken an icon for its role.** A badge, an error or a toast draws its icon like any icon of its size.

## Adding a new icon

1. Put the SVG file into `app/assets/icons/`, named after the icon (`arrow-left.svg`). In a monochrome icon replace hardcoded colors with `currentColor`. If the `Icon` sets the stroke width, drop the root's `stroke-width`.
2. Run `pnpm build:sprite` and commit the regenerated `sprite.svg` together with the source icon.
3. Register the name in the `IconName` union or the array it is derived from, and in anything that lists icons by hand, such as the `options` in `Icon.stories.tsx`.

## Gotchas

- The icon names are maintained by hand: keep them in sync with the files in the icons directory.
- An icon renders black instead of the text color: its source has a hardcoded `fill`/`stroke`. Fix the source and regenerate the sprite.
- Icons disappear in production but work in dev: check that the sprite is emitted as a real file (`?no-inline`, `assetsInlineLimit`).
- `svg-sprite` may rewrite internal ids (clip paths, gradients) to avoid collisions: only the symbol ids are public, never reference internal ones from outside.
