---
name: code-design
description: How to shape and write code in any project and framework. Covers every unit — a UI component, a service, a store, a block, a page — as a small library that holds what is about its own data and offers it through a small API in its own words, where helpers go, which cases code handles (none the project cannot reach, every one a package's exported types let in), looking before writing, the simplest correct solution, one copy of the data, types, names and comments that tell the truth, explicit dependencies, consequences beside their causes, siblings of one shape, standards and libraries used as they intend, data kept apart from code, cost judged by the kind of code, defects fixed where they arise, units changed whole and the shape of an API. Apply when writing, changing or reviewing any module or its API, when deciding where code goes or whether a case needs handling, when adding a helper or a unit, when a solution grows complicated, and when a defect comes from somewhere else.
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

How code is shaped and written in any project and framework: where each piece goes, which cases it handles, how simply and in what shape it is written, and what its cost is judged by. The skills of a layer or a framework apply these rules in their own area.

## Every unit is a small library

A unit is anything with a boundary: a UI component, a service, a store, a block, a page. Treat each one as a small library, nearly self-sufficient: it has a public API, it holds what is about its own data and behaviour, and it knows nothing of who uses it. Where a piece of code goes is decided by whose knowledge it is, never by where it was needed first.

This is information hiding (Parnas) and the information expert (GRASP) at the size of a component or a service. The `ui-component` skill's rule to derive what follows from a component's props inside it, and the `flat-layers-design` skill's rule that code goes by what it is about, are the same rule inside one component and inside one layer.

- **Code goes to the unit whose data it is about.** What follows from a unit's data, its format, its invariants, what a change of it means, belongs to the unit, however few consumers need it today.
- **A consumer reads a unit through its API, never through its insides.** A consumer that walks a component's document, parses a service's wire format or names another component's classes holds the unit's knowledge, and the next consumer would copy it. The unit gets a helper, and the consumer calls it.
- **The unit takes the complexity, so its consumers stay simple.** A unit has more consumers than authors: code inside it is written once, and code about it in its consumers is written again in each (Ousterhout's "pull complexity downwards").
- **A unit imports nothing from its consumers, and its API is complete for them.** Whatever a consumer has to work out about the unit is an export it is missing.
- **What a unit drops is replaced on the same side.** When a prop, a callback or an event goes, its job goes with its need, or comes back as the unit's API in another form. It never comes back as code in a consumer.
- **Adapting a consumer to a unit's change means using the unit's API differently.** Where the adaptation needs knowledge of the unit, the unit grows the API first.
- **A unit speaks its own words.** It names its values by what they are to it, never by what a consumer makes of them, and whoever knows both vocabularies translates: an API layer names an answer `NotFound` or `Unauthorized` and leaves what that means for a page to the domain above it; a toast store keeps a severity, and the view picks its color.
- **Plumbing is a unit of its own.** Subscriptions to a library's low-level hooks, a queue, batching and throttling go into a service with a small API, such as `listen(fn)`, so the store that uses it reads as its domain alone.
- **A change to a shared unit works for every consumer,** with no "except here": a way to keep a server-rendered form inert until it hydrates was turned down because it failed in a dialog.
- **What one package needs from another's insides becomes that package's public function,** even when both are yours: a server renderer that set a private flag on a reactive core's scope, so that nothing created inside it would run, got a function from the core that creates such a scope.

## How much of a library

Every unit is one, some more and some less. The degree says how strict the boundary is, never whether there is one.

- **More: a service and a UI kit component.** Generic, they know none of the app's other units and could move to another app or into a package as they are. Everything about their data is theirs: an editor knows its document, an image service its files.
- **Less: a store, a block and a page.** They serve the app and compose the others: a store the services, a block the stores and the kit, a page the blocks. What is about their own data still stays in them: a reading every block needs about a domain's state, such as whether the person may edit, is its store's, not worked out in each block. And what turns out to be about a domain or another unit goes down to it.

## Signs code stands on the wrong side

- A consumer walks, parses or builds a unit's data format.
- A consumer names a unit's internals: node types, attribute names, private classes, wire fields.
- The next consumer of the unit would write the same code.
- A function in a unit's file names nothing of the unit: it is general, and stands too low.
- A unit lost a prop, a callback or an event, and its job turned up in a consumer.
- Two units depend on each other in a circle, through their imports or through what each reads of the other as it runs, as a root layout's head tags that read the page's title, while the title is worked out from the head tags.

## A helper needs a reason

A standard API is called where it is needed, as it is. A helper of one's own earns its place in one of three ways:

- **Without it every call would repeat the same lines,** as `throw await apiErrorFromResponse(response)` saves each request from building its error by hand.
- **It changes the behaviour:** a default, a check or a retry that the standard call lacks.
- **It is a unit's API over its own data,** placed as A unit's own helper says.

A helper that only renames a standard call, or glues together what a standard API builds, is one more thing to read and fixes nothing: `withNext(path, next)`, which appended `?next=` to a path, gave way to `` `${path}?${new URLSearchParams({ next })}` `` written where the link is built.

## Where the helper goes

The more general a helper, the higher it goes. What it knows sets its level, and its name, its types and its body show what that is:

| A helper that knows | Goes to | For example |
|---------------------|---------|-------------|
| one unit's data, or does a part of its job | the unit: a file of its own in the unit's folder | `getMonthGrid(month)`, the days a date picker shows for a month |
| what the units of a group have in common: a contract, a format, a library they are built on | the group: the shared folder of the UI kit, the services or the stores (the `flat-layers-design` skill) | `parseApiDate(value)`, a date in the format every service gets from the API |
| nothing of the project, only objects, lists, text, numbers and dates | the whole project: its top-level utils, a file per topic | `isObject(value)`, `clamp(value, min, max)`, `chunk(items, size)` |

How many places call it today decides nothing. `isObject(value)` goes to the top at once, even while two services alone call it. The services' shared folder would be better than a copy in each, and still wrong: nothing in the helper is about services, and any unit may need it next.

- **Popular is not general.** `formatPrice(price)`, which every page calls, knows the product's currency and rounding, so it stays with the unit that owns prices.
- **Half general is two helpers.** The general half goes up, named and typed in general words, and the unit keeps the rest and calls it: a date picker's `getMonthGrid(month)` lists the days and cuts them into weeks with the top-level `chunk(days, 7)`, not with a `splitIntoWeeks(days)` of its own.

A general helper left in a unit's file is as good as missing: nobody looks for a `clamp` in a tooltip's file, so the next unit that needs one writes its own.

## A unit's own helper

- **Beside the unit, exported from its entry point:** the unit's API stands in one place, and a consumer imports from it as from a package.
- **Where it costs a consumer nothing else:** a pure helper over a unit's data stays out of the module that loads the unit's heavy runtime, so a consumer pays for the helper alone (the `tree-shaking` skill). A lazily loaded component's helpers stand in a light module that its wrapper re-exports.
- **Typed by the unit's own types:** it takes the unit's values, returns plain ones, and knows no consumer's types.
- **Named by what it does with the unit's data,** never by a consumer's use: `extractContentImages`, not `formRemovedPhotos`.

A rich-text editor and a form that keeps the photos of its text:

- The editor dropped its `onImagesDelete(addresses)` callback, by which the form had kept its list of files in step with the text, in favour of reading what a change took out of the content itself.
- The first fix put that reading into the form: a walk over the editor's document, in a consumer that must not know its format. The right one gave the editor `extractContentImages(value, previous)`, which returns `[shown, removed]`, and the form reads `removed` in its `onChange`.

## Write for the cases that can happen

Whether a case gets code is decided over the whole project, by what in it can reach the case. A unit is a library in where its code goes, not in which cases it handles.

- **What the project cannot reach gets no code.** A case that nothing in the project produces gets no guard, no fallback, no fix and no extra condition, whichever unit it would stand in. In an app that is the whole app: a kit component's prop that no screen passes, a service's input that every caller has already checked. Such code is dead weight, and it tells the next reader that the impossible happens.
- **Only what is needed.** Every line does one necessary job: no convenience layer, no option nobody passes, no abstraction for later.
- **What nothing needs any more goes in the same change.** The change that takes away the last use of a function, a prop, a type, a style or a message takes it away too, never a cleanup later.
- **What a package exports handles every case its types let in.** A published library's consumers are outside its code, and nobody can list them: the next one will pass what the first never did. Its exports work in every case and stand up to reasonable misuse, so its user gets something that works everywhere, and their ergonomics, types and documented behaviour are worth code that the same logic would never earn inside. Its internal methods, which only the package itself calls, follow the rule above, judged over the package's code.
- **Reasonable misuse stops at the documentation and at others' faults.** An export does not guard against a use its documentation forbids, or against another party's defect: a query cache does not defend against a key it reserves for itself turning up in an API's answer, which only a server that stores whatever it is sent would return.
- **Reachable is read, not guessed:** every caller in the project, the types they pass, what the platform guarantees, such as a field its answer always holds, and the environments the product supports, below whose floor nothing is reachable. Where a reader would doubt it, a comment says why the case cannot happen.
- **Reachable counts what the data grows into.** A case that no data holds today but the data will as it grows, a version, a count, a date, is reachable now: a helper that turns version ranges into a regular expression broke on ranges such as 190–210, and was fixed before any browser reached version 200, with a test over every range up to 220.
- **Unreachable is not rare.** An error, a slow network, a second press are rare and reachable: they are handled, simply. Only what cannot happen goes without code.
- **A change that makes a case reachable brings its handling:** a new caller, a new export, a new environment.

A date formatter in an app, whose every caller hands it a date the app has already parsed and checked, takes no invalid date: nothing in the app can make one. The same formatter exported by a date library takes an invalid one too, as some consumer will pass one.

## Look before you write

Before writing new code, find whether something already does the job, by what it does rather than by its name: in the project, in its dependencies, and inside another unit that does it for itself.

- **Reuse, compose, extend, and only then write,** in that order of preference.
- **A piece buried in another unit counts as existing:** extract it and switch the old consumer over, rather than writing it again. A thumbnail may already live as a class inside a photo field, a date's formatting inside one component's file.

## The simplest solution that is correct

A solution that grows complicated is a sign to stop, not a cost to pay. Before building crutches around it, do one of three things:

- **Take simpler semantics,** such as fetching a list again after a save rather than patching the cache by hand once the patch grows logic of its own.
- **Move the fix to where it is simple:** what takes a crutch in one unit is often a line in the unit that causes it.
- **Drop it,** when the optimisation or the feature is worth less than the code it takes.

The constructs stay plain, so the code reads at a glance:

- an `if` statement, not a conditional spread or a ternary inside an object literal;
- a `try`/`catch` statement, not a `.catch()` chain;
- a choice by a code through a `match` or a lookup, not nested ternaries.

A save wrote its new item into each cached list by hand, and the writing grew a helper and edge cases of its own. Fetching the lists again after the save took both away.

## One copy of the data

- **What is kept in one place is not kept in a second** and synchronised by hand: the copy drifts, and keeping it in step takes code of its own.
- **What follows from other data is derived** as a computed value, never written as a second state beside the first.
- **An operation's result is read from the operation:** its answer, its error and whether it is running.

A form kept a "saved" flag of its own beside the mutation that saved it; it reads the mutation's data and error now. A devtools registry kept the records of stopped signals in a second map, for one line of its log; it keeps each record in its one map now and clears what a stopped record holds.

## Types tell the truth

- **What the types let in works, and what cannot work they keep out,** as far as a type can say it: a union of the values handled, an optional field only where it can be missing.
- **A missing value is `undefined`,** never an empty string, an empty object or a zero standing in for it, so a reader and the type checker both see that it can be missing: a router gives a missing optional parameter as `undefined`, not `''`.
- **A type the library names is taken by its name,** never rebuilt as `ReturnType<typeof …>`: the location type a router exports, not `ReturnType<typeof useLocation>`.

A query library passed `{}` in place of missing parameters to save a few bytes, and a callback whose type promised the parameter list or nothing destructured it, `([q]) => …`, and threw.

## Names

- **Take the word the neighbours already use,** never one that brings a meaning of its own that may not hold: a server renderer's `renderRows` became `renderStaticItems` and `renderReactiveItems`, as the browser's renderer says items, and the items need not be rows.
- **A function that does something is a verb,** as a service's `getLayoutId()` rather than `layoutId()`. In a declarative API, where a call declares a thing rather than does something, a function is named after what it declares: `signal()`, `field()`, `page()`, `required()`.
- **A value is a noun,** and a module's constant value, such as a limit or a default, is UPPER_CASE.
- **A name changes once it stops being true:** `FormGrid` became `Grid` once it laid out more than forms.

## Explicit over implicit

- **A unit declares its dependencies at its top,** where a reader sees them at once: an `inject()` is a constant at the head of its factory, never a call inside an expression or a branch.
- **The environment comes in as a parameter:** the clock, a config, a logger. A relative date takes the time as an argument, `formatRelative(date, now)`, rather than calling `Date.now()` inside, so its caller decides when time moves and a test fixes it.
- **Behaviour is chosen by an explicit sign, never by a guess,** and the documentation names the sign: a build plugin strips a server-only export from page modules alone, which it tells by their default export, rather than by the export's name in any module.

## A consequence goes with its cause

- **In a view, what a press causes is done in its handler,** in order, rather than by a state set for an effect to notice after the render: a Try again that takes its own button away focuses the section's heading and then refreshes.
- **What an operation needs to finish it awaits inside itself:** a save that must read back the record it created awaits the read, rather than sending it from a success callback.
- **That is the default, not a ban.** What follows from what the view shows, such as a subscription while it is on screen, is an effect, and a state with an effect can be the better fit where several causes lead to one consequence or it needs what the next render draws. A store reacts to its own state through effects by design. React's "You Might Not Need an Effect" draws the same line.

## Siblings keep one shape

Units of one kind are built alike: a library's adapters for each framework, the sizes of one component, a query and its paged twin, the services of one layer.

- **One shape:** the same functions, the same order of arguments and type parameters, the same shape of an error, the same source of data. An asymmetry needs a reason a reader can see.
- **One and many behave alike.** What takes several things takes one the same way, and the two look like one family.
- **A new unit follows the majority of its siblings,** not the nearest one, which may be the outlier. Where the code disagrees with itself, take the majority's form and say so, rather than add a third.
- **A change to the pattern reaches every twin** in the same change.

A router's adapter for one framework got a hook to read the page's title, and the adapters for the other frameworks did not. A wrapper goes into every adapter at once, or into none.

## The established way first

- **A library is used the way it intends.** Before writing a mechanism around a library, find the library's own way in the documentation of the version in use, and take it. Its undocumented internals are never read.
- **Where a standard or a mature library already defines a behaviour, follow it** before designing a rule of your own: SQL for which records an update or a delete touches, ICU for messages, URLPattern for routes, the DOM for events.
- **What a dependency already computes is taken from it,** never computed again in a copy of its logic, which misses its cases.

A form library checks a field when the established ones do, as focus leaves it and on submit, rather than at a moment of its own.

## Data is not code

- **A template is parsed before values go in,** so no value can pose as its syntax: a message formatter that looked for tags after substituting let a value play a tag, and now parses first and substitutes after, as ICU and FormatJS do.
- **No query is built from values:** no CSS selector or regular expression with a value spliced in. A head manager that found its tags by a selector built from attribute values threw on a newline; it compares `getAttribute(name) === value` now.
- **Code is read by a parser, or what is needed of it is declared as data,** never pulled out of its text by a regular expression, as a build plugin once pulled the imports out of an adapter's client template.

## What code costs depends on its kind

Code is judged by whoever pays for it:

- **A frontend library,** shipped to every page that uses it: bytes, then CPU. Nicer but bigger is not better, and between variants of one size the one that allocates and calls less wins.
- **Code on a server or on a hot path:** CPU and memory. Nothing is allocated per call that need not be, such as an object copied for every request, and memory stays bounded, as a cache frees what nobody reads any more.
- **An application:** readability. A site is not a library: a few bytes are never worth code that reads worse.
- **A development tool,** such as a mock or a test helper: ergonomics. Neither its size nor its speed is worth effort.

Whatever the kind:

- **A difference within the noise counts as zero,** and every claim of size or speed comes with its measurement.
- **A collection that grows with use is never loaded whole:** it comes a page at a time, from its first version.

A mock database for stories copies its records on every read, which is fine for a development tool. The same copy in a library's request path, made for every request, is not.

## Fix a defect where it arises

- **In the unit that causes it,** whether that is the unit itself, a package, another team's API, a tool or a layout, with its test there. A workaround in a consumer hides the defect from the unit's other consumers and outlives its fix.
- **What cannot be fixed now is reported** with its evidence, pinned by a test that states what should happen (`it.fails`, the `unit-tests` skill), and bridged in one place: one adapter, with a comment naming the issue, so the bridge goes when the fix comes.
- **A failing check is answered by the code,** never by an override in its config, a weakened assertion, a sleep or a retry.

An app worked around its router's missing way back with a helper of its own. The fix went into the router instead: the helper went, and every app on that router got the way back.

## Change a unit whole

- **An internal unit arrives in its final shape at once,** and its consumers adapt to it in the same change: no intermediate version keeps its old API alive beside the new one, and no plan weaves compatibility into its stages.
- **A package's export puts correctness before compatibility:** the correct behaviour is its default, never an option to opt into, and the breaking change that gets there is proposed rather than avoided.

A rich-text editor reworked on a branch went into the main line whole, and the forms there were adapted to it. A locale matcher picked one language on the server and another in the browser; the correct matching, first offered as an option, became the default.

## One way per job

- **An API offers one way to do one job:** not a setting and a helper for one task, and not a second method for a variant of the first where an optional argument does.
- **Two code paths that do the same work are one path.**

A registry offered `subscribe` and a second method for listeners that must run synchronously. One `subscribe(listener, synced?)` does both.

## The shape of an API

- **Options are one object, and a single option is a plain argument:** a test helper that creates a stored value took `value({ initial })` and takes `value(initial)` now. In a library whose settings a bundle should drop one by one, each setting is a function instead (the `tree-shaking` skill).
- **The fields of one record are one object,** not positional arguments: an event handed to listeners as three arguments, the third optional, became one object.
- **Another kind of value is a function of its own, not a mode:** a form binding has `useTextField` and `useNumberField`, not one hook with a type option. A variant of the same work stays an argument, as One way per job says.
- **What must not be changed is closed by its type,** as a getter returns a frozen array, and nothing is hidden behind a symbol just to keep it out of autocomplete.

## Comments

- **Everything written in code is English:** comments, a script's messages, specs and their titles, whatever language the file already holds.
- **A comment says why, where the code cannot:** a decision a reader would otherwise reverse, who reads a value that looks unused, which issue a temporary bridge waits for.

A schema's field that bridges another team's bug names the issue in its comment, so the bridge goes once the issue is fixed.
