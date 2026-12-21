---
name: nanoviews-component
description: Nanoviews-specific rules for writing components — component tiers (UI kit / business blocks / pages), folder structure, props and signal conventions, and Storybook stories. Builds on top of the framework-agnostic ui-component skill. Apply when creating, editing, or reviewing Nanoviews components.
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
    - nanoviews
    - kida
    - components
    - ui
    - storybook
---

# Nanoviews Component

This skill only adds Nanoviews-specific style rules on top of `ui-component`, which holds the framework-agnostic HTML, CSS and UX/a11y rules. The library API is the `nanoviews` skill from the nanoviews repo.

## Component types

- **Simple UI components (UI kit).** No business logic, analytics or hardcoded text: labels etc. come from outside. Compound components expose their parts as children, not props:

  ```js
  // not
  Select({ options: [...] })
  // but
  Select()(
    Option({ value: '1' })('Option 1'),
    Option({ value: '2' })('Option 2')
  )
  ```

  Children arrive as the render's second argument, named parts as `slot$` components picked out with `slots$`.

- **Business-logic blocks.** Compose simple UI components and stores into minimal blocks of business logic; may collect analytics, contain text, etc. A block `inject`s the stores it needs and passes their signals down.
- **Pages.** Compose the two types above; may contain business logic, analytics, text, etc.

## Folder structure

```
[ComponentName]
  index.ts                   — re-export of the component and its types
  [ComponentName].ts         — the component
  [ComponentName].module.css — component styles
  [ComponentName].stories.ts — stories (optional, if Storybook is used)
  [ComponentName].spec.ts    — tests (optional, on request)
  loadable.ts                — lazy-loaded wrapper (optional, when the component pulls in a heavy dependency)
  [ComponentName]Failed.ts   — what stands in the component's place when its code did not load (with `loadable.ts`)
  skeleton.ts                — the component's skeleton, its shape while it or its data loads (optional)
```

There is no JSX, so every file is `.ts`, never `.tsx`.

## Reference component

```ts
// Button.ts
import {
  type Signalish,
  pick
} from 'nanoviews/store'
import {
  type Attributes,
  button,
  component$
} from 'nanoviews'
import styles from './Button.module.css'

export interface ButtonProps extends Attributes<'button'> {
  variant?: Signalish<'primary' | 'secondary'>
}

export const Button = component$(({
  class: className,
  variant = 'primary',
  ...props
}: ButtonProps, children) => (
  button({
    class: [
      styles.root,
      pick(styles, variant),
      className
    ],
    ...props
  })(
    ...children
  )
))
```

```css
/* Button.module.css */
.root { /* ... */ }
.primary { /* ... */ }
.secondary { /* ... */ }
```

```ts
// Button.stories.ts
import type {
  Meta,
  StoryObj
} from '@nanoviews/storybook'
import { Button } from './Button'

const meta: Meta<{
  variant: 'primary' | 'secondary'
  disabled: boolean
}> = {
  title: 'UIKit/Button',
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary']
    },
    disabled: {
      control: 'boolean'
    }
  }
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render(props) {
    return Button(props)('Button text')
  }
}

export const Secondary: Story = {
  args: {
    variant: 'secondary'
  },
  render(props) {
    return Button(props)('Submit')
  }
}
```

Parameterize `Meta` with the plain args shape, not with the props interface, and give a story its own `render` whenever the component takes children.

## Loadable components

A component that pulls in a heavy dependency (a rich-text editor, a chart library, a syntax highlighter) gets a `loadable.ts` next to it, a wrapper that loads it through a dynamic `import()` and swaps it in when it lands, so the dependency stays out of the main bundle:

```ts
// loadable.ts
import { resolved } from 'nanoviews/store'
import {
  component$,
  swap_
} from 'nanoviews'
import type { MDXEditorProps } from './MDXEditor'
import { MDXEditorFailed } from './MDXEditorFailed'
import { MDXEditorSkeleton } from './skeleton'

async function load() {
  try {
    return await import('./MDXEditor')
  } catch {
    return {
      MDXEditor: MDXEditorFailed
    }
  }
}

export const MDXEditor = component$((props: MDXEditorProps, children) => {
  const [$module] = resolved(load)

  return swap_($module, module => (
    module
      ? module.MDXEditor(props)(...children)
      : MDXEditorSkeleton()
  ))
})
```

