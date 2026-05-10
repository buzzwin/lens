# LENS for SwiftUI

SwiftUI gives the agent more rope than other stacks because the same screen can be expressed as a `VStack`, a `Form`, a `List`, or a `ScrollView` + `LazyVStack` — and the right choice depends on context the agent doesn't have. Constraints carry most of the weight here.

## How LENS maps

| Letter | What it means here |
|---|---|
| **L** | Container choice (`NavigationStack`, `TabView`, `Form`, `List`, `ScrollView`). View hierarchy. Modal presentation style (`.sheet`, `.fullScreenCover`, `.popover`). |
| **E** | Structure (View bodies + previews) → state (`@State`, `@Binding`, `@Observable`, environment) → style (modifiers, `.tint`, typography) → polish (accessibility, dynamic type, dark mode, transitions). |
| **N** | iOS / Swift version, observation model (`@Observable` vs `ObservableObject`), navigation pattern, dependency layout, target file. |
| **S** | The user task. SwiftUI defaults are opinionated; the goal disambiguates between them. |

## What "constraints" means here

- **Swift / iOS version.** `@Observable` is iOS 17+. `NavigationStack` is iOS 16+. `.scrollTargetBehavior` is iOS 17+. The agent will silently use APIs your minimum target doesn't support if you don't pin it.
- **Observation framework.** `@Observable` macro vs `ObservableObject` + `@Published`. They look similar and compose differently.
- **Navigation.** `NavigationStack` with `NavigationPath`, programmatic vs declarative, sheet vs push. Pick one and say so.
- **Architecture.** MV (View + `@Observable` model), MVVM, TCA, none. The agent will pick MVVM if you don't say.
- **Dependency injection.** Environment values, init injection, container? Otherwise expect singletons.
- **Preview strategy.** Mock data via `#Preview` blocks, preview-only models, etc.
- **File scope.** SwiftUI files balloon fast. Name the file. Forbid creating new files unless asked.

## What a good prompt should mention

1. **Container.** "Wrap the screen in a `NavigationStack` with title 'Settings'."
2. **State source.** "The view observes an `@Observable SettingsModel` injected via init."
3. **Modifier conventions.** Where to use `.padding(.horizontal)`, `.listRowSeparator`, `.scrollContentBackground`.
4. **Async work.** `Task { ... }`, `.task { ... }`, async/await on the model.
5. **Accessibility.** `.accessibilityLabel`, dynamic type behavior, VoiceOver order if non-obvious.
6. **Preview.** Whether to include a `#Preview` block and what mock data to use.

## Common mistakes

- **Using UIKit-flavored patterns.** `UIHostingController` wrapping, `UIViewRepresentable` for things SwiftUI can do natively.
- **Mixing observation models.** A view that takes both `@StateObject` and `@Observable` model is almost always wrong.
- **Sheet inside a sheet.** The agent will nest presentations. Specify the presentation strategy.
- **Hardcoded colors.** `.foregroundStyle(.blue)` instead of semantic colors (`.tint`, `.accentColor`, asset catalog).
- **Forgetting `EquatableView` / `Equatable` on models in long lists.** Performance bug the agent won't catch unless told.
- **Ignoring dynamic type and dark mode.** Defaults are usually fine but the agent will sometimes hardcode font sizes.

## Example prompt

```
Goal:
A user can review and edit their profile (display name, bio, avatar) and save
changes back to the server. The Save button is disabled until something
actually changes, and shows a spinner while saving.

Layout:
NavigationStack-rooted screen titled "Profile".
- Top: a centered avatar (88pt) with a small edit button overlapping the
  bottom-right that opens a PhotosPicker.
- Below: a Form with two sections:
  - Section "About": a TextField for display name, a TextEditor for bio
    (min 4 lines, max 8).
  - Section "Account": read-only rows for email and member-since.
- Toolbar: leading "Cancel" (dismiss), trailing "Save" (primary).

Constraints:
- iOS 17+, Swift 5.9.
- Use the @Observable macro. The view takes a `ProfileModel` via init.
- Navigation: this screen is presented as a sheet from the parent.
- PhotosPicker from PhotosUI. No third-party libraries.
- File: Features/Profile/ProfileEditView.swift. Do not create new files.
- Use semantic colors and SF Symbols. No hardcoded RGB.
- Include a #Preview block with a mock ProfileModel populated with sample data.

Edit pass:
Structure + state binding only. The save action calls
`await model.save()` which already exists; do not implement networking.
I'll add validation and error states next.
```

## Notes on previews and tests

If your project uses snapshot testing or has a strict preview convention (e.g., every view must have a `#Preview` showing light + dark + accessibility-extra-large), put that in `CLAUDE.md`. Don't repeat it on every prompt.
