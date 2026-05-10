# Base LENS prompt template

Copy, fill in, paste into Claude Code (or wherever you're prompting). Keep the section headers — they make the structure obvious to the model and to your future self when you re-read the prompt in a code review.

```
Goal:
<One or two sentences on what the user gets. Outcome, not implementation.>

Layout:
<Regions, hierarchy, flow. Where things sit. What dominates.
Mention responsive behavior if it matters. 3-6 lines.>

Constraints:
- Stack and version: <e.g., Next.js 14 app router, TypeScript strict, Tailwind v3>
- Libraries available: <list, and "no new dependencies" if true>
- File(s) to edit: <exact paths>
- Files to leave alone: <paths or rules>
- Patterns / conventions: <e.g., server components by default; state via Zustand>
- Anything else the agent could not infer from reading the files

Edit pass:
<Which layer this prompt is. "Structure only", "state wiring",
"styling", "polish + a11y". One pass per prompt.
Note what's coming next so the agent doesn't preempt it.>
```

## How to use it

1. **Start with `Goal`** — even though it appears first, write it first too. If you can't write it in one or two sentences, you have more than one prompt.
2. **Sketch `Layout` quickly.** ASCII diagrams are fine. Bullet lists are fine. Don't try to be precise about pixels.
3. **`Constraints` is where you'll spend the most words.** Most regret comes from underspecifying this section.
4. **Pick one `Edit pass`.** If you find yourself listing two, split into two prompts.
5. **Re-read the whole thing before sending.** If a paragraph doesn't fit a section, it's probably noise — cut it.

## Variations

- **Refactor / no UI change:** Drop `Layout`. Keep the rest.
- **Bug fix:** Replace `Goal` with "Symptom" + "Expected behavior". Keep `Constraints` and `Edit pass`.
- **Greenfield page:** Add a `Reference` section with paths to a sibling page that follows the right conventions.

## Stack-specific versions

- [`nextjs-shadcn.md`](nextjs-shadcn.md)
- [`swiftui.md`](swiftui.md)
- [`flutter.md`](flutter.md)
- [`jetpack-compose.md`](jetpack-compose.md)

Each one extends this template with constraint defaults appropriate to the stack.
