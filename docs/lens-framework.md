# The LENS Framework

LENS is a four-step structure for prompts that ask a coding agent to build or modify UI.

```
L — Layout first
E — Edit in layers
N — Nail the constraints
S — State the goal
```

You can write the letters in any order in your prompt — they describe what the prompt must contain, not the sentence order. Most people find it easier to *think* in the order S → L → N → E and *write* the prompt with the goal last so the agent reads it fresh.

## L — Layout first

Describe the structure of the screen before you describe anything else.

A good layout description names:

- **Regions.** Header, sidebar, main, footer, modal, sheet.
- **Hierarchy.** What dominates? What is secondary? What is chrome?
- **Flow.** Vertical stack? Two-column? Grid? Responsive breakpoints?
- **Empty / loading / error states** if they affect layout.

You are not designing pixels. You are giving the agent enough skeleton to place components without guessing.

**Bad:** "A dashboard with charts."
**Good:** "Two-column layout. Left: 240px sidebar with five nav items, collapsible to icons. Right: 64px header with breadcrumbs and a user menu, then a scrollable content area with a 2×2 grid of metric cards above a single full-width chart."

## E — Edit in layers

One concern per pass. The four useful layers, in order:

1. **Structure.** Markup, hierarchy, regions, placeholder content.
2. **State and behavior.** Data, props, interactions, navigation.
3. **Style.** Colors, spacing, type, motion.
4. **Polish.** Empty states, loading skeletons, accessibility, edge cases.

You don't have to use all four. But you should never combine "rebuild the layout" and "tweak the colors" in one prompt — the diff becomes unreviewable and the agent will rewrite things you didn't ask it to touch.

In your prompt, name the layer:

> "This pass is structure only. Use placeholder data. I'll wire the API in the next prompt."

## N — Nail the constraints

This is where most prompts fail. A coding agent will happily invent a chart library, add a state management library, restructure your routes, or write an API client you don't need — unless you tell it not to.

Constraints worth specifying:

- **Stack and versions.** "Next.js 14 app router", "Swift 5.9 / iOS 17+", "Flutter 3.22", "Compose BOM 2024.06".
- **Libraries already in use.** "shadcn/ui is installed", "we use TanStack Query", "no new dependencies".
- **File paths.** "Edit `app/(admin)/dashboard/page.tsx`. Do not modify `layout.tsx`."
- **Patterns to follow.** "Server component by default. Client only if you need interactivity."
- **Things to leave alone.** "Don't touch auth, don't reformat unrelated files."

If you are working in a monorepo or a legacy codebase, list the conventions explicitly. The agent has no way to infer them and the defaults will be wrong.

## S — State the goal

Describe what the user gets, not how to build it.

- **Bad:** "Add a `useFilteredUsers` hook with debounced input and a virtualized list."
- **Good:** "An admin can search 50,000 users by name and see results update as they type without the page jank."

The implementation belongs in the constraints. The goal grounds the agent in *why* — which lets it make sensible micro-decisions you didn't think to specify (placeholder text, empty state copy, focus order).

Keep the goal to one or two sentences. If you can't, you have more than one goal and you should split the prompt.

## Putting it together

A complete LENS prompt looks like this:

```
Goal:
Let an admin see weekly active users and revenue at a glance,
then drill into a single metric.

Layout:
Two-column. Left: collapsible sidebar with nav (Overview, Users,
Revenue, Settings). Right: header with date-range picker, then a
2×2 grid of metric cards, then a single full-width chart underneath.

Constraints:
- Next.js 14 app router, TypeScript, Tailwind, shadcn/ui installed.
- Use recharts for the chart. No new dependencies.
- File: app/(admin)/dashboard/page.tsx. Server component by default;
  mark client only where needed.
- Do not change app/layout.tsx or auth.

Edit pass:
Structure + static data only. No data fetching yet.
I'll ask for the API wiring next.
```

Five short sections. Roughly 150 words. The agent now has a tight job and you have a reviewable diff.

## When to skip a letter

LENS is a checklist, not a ritual. You can skip:

- **L** if you're not changing layout at all (pure refactor, copy change).
- **E** if the prompt is small enough that "do everything" is fine (under ~30 lines of expected output).
- **N** if the project has a strong `CLAUDE.md` or equivalent context file the agent already reads.
- **S** if the goal is obvious from the surrounding code (rare — assume it isn't).

When in doubt, include the letter. The cost of writing one extra sentence is much lower than the cost of a 300-line wrong diff.
