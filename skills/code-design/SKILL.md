---
name: code-design
description: How to shape and write code in any project and framework. Apply when writing, changing or reviewing any module or its API, when deciding where code or a helper goes or whether a case needs handling, when a solution grows complicated, and when a defect comes from somewhere else.
license: MIT
compatibility:
  - Claude Code
  - Codex
  - Cursor
  - Gemini CLI
  - GitHub Copilot
  - Windsurf
  - Cline
---

# Code Design

Where each piece of code goes, which cases it handles, how simple it stays, what shape it takes and what its cost is judged by, in any project and framework. The skills of a layer or a framework apply these rules in their own area.

## Every unit is a small library

A unit is anything with a boundary: a UI component, a service, a store, a block, a page. It has a public API, holds what is about its own data and behaviour, and knows nothing of who uses it (information hiding, the information expert). Where a piece of code goes is decided by whose knowledge it is, never by where it was needed first.

- **Code goes to the unit whose data it is about:** the data's format, its invariants, what a change of it means, however few consumers need it today.
- **A consumer reads a unit through its API, never through its insides.** One that walks a component's document, parses a service's wire format or names another component's classes holds the unit's knowledge, and the next consumer would copy it. The unit gets a helper, the consumer calls it.
- **The unit takes the complexity, its consumers stay simple:** code inside it is written once, code about it in consumers is written again in each.
- **A unit imports nothing from its consumers, and its API is complete for them.** Whatever a consumer has to work out about the unit is a missing export.
- **What a unit drops is replaced on the same side.** When a prop, a callback or an event goes, its job goes too, or comes back as the unit's API in another form, never as code in a consumer.
- **A consumer adapts to a unit's change by using its API differently.** Where that needs knowledge of the unit, the unit grows the API first.
- **A unit speaks its own words.** It names its values by what they are to it, and whoever knows both vocabularies translates: an API layer answers `NotFound` or `Unauthorized`, and the domain above decides what that means for a page; a toast store keeps a severity, and the view picks its color.
- **Plumbing is a unit of its own.** Subscriptions to a library's low-level hooks, a queue, batching and throttling go into a service with a small API, such as `listen(fn)`, so the store that uses it reads as its domain alone.
- **A change to a shared unit works for every consumer,** with no "except here".
- **What one package needs from another's insides becomes that package's public function,** even when both are yours.

## How much of a library

The degree says how strict the boundary is, never whether there is one.

- **More: a service and a UI kit component.** They know none of the app's other units and could move to another app as they are. Everything about their data is theirs: an editor knows its document, an image service its files.
- **Less: a store, a block and a page.** They compose the others: a store the services, a block the stores and the kit, a page the blocks. What is about their own data still stays in them: whether the person may edit is worked out in the domain's store, not in each block. What turns out to be about a domain or another unit goes down to it.

## Signs code stands on the wrong side

- A consumer walks, parses or builds a unit's data format.
- A consumer names a unit's internals: node types, attribute names, private classes, wire fields.
- The next consumer of the unit would write the same code.
- A function in a unit's file names nothing of the unit: it is general, and stands too low.
- A unit lost a prop, a callback or an event, and its job turned up in a consumer.
- Two units depend on each other in a circle, through imports or through what each reads of the other as it runs: head tags that read the page's title, while the title is worked out from the head tags.

## A helper needs a reason

Call a standard API where it is needed, as it is. A helper of one's own earns its place in one of three ways:

- **Without it every call would repeat the same lines:** `throw await apiErrorFromResponse(response)`.
- **It changes the behaviour:** a default, a check or a retry that the standard call lacks.
- **It is a unit's API over its own data** (see A unit's own helper).

A helper that only renames a standard call, or glues together what a standard API builds, fixes nothing: not `withNext(path, next)`, but `` `${path}?${new URLSearchParams({ next })}` `` where the link is built.

## Where the helper goes

The more general a helper, the higher it goes. What its name, its types and its body know sets the level:

| A helper that knows | Goes to | For example |
|---------------------|---------|-------------|
| one unit's data, or does a part of its job | the unit: a file of its own in the unit's folder | `getMonthGrid(month)`, the days a date picker shows for a month |
| what the units of a group have in common: a contract, a format, a library they are built on | the group: the shared folder of the UI kit, the services or the stores (the `flat-layers-design` skill) | `parseApiDate(value)`, a date in the format every service gets from the API |
| nothing of the project, only objects, lists, text, numbers and dates | the whole project: its top-level utils, a file per topic | `isObject(value)`, `clamp(value, min, max)`, `chunk(items, size)` |

How many places call it today decides nothing: `isObject(value)` goes to the top at once, even while two services alone call it, as nothing in it is about services. Left in a unit's file it is as good as missing: the next unit that needs it writes its own.

- **Popular is not general.** `formatPrice(price)`, which every page calls, knows the product's currency and rounding, so it stays with the unit that owns prices.
- **Half general is two helpers.** The general half goes up, named and typed in general words, and the unit keeps the rest: a date picker's `getMonthGrid(month)` cuts the days into weeks with the top-level `chunk(days, 7)`, not with a `splitIntoWeeks(days)` of its own.

