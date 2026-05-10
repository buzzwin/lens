# How LENS works

This is the "why" companion to [`lens-framework.md`](lens-framework.md). If you've already adopted LENS and it's working, you don't need to read this. If you're skeptical, this is the argument.

## The core problem

A coding agent is a function from `(prompt, context) → diff`. The diff is large, the prompt is small, and the context window is limited. Most of the agent's quality comes from how much of the *implicit* search space you've collapsed before it starts generating tokens.

A vague prompt like "build a dashboard" doesn't underspecify one decision — it underspecifies hundreds:

- Which routing structure?
- Server-rendered or client-rendered?
- Which chart library?
- What does "modern" mean in colors?
- What data shape?
- Mobile responsive or desktop only?
- Loading and empty states?
- Where does this file go?

The agent picks defaults for all of them. Some defaults are reasonable. Some aren't. You discover which is which by reading 400 lines of generated code, which is exactly the work you were trying to avoid.

## What LENS actually does

LENS is a forcing function. Each letter narrows the search space along a different axis:

| Letter | Collapses |
|---|---|
| **L** | Visual structure → component tree |
| **E** | Scope of change → which files / which concerns |
| **N** | Implementation choices → stack idioms, libraries, conventions |
| **S** | "What does done look like?" → success criteria for the diff |

When all four are pinned down, what's left for the agent to invent is small enough that its defaults are usually fine — and when they aren't, the diff is small enough to fix in a follow-up.

## Why "edit in layers" matters more than people think

The temptation is to write one big prompt and let the agent do everything. This fails for a non-obvious reason: **layering reduces the dimensionality of each diff.**

If a single prompt produces a diff that simultaneously changes structure, state, styling, and accessibility, you cannot review it. You can only accept or reject it. So you accept it, and the bugs ship.

If you do four passes — structure, then state, then style, then polish — each diff is small, scoped, and reviewable. You catch the wrong color in the styling pass instead of buried inside the structure pass.

The cost is one extra round of prompting. The benefit is you can actually trust the result.

## Why "constraints" is the highest-leverage letter

In our experience, ~70% of bad agent output comes from missing constraints, not missing goals or missing layout.

The agent doesn't know:

- Which version of the framework you're on.
- Which UI kit is already installed.
- Which patterns your codebase prefers.
- Which files are off-limits.

Without this, it falls back to "what would a generic project do?" The generic project is not your project.

A `CLAUDE.md` (or equivalent persistent context file) covers most of the constraints once. The per-prompt `N` section covers the rest: file paths, this-PR-only rules, things you specifically don't want touched today.

## Why "state the goal" looks redundant but isn't

You might think: "I described the layout and the constraints — isn't the goal obvious?"

It usually isn't. The goal is what the *user* gets, and that affects choices the layout doesn't capture:

- Placeholder text in empty states.
- Whether a button says "Save" or "Apply changes".
- What happens when there's no data.
- Tab order and focus behavior.
- The default sort order of a list.

Without the goal, the agent makes these choices from the layout alone. With the goal, it makes them in service of the user.

## Diminishing returns

LENS gets you to "first prompt produces shippable code" maybe 60% of the time, depending on the task. The remaining 40% need a follow-up — usually because a constraint surfaced only after seeing the first attempt.

That's fine. The point isn't perfection on the first prompt. The point is that the iterations are small, focused, and don't require re-explaining the project from scratch each time.

## When LENS doesn't help

- **Pure logic / algorithm tasks.** No layout, no UI. Use a different prompt structure.
- **Massive refactors across many files.** LENS is for surfaces. For repo-wide refactors, you want a planning step first.
- **Novel research / spike work.** If you don't yet know the constraints, don't pretend you do — the agent will optimize for fake constraints.

For everything else that involves UI, LENS pays for itself within two prompts.
