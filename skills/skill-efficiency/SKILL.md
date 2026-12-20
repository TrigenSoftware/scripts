---
name: skill-efficiency
description: How to write a skill that costs few tokens and loses no rule. Apply when creating, editing, reviewing or shortening a SKILL.md or its description, and when a skill is called long, wordy or full of water.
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
    - skills
    - tokens
    - writing
---

# Skill Efficiency

A skill is read by an agent and by experienced developers. Give them rules, not persuasion. The description is paid for in every session, the body each time the skill opens.

## Description

It only says when to open the skill:

- One sentence for the subject, then `Apply when …` with the triggers, 200 to 300 characters in all.
- No list of contents ("Covers …"): that is the body.
- Keep every trigger, with the user's own words that hide one: `even if the request only says "make sure it works"`. Without them the skill stays closed.
- In a plain YAML value no `: ` and no ` #`: they break the frontmatter.

## What to write

- **The rule first, as an order.** The reason follows only when without it the agent would reverse the rule or misjudge an edge case.
- **What the agent does not know:** the project's decisions, exact values, traps found the hard way. Not what any model knows, such as what semantic HTML is for.
- **One subject.** Another skill's rule is a pointer to it by name, not a copy. A style skill does not teach the library's API.
- **One place per rule.** A rule said in the intro, in its section and under the example is one rule and two copies.
- **One example, where the rule can be misread.** `not X, but Y` in a line beats a story. Code that shows the shape is not retold in prose.
- **Form by content:** a list for rules, a table for "case, answer", numbers only for steps in order.
- Short sentences, plain words. A period, a colon or a comma instead of a long dash.

## What to cut

| Water | Before | After |
|-------|--------|-------|
| An opening that sells the subject | A form spends most of its life at rest, and the moments that decide whether it feels solid are the others: while it sends, when it fails | How a form behaves while it sends, when it fails |
| Talk about the text itself | Use this skill when…, This section covers…, Key points: | nothing |
| The story of how a rule was found | An app worked around its router's missing way back. The fix went into the router instead… | nothing, the rule above says it |
| The same rule in other words | Only what is needed. Every line does one necessary job: no option nobody passes | Only what is needed: no option nobody passes |
| An obvious reason | Write computed values as the source expression, so it's clear where the number comes from | Write computed values as the source expression |
| A pointer to what stands above | as the reference `Button` above does | nothing |
| A table with one pattern in every row | nine rows of `eslint-config/x`, `oxlint-config/x` | the pattern and the list of names |
| Courtesy and hedges | you may want to consider asking the user | ask the user |
| A step that says nothing | 5. Continue with the next file | nothing |

## What to keep

- Every rule and exception, with the words that limit it: only, never, unless, at least.
- Commands, flags, paths, versions, numbers and error texts, letter for letter.
- The trap that fails silently, and the reason that stops a reader from undoing a decision.
- The sentence that says which of two rules wins, or where one of them stops.
- What to do by default, when the user does not answer or a tool is missing.
- Code blocks. Drop one only when another shows the same thing.

## Shortening a skill

1.  Count the words of each section: the water is rarely spread evenly.
2.  Rewrite from the text, section by section, never from memory. Copy code and tables, do not retype them.
3.  Read every change, not only the long cuts. What gets lost is short: a condition (`where …`, `unless …`), one item of a list, the sentence that keeps two rules apart. Bring it back:

    ```sh
    git diff HEAD --word-diff=plain -U0 "$file" | rg -o '\[-.*?-\]'
    ```

4.  Compare the terms. Each one lost must be lost on purpose:

    ```sh
    comm -23 <(git show "HEAD:$file" | rg -o '`[^`]+`' | sort -u) <(rg -o '`[^`]+`' "$file" | sort -u)
    ```

5.  Check that the frontmatter parses, and that links to headings still lead somewhere, from other skills too.
6.  Stop when the next cut would take a rule. A wordy skill loses about a quarter, a dense one 5 to 15%. A target percentage makes you cut rules.