The wrapper keeps the original component name, props and children and adds no props. It draws the component's own skeleton from the `skeleton.ts` beside it: no `fallback` prop, and never a `null` branch, which leaves a hole that fills in late.

It answers for code that does not load too, on a bad connection or in a tab older than the last release: with the rejection left to `resolved`, the skeleton would stand for good. So every `loadable.ts` catches the import and resolves to `<Name>Failed`, which takes the component's props and says so in its place and at its size. A part that a press opens, such as a dialog, may say so in a toast and close instead.

## Skeletons

A component's shape while it or its data loads is its skeleton, named with the `Skeleton` suffix: `MDXEditorSkeleton`, `FormSkeleton`. `Loading` names a state, as a `Loading` story or a `LoadingButton` does, never a shape. Every skeleton of a folder lives in the `skeleton.ts` beside the component it draws: a compound's parts (`FormSkeleton`, `FormSectionSkeleton`, `FormGroupSkeleton`), a block's sections, a page's own skeleton and the parts only that page draws.

`skeleton.ts` is an opt-in entry point, as `loadable.ts` is: import it by its path, never re-export it from `index.ts`. A skeleton lands in the main chunk, and through `index.ts` it would bring the component it stands in for there too:

```ts
// not
import {
  Form,
  FormSkeleton
} from '~/uikit/Form'

// but
import { Form } from '~/uikit/Form'
import { FormSkeleton } from '~/uikit/Form/skeleton'
```

A component that is a shape and nothing else, such as the frame every route's skeleton stands in, is an ordinary component named `<Name>Skeleton`, in a folder of its own with the usual files.

## Component anatomy

Keep a fixed order of sections in the component function body:

1. **Props:** destructuring of the render's first parameter, `inject` of stores.
2. **Declarations:** `const`/`let`, derived values and signals.
3. **Effects:** `effect$` and custom effect hooks (`useInterval`, `useClickOutside`).
4. **Return:** the view, a single expression.

```ts
import {
  type Signalish,
  $get,
  computed,
  signal
} from 'nanoviews/store'
import {
  button,
  component$,
  div,
  effect$,
  if_
} from 'nanoviews'
import styles from './Discount.module.css'

const PERCENT = 100

export interface DiscountProps {
  value: Signalish<number>
  expired: Signalish<boolean>
}

export const Discount = component$(({
  value,
  expired
}: DiscountProps) => {
  const $percent = computed(() => $get(value) * PERCENT)
  const $show = signal(true)
  const $visible = computed(() => $show() && !$get(expired))

  effect$(() => {
    // ...
  })

  return if_($visible)(
    () => div({ class: styles.root })(
      'Discount: ', $percent, '%',
      button({
        onClick() {
          $show(false)
        }
      })(
        'Close'
      )
    )
  )
})
```

A special state is a flow primitive inside the returned view, never an early `return`.

Write event handlers inline in the element, as above: no `useCallback`, no `*Callback` suffix. A handler that moves out to module scope takes an `on*` name: `onSomeButtonClick`, never `handleClick`.

## View formatting

Lay the view out like JSX markup: once an element's head spans several lines, its children go on their own lines too, and the returned view is wrapped in parentheses so the whole tree is indented as one block.

```js
// not
return button({
  onClick: onSomeButtonClick
})('Go')

// but
return (
  button({
    onClick: onSomeButtonClick
  })(
    'Go'
  )
)
```

A render that is nothing but the view returns it straight from the arrow, `component$(() => (` … `))`, with the same layout inside the parentheses.

An element without children is a single call, left unwrapped:

```js
return button({
  onClick: onSomeButtonClick
})
```

A view that already opens as a tree, with a head that fits on one line and children below it, needs no extra wrapper, though one is allowed where it reads better:

```js
return if_($visible)(
  () => div({ class: styles.root })(
    'Discount: ', $percent, '%',
    button({
      onClick() {
        $show(false)
      }
    })(
      'Close'
    )
  )
)
```

If the project's linter rejects this layout, or its `--fix` collapses it back, tell the user which rule fights the format instead of silently accepting the reformatted code.

## Rules

