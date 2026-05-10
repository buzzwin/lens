# LENS prompt template — Next.js + shadcn/ui + Tailwind

Copy and fill in. Delete any line you don't need; keep the section headers.

```
Goal:
<What the user does on this surface and what success looks like. 1-2 sentences.>

Layout:
<Page regions and hierarchy. Server/client boundaries if relevant.
Mention responsive behavior at sm / md / lg breakpoints.
Empty / loading / error placement if it affects layout.>

Constraints:
- Next.js 14 app router, React 18, TypeScript strict.
- Tailwind v3 (or v4 — pick one). shadcn/ui installed.
- Allowed shadcn components: <list, e.g., Card, Button, Tabs, DropdownMenu>.
  Do not import components not in this list.
- Icons: lucide-react.
- Data layer: <server actions / TanStack Query / SWR / fetch in RSC>.
- Forms: <react-hook-form + zod / native form actions>.
- Files to edit: <exact paths>.
- Files to leave alone: <e.g., app/layout.tsx, middleware.ts, any auth code>.
- Server components by default. Use 'use client' only where interactivity
  requires it; if added, keep the client subtree as small as possible.
- No new dependencies.

Edit pass:
<"Structure + placeholder data only" | "Wire data + actions"
 | "Style pass: spacing, typography, dark mode" | "Polish: loading.tsx,
 error.tsx, empty states, a11y">. State what's coming next.
```

## Filled example

```
Goal:
A team admin can review pending invitations and resend or revoke each from
the list, without leaving the page.

Layout:
Single column inside the existing settings layout.
- Page header (existing component): title "Invitations" + primary
  "Invite member" button (opens existing dialog).
- Card containing a Table: columns Email, Role, Sent, Actions.
- Actions cell: a DropdownMenu with "Resend" and "Revoke".
- Empty state inside the Card: centered text + secondary CTA.

Constraints:
- Next.js 14 app router, React 18, TS strict.
- Tailwind v3, shadcn/ui installed.
- Allowed shadcn: Card, Table, Button, DropdownMenu, Badge.
- Icons: lucide-react.
- File: app/(dashboard)/settings/invitations/page.tsx (server component).
- Server function `getPendingInvitations(teamId)` already exists.
- Server actions `resendInvitation` and `revokeInvitation` already exist.
- Do not modify the settings layout or the existing InviteDialog.
- No new dependencies.

Edit pass:
Structure + data wiring in one pass. Use existing `formatRelative` for the
"Sent" column. No optimistic UI yet, no skeleton loader yet.
I'll do polish (loading.tsx, error boundary, optimistic mutations) next.
```

See [`docs/stack-guides/nextjs-shadcn.md`](../docs/stack-guides/nextjs-shadcn.md) for the full guide.
