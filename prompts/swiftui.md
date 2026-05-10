# LENS prompt template — SwiftUI

```
Goal:
<What the user does on this screen and what success looks like. 1-2 sentences.>

Layout:
<Container (NavigationStack / TabView / Form / List / ScrollView).
View hierarchy. Toolbar items. Modal presentation if relevant.
Adaptive behavior on iPad / large dynamic type if it matters.>

Constraints:
- Swift 5.9, iOS <17 / 18>+, Xcode <version>.
- Observation: @Observable macro. No ObservableObject / @Published.
- Architecture: <MV with @Observable model / MVVM / TCA / etc.>.
- Navigation: <NavigationStack with NavigationPath / sheet / fullScreenCover>.
- Dependency injection: <init injection / environment values / container>.
- File(s) to edit: <exact paths>.
- Do not create new files unless asked.
- Use semantic colors (Color.accentColor, .primary, .secondary) and
  SF Symbols. No hardcoded RGB or system fonts.
- All async work via async/await. UI updates on @MainActor.
- Include a #Preview block with mock data unless told otherwise.
- No third-party dependencies.

Edit pass:
<"Structure + previews only" | "State binding + actions"
 | "Style modifiers + accessibility" | "Polish: animations, transitions,
 dynamic type, dark mode">. State what's coming next.
```

## Filled example

```
Goal:
A user can review and edit their profile (display name, bio, avatar) and save
changes back to the server. Save is disabled until something changes and shows
a spinner while saving.

Layout:
NavigationStack-rooted screen titled "Profile", presented as a sheet.
- Top: centered avatar (88pt) with a small overlapping edit button (PhotosPicker).
- Form with two sections:
  - "About": TextField (display name), TextEditor (bio, 4-8 lines).
  - "Account": read-only rows for email and member-since.
- Toolbar: leading "Cancel", trailing "Save" (primary).

Constraints:
- Swift 5.9, iOS 17+.
- @Observable macro. View takes ProfileModel via init.
- Navigation: presented as a sheet from parent. Dismiss via @Environment(\.dismiss).
- PhotosPicker from PhotosUI. No third-party libraries.
- File: Features/Profile/ProfileEditView.swift. Do not create new files.
- Semantic colors and SF Symbols only.
- model.save() is async and exists; do not implement networking.
- Include a #Preview block with sample ProfileModel data.

Edit pass:
Structure + state binding only. Save action calls `await model.save()`.
Disable Save while `model.isDirty == false` or `model.isSaving == true`;
show a ProgressView in the toolbar slot when saving.
I'll add validation, error toasts, and the empty-avatar state next.
```

See [`docs/stack-guides/swiftui.md`](../docs/stack-guides/swiftui.md) for the full guide.
