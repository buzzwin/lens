# lens-prompt-kit

A practical prompting framework for building UI with Claude Code and similar coding agents.

**LENS** is a four-step structure that turns vague UI requests into prompts a coding agent can actually execute.

```
L — Layout first
E — Edit in layers
N — Nail the constraints
S — State the goal
```

Most "AI builds my UI" failures come from one prompt that mixes goals, structure, styling, edge cases, and stack details into a single paragraph. LENS forces you to separate those concerns. The model produces tighter code, fewer hallucinated APIs, and changes you can actually review.

## Why step-by-step prompting works

Coding agents are good at executing a clearly scoped step and bad at guessing intent across multiple unrelated decisions. When you cram layout, behavior, styling, and constraints into one prompt:

- The model picks defaults you never asked for.
- "Iterate on this" becomes a rewrite of the whole file.
- Stack-specific idioms get lost.
- Reviewing the diff is painful because everything moved.

LENS works because each letter narrows the search space before the next one widens it. You agree on the skeleton before arguing about colors. You lock the constraints before asking for the feature. The result is shorter prompts, smaller diffs, and code that lands closer to what you wanted on the first try.

## The acronym

| Letter | Step | What you specify |
|---|---|---|
| **L** | Layout first | Regions, hierarchy, what dominates the screen |
| **E** | Edit in layers | One concern per pass: structure → state → style → polish |
| **N** | Nail the constraints | Stack, versions, libraries, file paths, what *not* to touch |
| **S** | State the goal | The user outcome, not the implementation |

Full breakdown in [`docs/lens-framework.md`](docs/lens-framework.md).

## Bad prompt vs LENS prompt

**Bad prompt**

> Build me a dashboard page with charts and a sidebar that looks modern and clean. Use shadcn.

This produces a guess. The agent invents routes, picks a chart library, sprinkles gradients, and writes 400 lines you now have to review.

**LENS prompt**

> **Goal:** Let an admin see weekly active users and revenue at a glance, then drill into a single metric.
>
> **Layout:** Two-column. Left: collapsible sidebar with nav (Overview, Users, Revenue, Settings). Right: header with date-range picker, then a 2×2 grid of metric cards, then a single full-width chart underneath.
>
> **Constraints:**
> - Next.js 14 app router, TypeScript, Tailwind, shadcn/ui already installed.
> - Use `recharts` for the chart. No new dependencies.
> - File: `app/(admin)/dashboard/page.tsx`. Server component by default; mark client only where needed.
> - Do not change `app/layout.tsx` or auth.
>
> **Editing plan:** This pass is layout + static data only. No data fetching yet. I will ask for the API wiring next.

The agent now has a tight job: one file, one pass, no surprises.

More side-by-sides in [`examples/`](examples/).

## Quick start

```bash
git clone https://github.com/buzzwin/lens-prompt-kit.git
cd lens-prompt-kit

# Read the framework
open docs/lens-framework.md

# Grab a prompt template for your stack
cat prompts/nextjs-shadcn.md

# Or run the playground locally
cd playground
npm install
npm run dev
```

The playground is a small Next.js app that lets you pick a stack, fill in the LENS sections, and copy a structured prompt to your clipboard.

## Repo structure

```
docs/                    The framework, how it works, common failures
docs/stack-guides/       How LENS maps to each ecosystem
prompts/                 Copy-paste prompt templates per stack
examples/                Bad-vs-good prompt comparisons
playground/              Next.js app for generating LENS prompts
```

## Stack-specific prompts

Each stack has its own template and guide because "constraints" mean different things in each ecosystem.

| Stack | Template | Guide |
|---|---|---|
| Next.js + shadcn/ui + Tailwind | [`prompts/nextjs-shadcn.md`](prompts/nextjs-shadcn.md) | [`docs/stack-guides/nextjs-shadcn.md`](docs/stack-guides/nextjs-shadcn.md) |
| SwiftUI | [`prompts/swiftui.md`](prompts/swiftui.md) | [`docs/stack-guides/swiftui.md`](docs/stack-guides/swiftui.md) |
| Flutter | [`prompts/flutter.md`](prompts/flutter.md) | [`docs/stack-guides/flutter.md`](docs/stack-guides/flutter.md) |
| Jetpack Compose | [`prompts/jetpack-compose.md`](prompts/jetpack-compose.md) | [`docs/stack-guides/jetpack-compose.md`](docs/stack-guides/jetpack-compose.md) |

The base template that everything else extends lives at [`prompts/base-lens.md`](prompts/base-lens.md).

## Contributing

New stack guides, sharper examples, and better prompt templates are all welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the bar and the workflow.

If a prompt template produced a bad result for you, that's worth a PR — add it to `examples/` as a "bad" case and propose a LENS rewrite.

## License

MIT. See [`LICENSE`](LICENSE).
