# Example: mobile settings screen

Stack: SwiftUI (the same anti-patterns appear in Flutter and Compose — the structural fix is identical).

## Weak prompt

> Build a settings screen for our iOS app. Should have profile, notifications, privacy, and a logout button. Use modern SwiftUI.

## What went wrong

The agent created a `View` plus a `SettingsViewModel: ObservableObject` with `@Published` properties (the project uses `@Observable`), wrapped each section in a custom `RoundedRectangle` instead of a `Form`, hardcoded `Color(red: 0.95, green: 0.95, blue: 0.97)` for the background, and put the logout button as a destructive `.alert` inside the navigation toolbar. Half the toggles do nothing because the agent never wired them up. There's no preview block.

## LENS rewrite

```
Goal:
A user opens Settings, can update their profile, toggle notification preferences,
review privacy options, and log out. Logging out shows a confirmation and then
returns to the unauthenticated root.

Layout:
NavigationStack-rooted screen titled "Settings", presented as a tab content view
(not a sheet).
- A SwiftUI Form with four sections:
  1. "Profile" — a NavigationLink row showing avatar + display name, navigating
     to the existing ProfileEditView.
  2. "Notifications" — three Toggles: Push, Email, Weekly digest.
  3. "Privacy" — two NavigationLink rows: "Blocked accounts", "Data & permissions".
  4. A single section containing a destructive "Log out" Button.
- Tapping "Log out" presents a .confirmationDialog ("Log out?") with a
  destructive "Log out" action and a cancel.

Constraints:
- Swift 5.9, iOS 17+.
- @Observable macro. The view takes a `SettingsModel` via init.
  Do not use ObservableObject / @Published.
- Architecture: MV (View + @Observable model). No view model layer.
- Use Form. Do not roll a custom card layout.
- Semantic colors only (.background, .secondary, .accentColor). No hardcoded RGB.
- SF Symbols for icons.
- File: Features/Settings/SettingsView.swift. Do not create new files.
- ProfileEditView already exists at Features/Profile/ProfileEditView.swift —
  navigate to it via NavigationLink. Do not modify it.
- Logout is implemented by `await session.logout()` (already exists).
- Toggle bindings: bind directly to `model.notifications.push`,
  `model.notifications.email`, `model.notifications.weeklyDigest`. The model
  persists changes itself; do not add per-toggle save logic.
- Include a #Preview block with a mock SettingsModel.

Edit pass:
Structure + bindings + the logout flow in one pass. No animations beyond
SwiftUI defaults. No analytics events. I'll add empty/loading states for
the avatar load next.
```

## Why the rewrite is better

- **Observation framework is pinned.** No more `@Published` mismatch.
- **The container is decided.** "A SwiftUI Form" eliminates the rolled-your-own card layout.
- **Each section is enumerated.** No agent improvisation about what "privacy" should contain.
- **Existing surfaces are referenced by path.** `ProfileEditView` reused; not reinvented.
- **The logout flow is fully specified.** Confirmation dialog, destructive style, async call. No surprise alert in the toolbar.
- **Bindings are specified.** "Bind to `model.notifications.push`" prevents the dead-toggle bug.
- **Preview is required.** No more "I'll add a preview later".

## Why this generalizes

The same fix — name the container, name the state mechanism, name the existing surfaces, name the bindings — produces equivalent improvements in:

- **Flutter**: replace "Form" with "ListView with PreferenceTile-style entries" and "@Observable" with "Riverpod ConsumerWidget watching settingsProvider".
- **Compose**: replace "Form" with "LazyColumn of ListItem rows" and "@Observable" with "uiState collected from SettingsViewModel via collectAsStateWithLifecycle".

The structural mistake is the same across stacks: a vague prompt → an invented architecture → a dead toggle. The structural fix is the same too.
