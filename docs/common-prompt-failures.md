# Common prompt failures

Patterns that produce bad UI code from coding agents, and the LENS-shaped fix for each. If your last few prompts disappointed you, the cause is probably on this list.

## 1. The kitchen-sink prompt

**Symptom:** You write one paragraph asking for a feature, and you get back 500 lines spanning four files. Half of it is wrong, but the diff is too tangled to fix surgically.

**Root cause:** No `E` (edit pass). The agent assumed "do everything."

**Fix:** Split into structure → state → style → polish. Tell the agent which pass this is.

> "This pass is structure only — placeholder data, no API calls, no styling beyond default Tailwind. I'll wire data next."

## 2. The phantom dependency

**Symptom:** The agent imports `@some/charting-lib` that you don't have installed and never asked for.

**Root cause:** No `N` listing what's already in the project.

**Fix:** State the libraries you want to use *and* the rule about new ones.

> "Use recharts (already installed). Do not add new dependencies. If you need something not present, stop and ask."

## 3. The "modern and clean" prompt

**Symptom:** You get gradients, glassmorphism, animated cards, and 14 shades of indigo.

**Root cause:** No `S` (concrete user goal) and no design constraints in `N`. "Modern" is the agent's stylistic prior, not yours.

**Fix:** Replace aesthetic adjectives with either (a) a reference to your design system or (b) a concrete user outcome.

> "Use the existing components from `components/ui/` only. Match the visual density of `app/(marketing)/page.tsx`. The user should be able to scan all six metrics in under three seconds."

## 4. The wrong-file rewrite

**Symptom:** You asked for a change in `dashboard/page.tsx` and the agent also reformatted `layout.tsx`, `globals.css`, and a route group config.

**Root cause:** No file scope in `N`.

**Fix:** Name the file. Name the off-limits files.

> "Edit `app/(admin)/dashboard/page.tsx` only. Do not modify any other file. Do not reformat imports in unrelated files."

## 5. The hallucinated API

**Symptom:** The agent uses `useRouter().query` in Next.js app router, or calls a SwiftUI modifier that doesn't exist, or imports a Compose component from the wrong package.

**Root cause:** No version constraint in `N`. The agent picked the most-frequently-seen version in its training set.

**Fix:** Pin the version.

> "Next.js 14, app router (not pages). React 18. TypeScript strict mode."

## 6. The layout-by-implication prompt

**Symptom:** You said "settings page with tabs" and the agent built vertical tabs in a sidebar. You wanted horizontal tabs at the top.

**Root cause:** No `L`. "Tabs" doesn't disambiguate.

**Fix:** Name the layout explicitly. One sentence is enough.

> "Horizontal tabs across the top, full-width content area underneath. Tab list scrolls horizontally on narrow viewports."

## 7. The missing goal

**Symptom:** Layout is fine, code is fine, but the result is somehow not what you wanted. You can't articulate why.

**Root cause:** No `S`. The agent built a plausible feature, but for the wrong user need.

**Fix:** Spend one sentence on the user outcome.

> "Goal: a developer reviewing PRs can see at a glance which checks are blocking merge."

That sentence alone changes default placement, default sort, default empty state copy, and what becomes the primary action.

## 8. The over-helpful refactor

**Symptom:** You asked the agent to add a button to a component. It also extracted three hooks, renamed two props, and added a `README.md` to the folder.

**Root cause:** No "leave-alone" constraint, and no edit-pass scoping.

**Fix:**

> "Add the button only. Do not refactor surrounding code. Do not add documentation files. Do not rename anything."

## 9. The stack-mismatched idiom

**Symptom:** The agent writes Compose UI that imitates SwiftUI patterns, or SwiftUI that looks like a UIKit translation, or Flutter that uses imperative state management when the project uses Riverpod.

**Root cause:** No constraint on patterns / state management.

**Fix:** Name the patterns.

> "Use Riverpod (already configured). State lives in `providers/`. UI in `widgets/` is stateless and reads from providers."

## 10. The unreviewable diff

**Symptom:** The change works, but you can't tell whether it's right because the diff touches too much.

**Root cause:** Combination of #1, #4, and #8.

**Fix:** Smaller prompts. If your prompt produces more than ~100 lines of diff and you can't read it in one sitting, the prompt was too big.

---

## Quick triage

When a prompt result disappoints you, ask in order:

1. Did I name the **layout**?
2. Did I name the **edit pass**?
3. Did I name the **stack, version, libraries, files, and off-limits files**?
4. Did I name the **user outcome**?

The missing answer is the fix.