## A unit's own helper

- **Beside the unit, exported from its entry point:** a consumer imports it as from a package.
- **Where it costs a consumer nothing else:** outside the module that loads the unit's heavy runtime (the `tree-shaking` skill). A lazily loaded component's helpers stand in a light module that its wrapper re-exports.
- **Typed by the unit's own types:** it takes the unit's values, returns plain ones, and knows no consumer's types.
- **Named by what it does with the unit's data,** never by a consumer's use: `extractContentImages`, not `formRemovedPhotos`.

Example: a rich-text editor dropped its `onImagesDelete(addresses)` callback, by which a form kept its list of photos. Wrong: the form walks the editor's document itself. Right: the editor exports `extractContentImages(value, previous)`, which returns `[shown, removed]`, and the form reads `removed` in its `onChange`.

## Write for the cases that can happen

Whether a case gets code is decided over the whole project, by what in it can reach the case. A unit is a library in where its code goes, not in which cases it handles.

- **What the project cannot reach gets no code:** no guard, no fallback, no fix, no extra condition for a kit component's prop that no screen passes, or a service's input that every caller has already checked. Such code tells the next reader that the impossible happens.
- **Only what is needed:** no convenience layer, no option nobody passes, no abstraction for later.
- **What nothing needs any more goes in the same change:** the function, prop, type, style or message that lost its last use, never in a cleanup later.
- **What a package exports handles every case its types let in.** Nobody can list a published library's consumers, so its exports work in every case and stand up to reasonable misuse, and their ergonomics, types and documented behaviour are worth extra code. Its internal methods follow the rule above, judged over the package's code.
- **Reasonable misuse stops at the documentation and at others' faults.** An export does not guard against a use its documentation forbids, or against another party's defect.
- **Reachable is read, not guessed:** every caller in the project, the types they pass, what the platform guarantees, the environments the product supports. Where a reader would doubt it, a comment says why the case cannot happen.
- **What comes from outside is always reachable:** a person's input, a request a server receives, a file, another company's service. It is checked once, where it enters.
- **Reachable counts what the data grows into:** a version, a count or a date that no data holds today but will is reachable now.
- **Unreachable is not rare.** An error, a slow network, a second press are rare and reachable: handle them, simply.
- **A change that makes a case reachable brings its handling:** a new caller, a new export, a new environment.

Example: a date formatter in an app, whose every caller has already parsed and checked the date, handles no invalid date. The same formatter exported by a date library does.

## Look before you write

Before writing new code, look for what already does the job, by what it does rather than by its name: in the project, in its dependencies, inside another unit.

- **Reuse, compose, extend, and only then write,** in that order.
- **A piece buried in another unit counts as existing:** extract it and switch the old consumer over. A thumbnail may already live as a class inside a photo field, a date's formatting inside one component's file.
- **No new dependency** for what the platform or a few lines of code do.

## The simplest solution that is correct

A solution that grows complicated is a sign to stop. Before building crutches around it, do one of three things:

- **Take simpler semantics:** fetch a list again after a save once patching the cache by hand grows logic of its own.
- **Move the fix to where it is simple:** a crutch in one unit is often a line in the unit that causes it.
- **Drop it,** when the optimisation or the feature is worth less than the code it takes.

Never simplified away: security, accessibility, the check of what comes from outside, the handling of an error that would lose data.

Plain constructs read at a glance:

- an `if` statement, not a conditional spread or a ternary inside an object literal;
- a `try`/`catch` statement, not a `.catch()` chain;
- a choice by a code through a `match` or a lookup, not nested ternaries.

## One copy of the data

- **What is kept in one place is not kept in a second** and synchronised by hand: the copy drifts.
- **What follows from other data is derived** as a computed value, never written as a second state.
- **An operation's result is read from the operation:** its answer, its error and whether it is running. A form reads its mutation's data and error, it keeps no "saved" flag of its own.

## Types tell the truth

- **What the types let in works, and what cannot work they keep out,** as far as a type can say it: a union of the values handled, an optional field only where it can be missing.
- **A missing value is `undefined`,** never an empty string, an empty object or a zero standing in for it.
- **A type the library names is taken by its name:** the location type a router exports, not `ReturnType<typeof useLocation>`.

## Names

- **Take the word the neighbours already use,** never one that brings a meaning that may not hold: `renderStaticItems`, as the other renderer says items, not `renderRows`, as the items need not be rows.
- **A function that does something is a verb:** `getLayoutId()`, not `layoutId()`. In a declarative API a function is named after what it declares: `signal()`, `field()`, `page()`, `required()`.
- **A value is a noun,** and a module's constant value, such as a limit or a default, is UPPER_CASE.
- **A name changes once it stops being true:** `FormGrid` became `Grid` once it laid out more than forms.

## Explicit over implicit

