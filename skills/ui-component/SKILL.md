---
name: ui-component
description: How to write UI components in any framework, with semantic HTML, CSS Modules, accessibility and composition. Apply when creating, editing or reviewing UI components, their markup, props or styles.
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
    - ui
    - components
    - html
    - css
    - accessibility
---

# UI Component

## HTML

- Use semantic elements: time is `<time datetime="...">`.
- `<button>` for buttons, `<a>` for links. A button that looks like a link (or vice versa) is a matter of styles, never of swapped elements.
- Links that open external resources in a new tab have `rel="noopener noreferrer"`.

## CSS

- BEM, the principles, not the class naming: a block must not affect its surroundings, so it has no size-affecting border. Its margin, insets, stacking (`z-index`), `position: absolute`, `fixed` or `sticky`, its place in a parent's flex or grid (`align-self`, `grid-area`, `order`) and whether it shows at a breakpoint are the consumer's. Its own size, `flex: none` included, and its pseudo-elements, placed inside it, are its own. What is out of the flow by its nature (a skip link, visually hidden words, a modal in the top layer) says so where it does it.
- **CSS before JS.** What CSS can decide, it decides: a layout by width (media and container queries, never `userAgent` or `matchMedia`, which also complicate server rendering); a look from the element's own state (`:checked`, `:open`, `[aria-expanded]`, `:has()`); a variant on its parts (a selector under the root); a mark or a shape; a scroll's shade (scroll-driven animations); a sticky band; overlays on the top layer (`<dialog>` and the Popover API). JS keeps what CSS cannot know: data, an answer, focus and what a press changes. A state copied into JS only to set a class is the sign to look again.
- CSS Modules:
  - The root element's class is `.root`.
  - Class names are simple camelCase, easy to access from JS:

    ```css
    .root { /* block */ }
    .element { /* element */ }
    .element.modificator { /* modifier */ }
    ```

  - No global styles in CSS Modules: they belong in dedicated files. Two exceptions style the root element only while their component is on the page, so they stay in its module:
    - a modal's lock of the page's scroll, `:global(html):has(.root:modal)`;
    - a page shell's or layout's ground on the root, such as the canvas behind a short page or the scrollbar's track, `:global(html):has(.root)`.
- Build simple shapes with HTML+CSS instead of SVG, up to a burger button animating into a cross. A component's own simple mark, such as a ring, a tick or a dot, is drawn from the element's state. Forced colors repaint backgrounds and drop shadows, so there the mark takes a border. A chevron or any other real icon stays an icon from the set.
- A color is a token or comes from one. What follows the text's color (an icon, an underline, a border, a mark) takes `currentColor`. A shade or a transparency is `color-mix()` over a token or `currentColor`, `color-mix(in srgb, currentColor 40%, transparent)`, never a new hex or `rgba()`, so it follows its source in both themes. A state the design names, such as hover or pressed, is a role of its own (the `design-system` skill), not a mix in one component.
- Write computed values as the source expression:

  ```css
  .root {
    width: calc(100% / (320 / 16));
    /* or */
    width: 5%; /* 100% / (320 / 16) */
  }
  ```

- Name CSS Custom Properties `(type)(Name)(Variant)?`, where type is `duration`, `opacity`, `color`, `size`, `shadow`, `font`, `fontWeight`, `easing`, `zIndex` or `transition`. A component's own variable puts its name first, `--menuSizeMargin`. A count or a keyword, with no unit, takes no type, `--comboboxRows`, `--menuPositionArea`:

  ```css
  :root {
    --sizeText: 1rem;
    --sizeTextLg: 2rem;
    --colorBackground: #007bff;
    --colorBackgroundHover: #0069d9;
  }
  ```

