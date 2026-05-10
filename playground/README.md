# lens-prompt-kit playground

A small Next.js app that turns the LENS framework into a prompt builder.

Pick a stack, pick a preset (or start from scratch), fill in the LENS sections, copy the prompt to your clipboard.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js 14 (app router)
- TypeScript (strict)
- Tailwind v3

No UI kit yet — components are deliberately small and unopinionated so this can be upgraded to shadcn/ui later without a rewrite.

## Layout

```
app/
  layout.tsx        Root layout, fonts, globals.
  page.tsx          The whole playground (single page).
  globals.css       Tailwind layers + base resets.
components/
  stack-picker.tsx  Pills for choosing a stack.
  preset-picker.tsx Pills for choosing a preset (Dashboard, Landing, etc.).
  lens-form.tsx     Four labeled textareas for L, E, N, S (plus Goal).
  prompt-preview.tsx Renders the compiled prompt with copy.
  copy-button.tsx   Copy-to-clipboard with a transient "Copied" state.
lib/
  stacks.ts         Stack definitions (label, default constraints, etc.).
  presets.ts        Preset definitions (Dashboard, Landing, Settings, Mobile screen).
  build-prompt.ts   Pure function: (stack, fields) -> formatted prompt string.
```

## Adding a stack

Add an entry to `lib/stacks.ts`. The `defaultConstraints` field is what shows up
in the Constraints textarea when a user picks the stack. Keep it short — users
will edit it.

## Adding a preset

Add an entry to `lib/presets.ts`. A preset is a `Partial<LensFields>` that gets
merged into the form when selected. Provide goal + layout + edit-pass at minimum.
