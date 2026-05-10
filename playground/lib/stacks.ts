export type StackId =
  | "nextjs-shadcn"
  | "swiftui"
  | "flutter"
  | "jetpack-compose";

export interface Stack {
  id: StackId;
  label: string;
  shortLabel: string;
  defaultConstraints: string;
  hint: string;
}

export const STACKS: Stack[] = [
  {
    id: "nextjs-shadcn",
    label: "Next.js + shadcn/ui + Tailwind",
    shortLabel: "Next.js",
    hint: "App router · React 18 · TS strict",
    defaultConstraints: [
      "- Next.js 14 app router, React 18, TypeScript strict.",
      "- Tailwind v3, shadcn/ui installed.",
      "- Allowed shadcn: <list — e.g. Card, Button, Tabs, DropdownMenu>.",
      "- Icons: lucide-react.",
      "- Data layer: <server actions / TanStack Query / SWR / fetch in RSC>.",
      "- File(s) to edit: <exact paths>.",
      "- Files to leave alone: <e.g. app/layout.tsx, middleware.ts, auth>.",
      "- Server components by default. 'use client' only where needed.",
      "- No new dependencies.",
    ].join("\n"),
  },
  {
    id: "swiftui",
    label: "SwiftUI",
    shortLabel: "SwiftUI",
    hint: "iOS 17+ · @Observable · NavigationStack",
    defaultConstraints: [
      "- Swift 5.9, iOS 17+.",
      "- @Observable macro. No ObservableObject / @Published.",
      "- Architecture: MV (View + @Observable model). No view-model layer.",
      "- Navigation: <NavigationStack with NavigationPath / sheet / fullScreenCover>.",
      "- File(s) to edit: <exact paths>. Do not create new files unless asked.",
      "- Semantic colors and SF Symbols only. No hardcoded RGB.",
      "- Async work via async/await. UI updates on @MainActor.",
      "- Include a #Preview block with mock data.",
      "- No third-party dependencies.",
    ].join("\n"),
  },
  {
    id: "flutter",
    label: "Flutter",
    shortLabel: "Flutter",
    hint: "Flutter 3.22+ · Material 3 · Riverpod",
    defaultConstraints: [
      "- Flutter 3.22+, Dart 3.4+. Material 3 (useMaterial3: true).",
      "- State: Riverpod 2 with code generation. Use AsyncValue.when.",
      "- Navigation: go_router. Route: <path>.",
      "- Models: freezed. Do not regenerate.",
      "- File path: <e.g. lib/features/<feature>/<screen>.dart>.",
      "- Theme tokens only — no hardcoded colors.",
      "- Const constructors wherever possible.",
      "- LazyColumn-equivalent lists need stable ValueKey/keys.",
      "- No new dependencies.",
    ].join("\n"),
  },
  {
    id: "jetpack-compose",
    label: "Android · Jetpack Compose",
    shortLabel: "Compose",
    hint: "Compose BOM 2024.06+ · Material 3 · Hilt",
    defaultConstraints: [
      "- Compose BOM 2024.06.00, Kotlin 2.0, Material 3 only.",
      "  Do not import androidx.compose.material.* (Material 2).",
      "- State: ViewModel + StateFlow, collected via collectAsStateWithLifecycle.",
      "  No business state in composables.",
      "- Navigation: androidx.navigation.compose, type-safe nav.",
      "- DI: Hilt.",
      "- Module / file path: <e.g. feature/<x>/src/main/kotlin/.../Screen.kt>.",
      "- Edge-to-edge per project convention (systemBarsPadding etc.).",
      "- All user-facing text via stringResource.",
      "- LazyColumn items use stable keys.",
      "- Prefer stable parameters; hoist lambdas where useful.",
      "- Include @Preview blocks for the relevant states.",
      "- No new dependencies.",
    ].join("\n"),
  },
];

export function getStack(id: StackId): Stack {
  const found = STACKS.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown stack: ${id}`);
  return found;
}
