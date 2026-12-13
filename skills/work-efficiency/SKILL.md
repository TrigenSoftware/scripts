---
name: work-efficiency
description: Save tokens and turns without losing evidence. Apply when searching or reading code, running tests, builds, linters or type checks, handling long output or large diffs, and finding references or renaming in TypeScript.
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
    - workflow
    - tokens
    - search
    - shell
---

# Work Efficiency

Goal: a verified result for the fewest tokens and turns. Never save on the code itself: read enough to get the change right, write it in full, test it. A wrong change, a hidden error or a repeated search costs more than it saved.

Before a call: is the answer already in the context? What does the next decision need? The harness's own rules for its tools come first.

## Spend fewer turns

Every turn resends the whole context. In a long session an extra turn costs more than a long output.

- **Ask for everything at once:** parallel calls, or one command over several files. Never read known files one by one. Chain dependent commands with `&&`.
- **Match the effort to the question.** A product's default or limit is one search in its docs, not an investigation.

## Tools

| Tool | For | Install | Without it |
|------|-----|---------|------------|
| `rg` | Text: literals, names, configuration, logs | `apt install ripgrep`, `brew install ripgrep` | `git grep -n`, or `grep -rn` with `--exclude-dir` |
| `ast-grep` | Code by its structure | `npm i -g @ast-grep/cli`, `brew install ast-grep` | `rg` with context lines, then reading the matches |

Check with `command -v rg ast-grep` before the first search that needs them. A shell function counts as installed. Call `ast-grep`, not `sg`: on Linux `sg` is usually another command.

**Tool missing: ask the user to install it.** Once per session, in one message: every missing tool, what it saves in this task, the command for their system. Never install without their word. Declined or nobody to ask: use the fallback.

## Know the shell

Check once which shell runs the commands: a syntax error costs a turn. In zsh:

- Quote patterns meant for a tool, `--include='*.ts'`: an unmatched glob stops the command.
- `$list` is not split into words: use an array.
- `print '---'` is an error: use `echo '---'`.
- Glob qualifiers such as `*(N)` and `*(/)` may be off, as in Claude Code: use `find`.

## Search and read

- **Locate, then read.** `rg -l`, `rg -c` or bounded matches first, then the lines around a match, wider if they are not enough. Read a file whole when it is small or the task covers all of it.
- **Search structure with `ast-grep`:** calls with a certain argument, components with a certain prop, code to rewrite. One pattern replaces several regular expressions and their false matches.

  ```sh
  ast-grep run -p 'useEffect($FN, [])' -l tsx src
  ast-grep run -p '<Button $$$A loading $$$B>$$$C</Button>' -l tsx src
  ```

- **Open a file with the harness's read tool before editing it** if its edit tool requires that: `cat` and `sed` do not count.
- **A cut search proves no absence.** To claim that something is not there, search without `head` and limits.
- **Give `rg` a path in pipes, scripts and loops:** `rg -c "$name" .`. Without one it reads stdin, finds nothing, and in `while read` swallows the rest of the list.
- **`rg` flags:** recursive by default, `-r` is `--replace`, `-m` limits matches per file, not in total.
- **Large diff:** `git diff --stat` first, then the files that matter.

## TypeScript projects

A language server finds symbols without false matches and reports type errors after an edit. In Claude Code use the [`typescript-native-lsp`](https://github.com/rubberduck-studio/typescript-native-lsp) plugin, it works with every version of TypeScript. In another harness, use its own language server support.

**Set up.** No `LSP` tool, or no server for `.ts` files: offer the plugin by the same rule as a missing tool.

```sh
claude plugin marketplace add rubberduck-studio/typescript-native-lsp
claude plugin install typescript-native-lsp@typescript-native-lsp
```

Then `/reload-plugins`. The server depends on the project's TypeScript:

- **7 and newer:** it is a part of TypeScript, only the project's dependencies must be installed.
- **6 and older:** also `npm i -g typescript-language-server`.

The official `typescript-lsp` plugin does not work with TypeScript 7 and must be off: `claude plugin disable typescript-lsp@claude-plugins-official`.

**Use.**

- **Start with `rg`:** one call shows the code of every match. The server takes a position, not a name, and returns positions without the code, so the same lookup costs a few turns more.
- **Go to the server** when `rg` gives many false matches, before a rename or a change of a public API, and for an inferred type.
- Edit with the harness's edit tool: the errors of the edited file come with the next call. After an edit by a script or git they may not: run the type check.
- Errors that come in the middle of a change over several files may be gone by its end: finish the change first, then fix what is left.
- Run the type check at the end in any case: errors in files you did not edit are not reported.

**Monorepo: one search is not enough.** The server searches only the projects it has loaded and does not say so. Before renaming or removing anything public, compare the files it found with `rg -l`. Whole packages missing:

- Fix: TypeScript project references (`composite` and `references` in `tsconfig.json`). Tell the user, do not set it up unasked.
- Workaround until then, lasts for the session: load the projects. Send a `hover` on any position of one file per `tsconfig.json` that uses the symbol, all in one message, then search again.

## Ask for less at the source

- Request only the fields you need: `gh pr view 12 --json title,state`, `git log --format='%h %s'`.
- Simple delimited text: `cut` or `awk`. Quoted fields or line breaks inside them: a CSV parser.
- The same edit in many places: a short script, or `ast-grep run -p … -r …` for code. Check the diff afterwards.

## Keep the exit status

A pipe returns the status of its last command: after `tsc | tail -8` both `&&` and `$?` see `tail`, so a failure reads as a pass.

```sh
# wrong: prints exit=0 whatever tsc found
pnpm exec tsc --noEmit 2>&1 | tail -8; echo "exit=$?"

# right
pnpm exec tsc --noEmit > "$dir/tsc.log" 2>&1; echo "exit=$?"; tail -8 "$dir/tsc.log"
```

`$dir` is the harness's scratch directory or a temporary one.

- **Never pipe a test, build, lint or type check into `tail`, `head` or `grep`.** Output to a file, print the status, read the part you need.
- **Chain on the command, not on the filter:** `pnpm build > "$dir/build.log" 2>&1 && pnpm size-limit`.
- **Filter the saved output again, do not rerun the command.** The harness's saved output counts too. Rerun only when the code or the state it reads has changed.
- **Quiet flags must leave the failures:** no progress, no color, but the exact message, file and line.

## Make repeated work cheap

- **A procedure needed twice becomes a script:** a check, a deploy, a wait. One line per step with its exit status, full logs in files, kept where the next session finds it.
- **Narrow checks first, the full run last.** Lint, type check and tests of the touched files after each change, above all a scripted one. The full suite once they pass.
- **Batch slow cycles.** Several ready changes go through one CI run, release or deploy, if the project allows it and a failure can be traced to its change.

## Waiting, delegation and summaries

- Wait for a completion notice, do not poll. If only polling is possible, check a status, a size or a hash, not the content.
- During a long run prepare the next change, without touching the files it reads.
- Report the start, the result and what needs the user's decision. Any other progress message is a wasted turn.
- Delegate only large, separable work: the subagent's tokens count too. Give it the exact sections or lines, ask for conclusions with file and line references.
- Before the context is summarized, keep the constraints, verified findings, failed attempts, the next step, and paths and URLs to the details. After it, load the skills again.
