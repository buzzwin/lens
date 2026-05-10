import type { StackId } from "./stacks";

export type PresetId = "dashboard" | "landing" | "settings" | "mobile-screen";

export interface LensFields {
  goal: string;
  layout: string;
  constraints: string;
  editPass: string;
}

export interface Preset {
  id: PresetId;
  label: string;
  description: string;
  /** Per-stack fields. If a stack key is missing, fall back to `default`. */
  fields: Partial<Record<StackId | "default", Partial<LensFields>>>;
}

export const PRESETS: Preset[] = [
  {
    id: "dashboard",
    label: "Admin dashboard",
    description: "KPI cards, a chart, and a recent activity feed.",
    fields: {
      default: {
        goal:
          "An admin opens this once a day to confirm the team is healthy. They should spot a problem in under 5 seconds without scrolling.",
        layout: [
          "- Date range picker top-right (defaults to Last 7 days).",
          "- 2x2 grid of metric cards (each: number, sparkline, delta).",
          "- Full-width chart of the primary metric over the selected range.",
          "- Recent activity list (last 20 events) below the chart.",
          "- Empty state on the activity list when there are no events.",
        ].join("\n"),
        editPass:
          "Structure + data wiring + loading/error/empty states in one pass. No animations. I'll add URL state and CSV export next.",
      },
    },
  },
  {
    id: "landing",
    label: "Landing page",
    description: "Hero, features, social proof, FAQ, two CTAs.",
    fields: {
      default: {
        goal:
          "A developer landing on this page understands what the product is in under 10 seconds and clicks one of two CTAs (docs or quickstart).",
        layout: [
          "- Hero: eyebrow, one-line H1, one-paragraph subhead, two buttons.",
          "- Code snippet with language tabs immediately below the hero.",
          "- Three-up feature row (icon + title + one-line description).",
          "- Logo strip under 'Used by teams at'.",
          "- 5-question FAQ accordion (closed by default).",
          "- Existing global footer; do not modify.",
        ].join("\n"),
        editPass:
          "Structure + content (placeholder copy where noted). No images, no gradients, no animations. I'll do the copy pass and analytics next.",
      },
    },
  },
  {
    id: "settings",
    label: "Settings page",
    description: "Profile, notifications, privacy, log out.",
    fields: {
      default: {
        goal:
          "A user can update their profile, toggle notification preferences, review privacy options, and log out. Logging out confirms first.",
        layout: [
          "- Sectioned form: Profile, Notifications, Privacy, Account.",
          "- Profile section: avatar + display name row navigating to edit.",
          "- Notifications: three toggles (Push, Email, Weekly digest).",
          "- Privacy: two navigation rows (Blocked, Data & permissions).",
          "- Account: a single destructive 'Log out' button with confirmation.",
        ].join("\n"),
        editPass:
          "Structure + bindings + the logout flow in one pass. No animations beyond defaults. I'll add empty/loading states for the avatar next.",
      },
    },
  },
  {
    id: "mobile-screen",
    label: "Mobile list screen",
    description: "Scrollable list with pull-to-refresh and row actions.",
    fields: {
      default: {
        goal:
          "A user sees a scrollable list of items, can pull to refresh, and can take a primary action on each row from an overflow menu.",
        layout: [
          "- App bar with title and optional back nav.",
          "- Pull-to-refresh wrapping a scrollable list.",
          "- Each row: title, supporting line, trailing overflow menu (2 actions).",
          "- Empty state inline in the list when there are no items.",
          "- Floating action button for the primary 'create' action.",
        ].join("\n"),
        editPass:
          "Structure + state wiring in one pass. Loading via standard spinner. No animations beyond platform defaults. I'll add error/empty polish next.",
      },
    },
  },
];

export function getPreset(id: PresetId): Preset {
  const found = PRESETS.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown preset: ${id}`);
  return found;
}

export function applyPreset(
  preset: Preset,
  stackId: StackId
): Partial<LensFields> {
  return { ...(preset.fields.default ?? {}), ...(preset.fields[stackId] ?? {}) };
}