- Every length is a token or a `calc` of tokens, with its reason named when it is a `calc`: a step less a border, an outer radius less an inset. A value no scale owns, such as an icon's intrinsic size, is a custom property scoped to the component (`--heroSizeBackPicture: 24px`), never a bare number in a rule.
- A border lies inside the design's numbers: a side with a border pads by its number less the border, `padding: calc(var(--sizeSpace4) - var(--sizeBorder))`, and a variant with no visible border keeps a transparent one, so its content does not shift.
- A nested corner is concentric: `border-radius: calc(var(--sizeRadiusLg) - var(--sizeSpace2))`, the outer radius less the inset between them, never a token whose value happens to match. A base component whose radius a consumer must change reads a custom property with a fallback.
- Hover styles stand in `@media (hover: hover)`, so a tap does not leave a control looking hovered.
- A component that sets its own text takes the type scale's tokens together: size, line height and weight. A form control always does, as a normalize's element rule for `button`, `input` or `select` outranks a type class of no specificity. The shared type classes sit in `:where()`, so a component's own class refines them whichever stylesheet loads last.
- A row too narrow for its contents scrolls sideways at every width, with a shade at each end driven by the scroll (`animation-timeline: scroll(inline)`), rather than wrapping or folding into a More menu. Where scroll-driven animations are missing, as in Safari 18, it scrolls with no shade.
- The global stylesheet sets `-webkit-tap-highlight-color: transparent` on `html`, as each control's own `:active` shows the press, and `word-break: auto-phrase` on headings, so a Japanese word is not split in two.

## UX & A11y

- Inline components (links, labels) set no font size: they inherit it from the parent block.
- Interactive components (inputs, buttons):
  - have styles for `:hover`, `:active`, `:focus` and `:disabled`, where `:focus` styles include the `:hover` styles;
  - have a visible outline on `:focus`;
  - have `cursor: pointer`, and `cursor: default` when `:disabled`.
- The focus ring is one shared mixin that each component applies from its markup (the `css-mixin` skill), with a custom property as its one override point. Never an `outline-color` hardcoded in a component, never a ring tinted by role or state. A control drawn over a photo, where no color clears 3:1, draws the ring inside itself, on its own focus fill.
- Controls in one row stand at one height, the control height token. A compact control sized for a pointer rises to that height under a finger, `@media (pointer: coarse)`, or keeps a 44 hit area around its look from the shared touch-target mixin, never a copy of it. What sits inside a control, an icon or an avatar, centres in its box and never sets the row's height.
- Make SVG icons accessible: a careless icon can break the accessibility of the element it's used in.
- Base custom components on native elements: clickable things on `<button>`; checkboxes and radios customized via `appearance: none` with `::before`/`::after`; selects via `appearance: none` (without pseudo-elements).
- A control component's root is the control itself. A wrapper around an `<input>` or `<select>` is unreachable from outside (class and props go to the control), breaks layout containers whose children should be the controls, and when conditional remounts the control, losing focus and value. What stands beside a control, such as a unit or a status, belongs to the consumer's layout. What lies over it, an icon at its start or a clear button at its end, goes in a group component around the control, with `start` and `end` slots, which keeps the control's room for them. The root of a composite component (a field group, a fieldset) is the group.
- Confirm with the form's `submit` event, so Enter in an input works too, and clear or cancel with `reset` (`<button type="reset">`).
- Manage focus where needed: the key control when a modal opens or a page loads, an invalid input after submit, with its text selected.
- A modal is the native `<dialog>` opened with `showModal()`: the browser makes the rest of the page inert, keeps focus inside, closes it on Escape and gives focus back to its opener. A focus-trap library is for a trap the platform does not give, never for a dialog.
- A button that goes away with the state it belongs to, such as Try again or Clear, sends focus to what stays, in its own click handler: the section's heading (`tabindex="-1"`) or the page's `main`. No state and no effect to restore focus afterwards.
- Give inputs the right `type`, and `autocomplete` and `inputmode` where they help.

## Composing components

These hold in any framework; the framework skills (`react-component`, `nanoviews-component`) show the syntax.

### Roles and variants

