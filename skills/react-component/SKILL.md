---
name: react-component
description: React-specific rules for writing components — component tiers (UI kit / business blocks / pages), folder structure, props conventions, and Storybook stories. Builds on top of the framework-agnostic ui-component skill. Apply when creating, editing, or reviewing React components.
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
    - react
    - components
    - ui
    - storybook
---

# React Component

This skill only adds React-specific rules on top of `ui-component`, which holds the framework-agnostic HTML, CSS and UX/a11y rules.

## Component types

- **Simple UI components (UI kit).** No business logic, analytics or hardcoded text: labels etc. come from outside. Compound components expose their parts as subcomponents, not props:

  ```jsx
  // not
  <Select options={[...]} />
  // but
  <Select>
    <Option value="1">Option 1</Option>
    <Option value="2">Option 2</Option>
  </Select>
  ```

- **Business-logic blocks.** Compose simple UI components and stores into minimal blocks of business logic; may collect analytics, contain text, etc.
- **Pages.** Compose the two types above; may contain business logic, analytics, text, etc.

## Folder structure

```
[ComponentName]
  index.ts                    — re-export of the component and its types
  [ComponentName].tsx         — the component
  [ComponentName].module.css  — component styles
  [ComponentName].stories.tsx — stories (optional, if Storybook is used)
  [ComponentName].spec.tsx    — tests (optional, on request)
  hooks.ts                    — component logic extracted into hooks (optional, for complex components with a lot of logic); a `hooks/` folder when there are several
  loadable.tsx                — lazy-loaded wrapper (optional, when the component pulls in a heavy dependency)
  [ComponentName]Failed.tsx   — what stands in the component's place when its code did not load (with `loadable.tsx`)
  skeleton.tsx                — the component's skeleton, its shape while it or its data loads (optional)
```

A hook lives in a `.jsx` or `.tsx` file, in a `hooks.ts`, or in a file of a `hooks/` folder, wherever that stands: `uikit/hooks.ts`, `blocks/shared/hooks.ts`, `blocks/shared/hooks/garden.ts`. The linter's rules of hooks and React Compiler's rules find hooks by these files, so a hook in any other module goes unchecked.

## Reference component

```tsx
// Button.tsx
import { ButtonHTMLAttributes } from 'react'
import clsx from 'clsx'
import styles from './Button.module.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
}

export function Button({
  className,
  variant = 'primary',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(styles.root, styles[variant], className)}
      {...props}
    >
      {children}
    </button>
  )
}
```

```css
/* Button.module.css */
.root { /* ... */ }
.primary { /* ... */ }
.secondary { /* ... */ }
```

```tsx
// Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'UIKit/Button',
  component: Button,
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary']
    },
    disabled: {
      control: 'boolean'
    }
  }
}

export default meta
type Story = StoryObj<typeof Button>

export const Default: Story = {
  args: {
    children: 'Button text'
  }
}

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Submit'
  }
}
```

## Loadable components

A component that pulls in a heavy dependency (a rich-text editor, a chart library, a syntax highlighter) gets a `loadable.tsx` next to it, a wrapper that loads it via `lazy` + `Suspense`, so the dependency stays out of the main bundle:

```tsx
// loadable.tsx
import {
  type ComponentType,
  Suspense,
  lazy
} from 'react'
import type { MDXEditorProps } from './MDXEditor'
import { MDXEditorFailed } from './MDXEditorFailed'
import { MDXEditorSkeleton } from './skeleton'

const LazyMDXEditor = lazy<ComponentType<MDXEditorProps>>(async () => {
  try {
    const { MDXEditor } = await import('./MDXEditor')

    return {
      default: MDXEditor
    }
  } catch {
    return {
      default: MDXEditorFailed
    }
  }
})

export function MDXEditor(props: MDXEditorProps) {
  return (
    <Suspense fallback={<MDXEditorSkeleton />}>
      <LazyMDXEditor {...props} />
    </Suspense>
  )
}
```

The wrapper keeps the original component name and props and adds none. It draws the component's own skeleton from the `skeleton.tsx` beside it: no `fallback` prop, and never `fallback={null}`, which leaves a hole that fills in late.

It answers for code that does not load too, on a bad connection or in a tab older than the last release. A rejected `lazy` throws, and with no error boundary above it the whole page goes blank, with whatever its forms hold. So every `loadable.tsx` catches the import and resolves to `<Name>Failed`, which takes the component's props and says so in its place and at its size. A part that a press opens, such as a dialog, may say so in a toast and close instead.

## Skeletons

A component's shape while it or its data loads is its skeleton, named with the `Skeleton` suffix: `MDXEditorSkeleton`, `FormSkeleton`. `Loading` names a state, as a `Loading` story or a `LoadingButton` does, never a shape. Every skeleton of a folder lives in the `skeleton.tsx` beside the component it draws: a compound's parts (`FormSkeleton`, `FormSectionSkeleton`, `FormGroupSkeleton`), a block's sections, a page's own skeleton and the parts only that page draws.

A skeleton is all in grey and draws no words. A waiting state that keeps something real, such as its way back, a status's words or a label, is the component's own state and stays in the component's file.

`skeleton.tsx` is an opt-in entry point, as `loadable.tsx` is: import it by its path, never re-export it from `index.ts`. A skeleton lands in the main chunk, and through `index.ts` it would bring the component it stands in for there too:

