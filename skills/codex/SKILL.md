---
name: codex
description: Drive the OpenAI Codex CLI (codex exec, codex resume). Apply when the user asks to run Codex, or to have it analyse, refactor or edit code.
license: MIT
compatibility:
  - Claude Code
metadata:
  author: dangreen
  tags:
    - codex
    - cli
    - ai-agents
---

# Codex

## Model, Reasoning Effort And Speed

For a new session, ask the user (via `AskUserQuestion`) for the model, the reasoning effort and the speed, in a single prompt with three questions. With no preference, use `gpt-6-astra` at `high` and the standard speed.

Availability differs between CLI versions and accounts. `codex debug models` prints what the installed CLI offers as JSON, per model: `supported_reasoning_levels`, `default_reasoning_level`, `service_tiers`, `visibility` (`list` = shown in the picker, `hide`), `supported_in_api` and `upgrade` (deprecation notice naming the replacement). The list below is from codex-cli 0.153.4.

Models, in picker order:

- `gpt-6-astra`: GPT-6, released 2026-09-03, most capable model for complex, demanding work; text and image input (default)
- `gpt-5.6-sol`: reliable agentic workhorse for everyday tasks
- `gpt-5.6-terra`: balanced agentic coding model for everyday work
- `gpt-5.6-luna`: fast and affordable agentic coding model
- `gpt-5.5`: previous-generation model for coding and general work
- `gpt-5.4-mini`: small, fast, cost-efficient model for simpler tasks; deprecated soon, replaced by `gpt-5.6-luna`
- `gpt-5.3-codex-spark`: ultra-fast coding model (~1.5k tokens/s) with a 128k context instead of 272k; `supported_in_api: false`, so ChatGPT sign-in only
- hidden from the picker but callable: `gpt-reserve` (fast and affordable fallback, up to `max`) and `codex-auto-review` (internal auto-approval review model)

`gpt-5.4` and `gpt-5.3-codex` are gone from the catalog.

Reasoning effort is `low`, `medium`, `high`, `xhigh`, `max` or `ultra`:

- Always pass `model_reasoning_effort` explicitly: the CLI's own default differs per model (`low` for `sol`, `high` for `codex-spark`, `medium` for the rest).
- `max` needs GPT-6 or a GPT-5.6 model; `ultra` is only on `astra`, `sol` and `terra` (`luna` caps at `max`); `gpt-5.5`, `gpt-5.4-mini` and `codex-spark` cap at `xhigh`.
- `ultra` is maximum reasoning with automatic task delegation, the slowest and most expensive: reserve it for the hardest jobs.
- If the chosen effort exceeds the model's maximum, use that model's highest and tell the user.

Speed is the service tier, set with `service_tier`:

- Standard speed is the default and needs no flag.
- `priority` is the Fast tier: 1.5x speed at increased usage, on `gpt-6-astra`, `gpt-5.6-sol`, `gpt-5.6-terra`, `gpt-5.6-luna` and `gpt-5.5`. For a model without one, skip the speed question and tell the user.
- `~/.codex/config.toml` may already set `service_tier` for every run. To force standard speed for one run, pass `--config service_tier="standard"`.

## Assembling The Command

Default to `--sandbox read-only` unless edits or network access are necessary. Always use `--skip-git-repo-check`.

Available options:

- `-m, --model <MODEL>`
- `--config model_reasoning_effort="<low|medium|high|xhigh|max|ultra>"`
- `--config service_tier="priority"` for the Fast tier; omit it for standard speed
- `--sandbox <read-only|workspace-write|danger-full-access>`
- `--full-auto`
- `-C, --cd <DIR>`
- `--skip-git-repo-check`
- `"your prompt here"` as the final positional argument

Quick reference:

| Use case | Sandbox mode | Key flags |
|----------|--------------|-----------|
| Read-only review or analysis | `read-only` | `--sandbox read-only 2>/dev/null` |
| Apply local edits | `workspace-write` | `--sandbox workspace-write --full-auto 2>/dev/null` |
| Permit network or broad access | `danger-full-access` | `--sandbox danger-full-access --full-auto 2>/dev/null` |
| Resume recent session | Match the original | `echo "prompt" \| codex exec --skip-git-repo-check resume --last 2>/dev/null` (flags go before `resume`) |
| Run from another directory | Match task needs | `-C <DIR>` plus other flags `2>/dev/null` |

Run the command and summarize the outcome for the user.

## Stdout, Stderr And Stdin

Append `2>/dev/null` to all `codex exec` commands to suppress thinking tokens (stderr). Show stderr only when the user asks for it or for debugging.

`codex exec` always reads stdin and adds it to the prompt, even when the prompt is a positional argument, and blocks forever if stdin is not closed: zero bytes of stdout, zero CPU. When invoking from a harness (background tasks, hooks, scripts), append `</dev/null`:

```bash
codex exec --skip-git-repo-check --sandbox read-only "prompt" </dev/null 2>/dev/null
```

## Resuming A Session

Pipe the new prompt via stdin:

```bash
echo "your prompt here" | codex exec --skip-git-repo-check resume --last 2>/dev/null
```

- A resumed session keeps the conversation history, but not the settings. To continue with them, repeat the same `-m`, `model_reasoning_effort`, and `service_tier` flags.
- All flags go between `exec` and `resume`.
- `--last` resolves the most recent session for the current working directory. From another directory it can silently start a fresh session.
- After Codex completes, inform the user: "You can resume this Codex session at any time by saying 'codex resume' or asking me to continue with additional analysis or changes."

## Execution Timeouts

Codex writes the result only at completion. If the process is killed before finishing, the output file is silently empty (no error).

Prefer running synchronously. In background, set the timeout by reasoning effort:

| Reasoning effort | Timeout |
|------------------|---------|
| `low` | 150s |
| `medium` | 300s |
| `high` | 600s |
| `xhigh` | 1200s |
| `max` | 1800s |
| `ultra` | 1800s |

## Following Up

- After every `codex` command, immediately use `AskUserQuestion` to confirm next steps, collect clarifications, or decide whether to resume with `codex exec resume --last`.
- Restate the chosen model, reasoning effort, speed, and sandbox mode when proposing follow-up actions.

## Critical Evaluation Of Codex Output

Treat Codex as a colleague, not an authority: it can be wrong, especially about model names and capabilities, recent library versions, API changes and best practices newer than its training data.

When you disagree:

1. Check with WebSearch or documentation, unless you are confident already.
2. Tell the user, with the evidence.
3. Optionally resume the Codex session to discuss it, as a discussion, since either AI could be wrong. Disclose your own actual model name, so Codex knows the follow-up comes from the AI agent coordinating the session rather than from the human user:

    ```bash
    echo "Follow-up from <your own model name>, the AI agent coordinating this session. I disagree with [X] because [evidence]. What's your take on this?" | codex exec --skip-git-repo-check resume --last 2>/dev/null
    ```

4. Let the user decide if there's genuine ambiguity.

## Error Handling

- Stop and report failures whenever `codex --version` or a `codex exec` command exits non-zero; request direction before retrying.
- Before you use high-impact flags (`--full-auto`, `--sandbox danger-full-access`, `--skip-git-repo-check`), ask the user for permission using `AskUserQuestion` unless it was already given.
- When output includes warnings or partial results, summarize them and ask how to adjust using `AskUserQuestion`.
