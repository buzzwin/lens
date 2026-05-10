# Contributing

Thanks for considering a contribution. This kit gets better with real prompts that worked, real prompts that failed, and stack-specific knowledge that only practitioners have.

## What we want

- **Better examples.** A real "I tried X, got Y, rewrote to Z" makes the framework more credible than any explanation.
- **New stack guides.** SolidJS, Vue + Nuxt, React Native, KMP — anything with a meaningful UI ecosystem.
- **Sharper prompt templates.** Shorter is usually better. If you can cut a section without losing signal, do it.
- **Playground improvements.** New presets, better UX, accessibility fixes.

## What we don't want

- Generic AI advice ("be specific!", "give context!"). The whole point of LENS is to replace that.
- Marketing fluff in the docs.
- New dependencies in the playground without a clear reason.

## Workflow

1. Fork and branch from `main`. Use a descriptive branch name (`docs/swiftui-navigation`, `prompts/vue-nuxt`, etc.).
2. Keep PRs focused. One stack guide, one example, one playground feature per PR.
3. Run the playground locally if you touched it: `cd playground && npm install && npm run dev`.
4. Open the PR with a short description: what changed, why, and a link to the rendered markdown if you changed docs.

## Style

- Write for technical readers. Skip the throat-clearing.
- Prefer concrete file paths and library names over abstractions.
- Use tables for comparisons, code fences for prompts, and short paragraphs.
- Markdown only — no HTML in docs unless rendering forces your hand.

## Adding a new stack guide

A new stack guide must include:

1. **`docs/stack-guides/<stack>.md`** following the structure of the existing guides:
   - How LENS maps to this stack
   - What "constraints" means here (versions, build system, idioms)
   - What a good prompt should mention
   - Common mistakes
   - One full example prompt
2. **`prompts/<stack>.md`** — a copy-paste template extending `prompts/base-lens.md`.
3. A row added to the stack table in `README.md`.
4. (Optional but appreciated) A preset added to `playground/lib/stacks.ts`.

## Adding an example

Examples live in `examples/` and follow the `bad-vs-good-*.md` pattern:

1. The weak prompt, verbatim.
2. What went wrong (one or two sentences).
3. The LENS rewrite.
4. Why it's better (bullet list, three to five points).

Keep examples grounded in real surfaces — landing pages, dashboards, settings screens, mobile flows. Avoid toy examples.

## Code of conduct

Be civil. Critique prompts and code, not people. Maintainers reserve the right to close PRs that don't fit the project's direction.
