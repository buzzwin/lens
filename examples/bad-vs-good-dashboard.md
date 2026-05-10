# Example: admin dashboard

Stack: Next.js 14 + shadcn/ui + Tailwind, TanStack Query for client data.

## Weak prompt

> Add a dashboard for admins with KPIs, a chart of weekly active users, and a recent activity feed. Make it look nice.

## What went wrong

The agent installed `recharts` *and* `chart.js` (used recharts for one chart, chart.js for another), invented an `/api/admin/stats` route that doesn't exist, wrapped everything in `'use client'`, hardcoded a 90-day date range, and rendered the activity feed as a `<table>` even though the page already has its own table elsewhere with different styling. The empty states are missing entirely.

## LENS rewrite

```
Goal:
A workspace admin opens this page once a day to confirm the team is healthy.
"Healthy" means: weekly active users trending flat or up, no spikes in error
events, and no overdue billing actions. The admin should be able to spot a
problem in under 5 seconds without scrolling.

Layout:
Inside the existing (admin) layout (which provides the sidebar and header).
Page content, top to bottom:
- Date range picker (top-right of the content area). Defaults to "Last 7 days".
- 2x2 grid of metric cards:
  - Weekly Active Users (number + sparkline + delta vs prior period)
  - New Signups (number + delta)
  - Error Rate (number + delta, red when > 1%)
  - Open Billing Actions (number + "Resolve →" link)
- Full-width chart: WAU over the selected range. Single line, axis labels,
  tooltip on hover.
- Recent activity: a list (not a table) of the last 20 admin-relevant events.
  Each row: icon, one-line description, relative time, optional "View" link.
  Empty state if zero events: "No recent activity in this range."

Constraints:
- Next.js 14 app router, React 18, TS strict.
- Tailwind v3, shadcn/ui installed.
- Allowed shadcn: Card, Button, Popover (for the date picker trigger), Calendar,
  Skeleton, Badge.
- Charts: recharts only. Do not add chart.js.
- Icons: lucide-react.
- Data: TanStack Query (already configured). Use existing hooks:
  useAdminMetrics(range), useAdminActivity(range, limit). Both return
  { data, isLoading, isError }. Do not write new fetch logic.
- File: app/(admin)/dashboard/page.tsx — make it a client component (the date
  picker and TanStack Query both require it).
- Do not modify the (admin) layout, the sidebar, or any existing hook.
- Loading state: render Skeletons matching each card and the chart.
- Error state per section: small inline "Couldn't load — retry" with retry button
  calling the query's refetch.
- Empty state on the activity list (zero events) with the copy above.

Edit pass:
Structure + data wiring + the three states (loading, error, empty) in one pass,
since they share the same code paths. No animations. No URL state for the
date range yet — local useState is fine. I'll add URL state and CSV export next.
```

## Why the rewrite is better

- **The goal disambiguates the chart.** "Spot a problem in 5 seconds" → single chart, single line, clear delta. Not three charts and a heatmap.
- **Layout is concrete.** "2x2 grid of metric cards" is unambiguous. So is the activity feed shape.
- **Existing hooks are named.** The agent will use them instead of inventing endpoints.
- **The client/server boundary is decided.** No `'use client'` litigation in review.
- **Allowed components are a closed list.** No accidental shadcn install of `DataTable`.
- **One chart library.** Pinning `recharts` prevents the dual-library disaster.
- **States are explicit.** Loading, error, and empty are part of the prompt, not afterthoughts.
- **Future work is named and deferred.** URL state and CSV export are out of scope, so the agent won't preempt them.