- **A unit declares its dependencies at its top:** an `inject()` is a constant at the head of its factory, never a call inside an expression or a branch.
- **The environment comes in as a parameter:** the clock, a config, a logger. `formatRelative(date, now)` does not call `Date.now()` inside, so its caller decides when time moves and a test fixes it.
- **Behaviour is chosen by an explicit, documented sign, never by a guess:** a build plugin tells a page module by its default export, not by the name of any export it finds.

## A consequence goes with its cause

- **In a view, what a press causes is done in its handler,** in order, not by a state set for an effect to notice after the render: a Try again that takes its own button away focuses the section's heading and then refreshes.
- **What an operation needs to finish it awaits inside itself:** a save that must read back the record it created awaits the read, rather than sending it from a success callback.
- **That is the default, not a ban.** What follows from what the view shows, such as a subscription while it is on screen, is an effect. A state with an effect also fits where several causes lead to one consequence, or where it needs what the next render draws. A store reacts to its own state through effects by design.

## Siblings keep one shape

Units of one kind are built alike: a library's adapters for each framework, the sizes of one component, a query and its paged twin, the services of one layer.

- **One shape:** the same functions, the same order of arguments and type parameters, the same shape of an error, the same source of data. An asymmetry needs a reason a reader can see.
- **One and many behave alike.** What takes several things takes one the same way.
- **A new unit follows the majority of its siblings,** not the nearest one, which may be the outlier. Where the code disagrees with itself, take the majority's form and say so, rather than add a third.
- **A change to the pattern reaches every twin** in the same change, or none.

## The established way first

- **A library is used the way it intends.** Before writing a mechanism around it, find its own way in the documentation of the version in use. Its undocumented internals are never read.
- **Where a standard or a mature library already defines a behaviour, follow it:** SQL for which records an update or a delete touches, ICU for messages, URLPattern for routes, the DOM for events, the established form libraries for when a field is checked.
- **What a dependency already computes is taken from it,** never computed again in a copy of its logic, which misses its cases.

## Data is not code

- **A template is parsed before values go in,** so no value can pose as its syntax.
- **No query is built from values:** no CSS selector or regular expression with a value spliced in. Compare `getAttribute(name) === value` instead.
- **Code is read by a parser, or what is needed of it is declared as data,** never pulled out of its text by a regular expression.

## What code costs depends on its kind

Code is judged by whoever pays for it:

- **A frontend library,** shipped to every page that uses it: bytes, then CPU. Nicer but bigger is not better, and between variants of one size the one that allocates and calls less wins.
- **Code on a server or on a hot path:** CPU and memory. Nothing is allocated per call that need not be, such as an object copied for every request, and memory stays bounded.
- **An application:** readability. A few bytes are never worth code that reads worse.
- **A development tool,** such as a mock or a test helper: ergonomics. Neither its size nor its speed is worth effort.

Whatever the kind:

- **A difference within the noise counts as zero,** and every claim of size or speed comes with its measurement.
- **A collection that grows with use is never loaded whole:** it comes a page at a time, from its first version.

## Fix a defect where it arises

- **In the unit that causes it,** whether that is the unit itself, a package, another team's API, a tool or a layout, with its test there. A workaround in a consumer hides the defect from the others and outlives its fix.
- **What cannot be fixed now is reported** with its evidence, pinned by a test that states what should happen (`it.fails`, the `unit-tests` skill), and bridged in one place: one adapter, with a comment naming the issue, so the bridge goes when the fix comes.
- **A failing check is answered by the code,** never by an override in its config, a weakened assertion, a sleep or a retry.

## Change a unit whole

- **Before the first edit, list every place the change must reach:** callers, tests, fixtures, configuration, exports.
- **An internal unit arrives in its final shape at once,** and its consumers adapt in the same change: no old API kept alive beside the new one, no compatibility woven into the stages of a plan.
- **Code that is moved or merged keeps its checks and its error handling,** except for a case that can no longer happen.
- **A package's export puts correctness before compatibility:** the correct behaviour is its default, never an option to opt into, and the breaking change that gets there is proposed rather than avoided.

## One way per job

- **An API offers one way to do one job:** not a setting and a helper for one task, and not a second method for a variant of the first where an optional argument does, as `subscribe(listener, synced?)`.
- **Two code paths that do the same work are one path.**

## The shape of an API

- **Options are one object, and a single option is a plain argument:** `value(initial)`, not `value({ initial })`. In a library whose settings a bundle should drop one by one, each setting is a function instead (the `tree-shaking` skill).
- **The fields of one record are one object,** not positional arguments.
- **Another kind of value is a function of its own, not a mode:** `useTextField` and `useNumberField`, not one hook with a type option. A variant of the same work stays an argument (One way per job).
- **What must not be changed is closed by its type,** as a getter returns a frozen array, and nothing is hidden behind a symbol just to keep it out of autocomplete.

## Comments

- **Everything written in code is English:** comments, a script's messages, specs and their titles, whatever language the file already holds.
- **A comment says why, where the code cannot:** a decision a reader would otherwise reverse, who reads a value that looks unused, which issue a temporary bridge waits for.
