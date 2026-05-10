# Example: landing page

Stack: Next.js 14 + shadcn/ui + Tailwind.

## Weak prompt

> Build a landing page for our developer tool. Should look modern and have a hero, some features, social proof, and a call to action. Use shadcn.

## What went wrong

The agent picked a hero with a gradient background, animated cards, three feature columns with stock-photo placeholders, a fake testimonials carousel, and a sign-up form that POSTs to an endpoint that doesn't exist. About 380 lines of code across three new files, and the visual style doesn't match the existing app.

## LENS rewrite

```
Goal:
A backend developer landing on this page understands in under 10 seconds what
the product does (a typed SDK for our API) and clicks either "Read the docs"
or "Try it in 30 seconds" — those are the only two CTAs.

Layout:
Single column, max-width container, generous vertical rhythm.
- Hero: small eyebrow ("SDK · TypeScript · Python · Go"), one-line H1,
  one-paragraph subhead, two buttons side-by-side ("Read the docs" primary,
  "Try it in 30 seconds" secondary). No image. No gradient.
- Code block immediately below the hero: a 6-line install + first-call snippet
  with language tabs (TS, Python, Go).
- Three-up "What's in the box" row: each item is an icon + 2-word title +
  one-sentence description. No images.
- Logo strip: row of 6 monochrome logos under "Used by teams at".
- FAQ: 5 questions, accordion (closed by default).
- Footer: existing global footer component, do not modify.

Constraints:
- Next.js 14 app router, TS strict, Tailwind v3, shadcn/ui installed.
- Allowed shadcn: Button, Tabs, Accordion. Nothing else.
- Icons: lucide-react.
- File: app/(marketing)/page.tsx (server component).
- Use the existing Header from components/marketing/header.tsx. Do not modify it.
- Visual density should match app/(marketing)/pricing/page.tsx (reference for
  spacing, type scale, button sizing).
- Logos live in public/logos/*.svg. Use 6 of them; pick alphabetically.
- FAQ content: leave the 5 question/answer strings as TODO placeholders I'll fill in.
- No images, no gradients, no animations.
- No new dependencies.

Edit pass:
Structure + content (with placeholder copy where I noted TODOs). No styling
beyond defaults plus what's needed for the layout to work. No analytics, no
form handling. I'll do the copy pass and analytics wiring next.
```

## Why the rewrite is better

- **The goal is concrete.** "Understand in 10 seconds, click one of two CTAs" rules out hero carousels, signup forms, and decorative animation.
- **The layout is opinionated.** Naming the sections and their order eliminates the agent's tendency to over-design.
- **Constraints prevent dependency creep.** Allowed shadcn list is short. No image generation. No new packages.
- **A reference file is named.** `app/(marketing)/pricing/page.tsx` does more work than any "match our brand" sentence could.
- **Edit pass is one layer.** Structure + content. Copy and analytics are explicitly deferred.
- **The diff is reviewable.** One file, ~120 lines, no surprises.
