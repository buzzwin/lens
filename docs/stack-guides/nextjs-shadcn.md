# LENS for Next.js + shadcn/ui + Tailwind

The most common stack people use coding agents with. Defaults work well *if* you pin the constraints.

## How LENS maps

| Letter | What it means here |
|---|---|
| **L** | Route segment + layout component tree. Server vs client boundary. Responsive grid breakpoints. |
| **E** | Structure (JSX + placeholder data) → state (server actions, queries, mutations) → style (Tailwind classes, theme tokens) → polish (loading.tsx, error.tsx, suspense, a11y). |
| **N** | App router vs pages, React server components vs client, shadcn/ui components, Tailwind config, TanStack Query / SWR / server actions, file paths within `app/`. |
| **S** | What the user does on this surface, and what the success state feels like. |

## What "constraints" means here

Be explicit about:

- **Router**: `app/` (router) or `pages/`. They're different APIs.
- **React version**: 18 vs 19 (server actions, `use()`, transitions all differ).
- **Server vs client component**: this drives the *entire* file. State it up front.
- **shadcn/ui inventory**: which components are already added under `components/ui/`. The agent will happily add new ones — say "use only what's there" if that's what you want.
- **Tailwind version and config**: v3 vs v4 syntax, custom colors, dark mode strategy.
- **Data layer**: server actions, route handlers, TanStack Query, SWR, tRPC, raw fetch.
- **Forms**: react-hook-form + zod is the common pairing. If you use it, say so.
- **Image / icon conventions**: `next/image`, `lucide-react`, etc.

## What a good prompt should mention

1. **File path.** `app/(group)/feature/page.tsx` is precise; "the dashboard page" is not.
2. **Server or client.** Default to server. Mark `'use client'` only where interactivity demands it.
3. **shadcn components by name.** "Use `Card`, `Tabs`, `Button`, `DropdownMenu` from `components/ui/`."
4. **Data shape.** A TypeScript interface or a one-line description of the rows.
5. **Responsive behavior.** Where it stacks, where it scrolls, what hides on mobile.
6. **Loading and empty states.** If you don't mention them, you'll get neither or both.

## Common mistakes

- **Asking for client-side data fetching when a server component would do.** The agent will reach for `useEffect` if you don't say otherwise.
- **Mixing app router and pages router idioms.** If you forget to say "app router," expect `getServerSideProps`.
- **Letting the agent invent shadcn components.** It will sometimes describe a component as if it exists. Pin the inventory.
- **Vague Tailwind.** "Modern spacing" produces 12 different paddings. "Use `gap-4`, `p-6`, and `space-y-2` consistently" produces a coherent rhythm.
- **No empty state.** Every list needs one. Every chart needs one. Specify the copy.

## Example prompt

```
Goal:
A team admin can see all pending invitations and resend or revoke each one
without leaving the page.

Layout:
Single-column page inside the existing settings layout.
- Page header: title "Invitations" + primary button "Invite member" (opens existing dialog).
- Below: a Card containing a Table with columns: Email, Role, Sent, Actions.
- Actions cell: a DropdownMenu with "Resend" and "Revoke".
- Empty state inside the Card when there are no invitations: centered text
  "No pending invitations" + secondary "Invite your first teammate" button.

Constraints:
- Next.js 14 app router, React 18, TypeScript strict.
- Tailwind v3, shadcn/ui installed. Use only: Card, Table, Button, DropdownMenu,
  Badge. Do not add new components or new dependencies.
- File: app/(dashboard)/settings/invitations/page.tsx (server component).
- Data fetched via existing `getPendingInvitations(teamId)` server function.
  Mutations via existing server actions `resendInvitation` and `revokeInvitation`.
- Do not modify the settings layout, the InviteDialog, or any server action.
- Use lucide-react for icons. Date format: "2 days ago" via existing `formatRelative`.

Edit pass:
Structure + state wiring in one pass (small surface). No styling beyond what
the shadcn primitives provide. I'll do polish (loading.tsx, optimistic UI) next.
```

## When to ship a project-level `CLAUDE.md`

If you find yourself repeating the same five constraint lines on every prompt, move them into a `CLAUDE.md` at the repo root. Then your per-prompt `N` section only needs the prompt-specific deltas (file path, off-limits files, this-PR rules).