```tsx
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

1. **Declarations:** `const`/`let`, derived values, state, refs, memoized callbacks.
2. **Effects:** `useEffect`/`useLayoutEffect` and custom effect hooks (`useInterval`, `useClickOutside`).
3. **Conditional renders:** early `return`s for special states.
4. **Default render:** the final `return`.

```tsx
export function Discount({ value, expired }: DiscountProps) {
  const percent = value * 100
  const [show, setShow] = useState(true)
  const onCloseCallback = useCallback(() => {
    setShow(false)
  }, [])

  useEffect(() => {
    // ...
  }, [])

  if (!show || expired) {
    return null
  }

  return (
    <div className={styles.root}>
      Discount: {percent}%
      <button onClick={onCloseCallback}>Close</button>
    </div>
  )
}
```

The one exception: a value that reads what an early `return` narrowed, such as a record past `if (!report)`, is declared after that `return`, right before the render that uses it. Everything else, hooks always, stands above the first `return`.

```tsx
export function ReportTitle({ className }: ReportTitleProps) {
  const report = useSignal($report)

  if (!report) {
    return <ReportTitleSkeleton className={className} />
  }

  // Reads the report the return above narrowed
  const heading = getReportHeading(report)

  return <h1 className={className}>{heading}</h1>
}
```

Name event handlers in the `on*` form, never `handle*`: `onCloseCallback`, `onClickCallback` for `useCallback`-wrapped handlers inside the component, `onSomeButtonClick` for handlers extracted to module scope.

## With server rendering

The rules are in `ui-component` (Server rendering). In React ids come from `useId`, never a counter or `Math.random`. A value from outside React is read with `useSyncExternalStore` and its server snapshot. `suppressHydrationWarning` goes only where a head script sets attributes before hydration (the `css-light-dark` skill).

## With React Compiler

In a project that builds with React Compiler the rules above change:

- No `useMemo`, `useCallback` or `memo`. A handler or a derived value is written plainly, `const onCloseCallback = () => setShow(false)`. Handlers keep their `on*Callback` names.
- A type a `useMemo<T>` gave a value stays on its variable: `const items: Item[] = …`.
- What the compiler cannot prove safe it leaves as written. Turn on its diagnostics, `compiler: { reportDiagnostics: true }` in `@vitejs/plugin-react` or a `logger` in the Babel plugin, to see which component stayed uncompiled and why. A component whose handler or value reaches an effect or a context must compile: move out what stops it.
- A value that changes on its own, such as the time read with `Date.now()`, comes from state or a store: the compiler computes a value again only when what it reads changes.

## Rules

- Code that doesn't directly depend on the component goes out of its body, to module scope:

  ```jsx
  // not
  function SomeButton() {
    const onClickCallback = useCallback(() => {
      location.href = 'some constant url'
    }, [])

    return <button onClick={onClickCallback}>Go</button>
  }

  // but
  function onSomeButtonClick() {
    location.href = 'some constant url'
  }

  function SomeButton() {
    return <button onClick={onSomeButtonClick}>Go</button>
  }
  ```

- Pass the `children` prop explicitly:

  ```jsx
  // not
  function Table(props) {
    return <table {...props}/>
  }

  // but
  function Table({ children, ...props }) {
    return <table {...props}>{children}</table>
  }
  ```

- Universal components forward all remaining props to the root element, spreading `...props` after the explicitly set props, as the reference `Button` does: `onClick`, `type`, etc. are not listed one by one. An attribute the component derives from its own prop and must not lose to a passed-in value, such as `aria-disabled` rendered from a `busy` prop, goes after the spread, and the props type declares it `never`. A hyphenated one, `aria-*` or `data-*`, needs that most: `Omit` cannot keep it out, as JSX does not check hyphenated names a props type lacks.
- `ref` is always the first prop and `className` the next, both in JSX and in the props destructuring. `key` comes before both in JSX. A `ref` the component owns, which a passed one must not replace, stands after the spread, first among its other owned attributes:

  ```jsx
  // not
  <div id="card" className={styles.root} ref={rootRef}/>

  // but
  <div ref={rootRef} className={styles.root} id="card"/>
  ```

- `children` is always the last prop in the props destructuring, right before `...props`:

  ```jsx
  // not
  function Card({
    className,
    children,
    title,
    ...props
  }) { /* ... */ }

  // but
  function Card({
    className,
    title,
    children,
    ...props
  }) { /* ... */ }
  ```

- In `clsx` the passed-in `className` goes last:

  ```jsx
  // not
  clsx(className, styles.root, styles[variant])

  // but
  clsx(styles.root, styles[variant], className)
  ```

- `className` is a component's only class prop. Instead of `titleClassName` or `moreClassName` for an inner element, split that element out into a component of its own with its own `className`:

  ```jsx
  // not
  <Card
    className={styles.card}
    titleClassName={styles.title}
    title="Title"
  >
    Text
  </Card>

  // but
  <Card className={styles.card}>
    <CardTitle className={styles.title}>Title</CardTitle>
    Text
  </Card>
  ```

  A `*ClassName` prop is for exceptional cases only, where the element cannot be split out. When a parent must react to an inner part, the part marks itself with a `data-*` attribute, as `ui-component` says.

- Don't pass unneeded props to the root element: destructure the props hooks consume, so they don't leak into the rest spread:

  ```jsx
  // not: useSuperHook's props end up on the <div>
  function SomeContainer(props) {
    const { children, ...otherProps } = props

    useSuperHook(props)

    return <div {...otherProps}>{children}</div>
  }

  // but
  function SomeContainer({
    superHookProp1,
    superHookProp2,
    superHookProp3,
    children,
    ...props
  }) {
    useSuperHook({
      superHookProp1,
      superHookProp2,
      superHookProp3,
    })

    return <div {...props}>{children}</div>
  }
  ```

- Import React top-level API by name:

  ```ts
  import { type ReactNode, memo, useState } from 'react'
  ```