- Prefix a name with `$` only when it always holds a signal or an accessor: a signal or a `computed` declared in the body, a prop typed `Accessor<T>` or `WritableSignal<T>`. A `Signalish<T>` prop may arrive as a plain value, so it keeps the plain name: `variant`, never `$variant`.
- Type a prop that may arrive as either a value or a signal as `Signalish<T>` and pass it on as it came: attributes, children, class lists and the operators `when`, `is`, `pick` and `text` from `nanoviews/store` take either form. Where an expression needs the value, read it with `$get` inside an accessor or a `computed`, as `Discount` does. `style` holds plain values, so a prop goes into it the same way: `style: () => ({ '--columns': $get(columns) })`.
- Type a prop the component writes to as `WritableSignal<T>` and name it `$name`:

  ```ts
  export interface AutocompleteProps {
    id: string
    label: string
    $value: WritableSignal<string>
    $suggestions: Accessor<City[]>
  }
  ```

- Code that doesn't directly depend on the component goes out of its body, to module scope:

  ```js
  // not
  const SomeButton = component$(() => (
    button({
      onClick() {
        location.href = 'some constant url'
      }
    })(
      'Go'
    )
  ))

  // but
  function onSomeButtonClick() {
    location.href = 'some constant url'
  }

  const SomeButton = component$(() => (
    button({
      onClick: onSomeButtonClick
    })(
      'Go'
    )
  ))
  ```

- Forward the children explicitly:

  ```js
  // not
  const Table = component$(props => table(props))

  // but
  const Table = component$((props, children) => table(props)(...children))
  ```

- A component that takes no children leaves the `children` parameter out of its render, so a children call on it is a type error. Type the props on the parameter: a type argument keeps children allowed:

  ```ts
  // not
  component$<SomeProps>(props => ...)

  // but
  component$((props: SomeProps) => ...)
  ```

- Universal components forward all remaining props to the root element, spreading `...props` after the attributes the component owns, as the reference `Button` does: `type`, `disabled`, `onClick` etc. are not listed one by one. An attribute the component derives from its own prop and must not lose to a passed-in value, such as `aria-disabled` rendered from a `busy` prop, goes after the spread, and the props type declares it `never`.
- Don't pass unneeded props to the root element: destructure the props a hook consumes, which takes them out of the rest:

  ```js
  // not: useSuperBehavior's props end up on the <div>
  const SomeContainer = component$((props, children) => {
    useSuperBehavior(props)

    return div(props)(...children)
  })

  // but
  const SomeContainer = component$(({
    superProp1,
    superProp2,
    superProp3,
    ...props
  }, children) => {
    useSuperBehavior({
      superProp1,
      superProp2,
      superProp3
    })

    return div(props)(...children)
  })
  ```

- A component takes the `class` prop out as `class: className` and puts it last in its own `class` list:

  ```js
  // not
  button({ class: [className, styles.root, pick(styles, variant)] })

  // but
  button({ class: [styles.root, pick(styles, variant), className] })
  ```

- `class` is always the first attribute of an element and the first prop taken out of the props:

  ```js
  // not
  div({
    id: 'card',
    class: styles.root
  })

  // but
  div({
    class: styles.root,
    id: 'card'
  })
  ```

- `class` is a component's only class prop. Instead of `titleClass` or `moreClassName` for an inner element, split that element out into a component of its own with its own `class`:

  ```js
  // not
  Card({
    class: styles.card,
    titleClass: styles.title,
    title: 'Title'
  })(
    'Text'
  )

  // but
  Card({ class: styles.card })(
    CardTitle({ class: styles.title })('Title'),
    'Text'
  )
  ```

  A `*Class` or `*ClassName` prop is for exceptional cases only, where the element cannot be split out. When a parent must react to an inner part, the part marks itself with a `data-*` attribute, as `ui-component` says.

- Import views from `nanoviews` and reactivity from `nanoviews/store`, by name:

  ```ts
  import {
    type Signalish,
    computed,
    signal
  } from 'nanoviews/store'
  import {
    button,
    component$,
    div,
    effect$,
    if_
  } from 'nanoviews'
  ```

- A modal is the native `<dialog>` opened with `showModal()`, as `ui-component` says. A trap the platform does not give is a DOM-level focus trap (e.g. `focus-trap`) driven from an `effect$` and torn down in the effect's cleanup.