- **A polymorphic `as` swaps elements of one role only,** such as a text that renders a `p` or a `span`. Once it also changes the look, the props that make sense or what may be nested inside, it is two components pretending to be one, and one prop set lets invalid combinations through, such as actions inside a row that is itself a button. Share the layout through CSS instead.
- **The shared base of a known set of components is a component they render,** with `as` where their roots differ. Screens never render the base: each consumer pins its `as` and owns the props of its role, as a list row (`li`) and a button row (`button`, `a`) share a `Row`.
- **A variant reaches the parts through the stylesheet,** by a selector under the root's class, `.separated .item`, never through context or a prop that only puts a class on a part. Context carries what a part needs in order to behave, such as a radio group's name, the chosen value, busy or the wiring of ids. Order the rules by specificity, the part's base, then the variant's selector, then the states, and a linter's descending-specificity rule passes with no extra class.
- **A prop that pulls in code is a second component.** A `loading` prop that renders a spinner pins the spinner into every chunk that imports the button; a loading button that composes the button is imported only where something waits (the `tree-shaking` skill). A prop that only adds a class or an attribute stays on the base.
- **One component per case.** Never one component that switches on the route or on a config map to draw different things: each case is a component of its own, composing shared parts.
- **Derive what follows from the component's own props inside it,** such as an icon's stroke from its size, rather than making every consumer set it.

### Parts

- **A component's pieces are parts the consumer composes, not props of its root.** A piece with markup of its own, such as a title row, an action, a player or a list's items, is a part: `<Select><Option/></Select>`, `HeroTop`, `HeroMain`, `HeroActions`. Each part takes its own class, props and words, and stands where the consumer puts it. Signs that a part is missing: a pile of `startLabel`, `stopLabel`, `removeLabel`, an object of another component's words (`playerLabels`), a region prop (`top`, `actions`), a `titleClassName`.
- **A prop stays for what the root owns:** a setting (a variant, a size, a state); its own words (the `label` assistive technology hears, its status); its callbacks; an adornment of one control in a slot whose place the root keeps (`start`, `end`); a picture slot (`media`); and a part the root's markup depends on, such as a dialog's title its `aria-labelledby` points at.
- **A part never reports itself to its root** from an effect, so the root can point an `aria-*` at it, say it is expanded or count it: the server's HTML lacks that wiring, and every mount renders the root twice. Where the root's markup depends on whether a part is there, that part is the root's prop. The exception is a part only the client draws, after an interaction, such as a combobox's popover: the root starts closed.
- **Ids flow from the root.** The root takes an `id`, its parts derive theirs from it through the component's context (`${id}-title`), and the root sets `aria-labelledby` itself, with the part's own `id` left out of its props. Between separate components the wiring stays explicit at the call site.
- **A part marks itself, the parent reads the mark.** When a parent must react to an inner part, the part sets a `data-*` attribute it owns, after the spread and typed `never` in its props, and the parent's stylesheet reads it, `.root:has([data-more])`. Never a prop that hands the part a class.
- **A compound's own code stays in its folder:** its context and the helpers only its parts share live in a lowercase file beside them, left out of its index, and a part in a file of its own carries the component's prefix, `MenuLoadingItem` beside `MenuItem`. The layer's `shared/` is for code several components share.
- **Simplify by parts, never by stripping.** When one screen needs less of a shared component, the rest becomes optional parts each consumer composes. Never take a feature away from the component's other consumers.

### Server rendering

- **The browser's first render draws what the server drew.** A render reads no `window`, `document` or storage, no viewport, no time, no random number, and has no `typeof window`. What only the browser knows comes from an effect or a store's browser-side value after hydration, or is decided in CSS: a breakpoint is a media query, a theme a `color-scheme`.
- **A value both sides read is carried, not read twice:** the clock a relative date reads, a seed, what a request said. The server's copy goes into the page and the browser starts from it, as a state library's hydration does.
- **Markup is wiring.** An `aria-*` pointing at a part, an id, an expanded state are rendered from props and the root's context, never set up after mount (see Parts for the one exception).

### A generic kit

- **No prop that ties a kit component to a domain's meaning:** a list's group title takes no `dateTime`, the consumer puts a `<time>` in its children. A component whose meaning is the domain itself, such as a timeline's month, may take one.
- **No app policy in the kit:** an attribute that every current use happens to need, such as a form's `method`, is set where the component is used, with the reason beside it. Ask whether the kit would still be right in another app.
