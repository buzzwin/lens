# LENS for Flutter

Flutter has more "right ways" to do anything than most stacks. The agent will pick one — usually `setState` and a `StatefulWidget` — unless you tell it which pattern your project actually uses.

## How LENS maps

| Letter | What it means here |
|---|---|
| **L** | Widget tree skeleton. `Scaffold` regions (`appBar`, `body`, `bottomNavigationBar`, `floatingActionButton`). Layout widgets (`Column`, `Row`, `CustomScrollView`, `Slivers`). |
| **E** | Structure (widget tree + sample data) → state (Riverpod / Bloc / Provider / setState) → style (theme, text styles, spacing) → polish (animations, accessibility, RTL, large text). |
| **N** | Flutter / Dart version, state management library, navigation library, theming approach, file/folder layout, Material 3 vs Cupertino vs custom. |
| **S** | The user task. Drives default behavior of swipe-to-dismiss, pull-to-refresh, etc. |

## What "constraints" means here

- **Flutter and Dart versions.** Flutter 3.22+ defaults to Material 3, which changes nearly every visual default.
- **State management.** Riverpod (and which generation: `flutter_riverpod` v2 vs Riverpod 3 with code generation), Bloc, Provider, GetX, signals, plain `setState`. The mental models don't compose.
- **Navigation.** `Navigator 2.0`, `go_router`, `auto_route`, or vanilla `Navigator.push`.
- **Theming.** Material 3 dynamic color, custom `ThemeData`, `ThemeExtension` for design tokens. Whether dark mode is supported.
- **Folder layout.** Feature-first vs layer-first. The agent will assume layer-first unless told.
- **Code generation.** `freezed`, `json_serializable`, `riverpod_generator`. Whether to generate or hand-write models.
- **Platform targets.** iOS, Android, web, desktop. Mobile-only assumptions break web builds.

## What a good prompt should mention

1. **`Scaffold` skeleton.** "AppBar with title; body is a `CustomScrollView` with a `SliverAppBar` and `SliverList`."
2. **State source.** "Watch `pendingInvitationsProvider` (Riverpod). The screen is a `ConsumerWidget`."
3. **Routing context.** "Reachable from `/settings/invitations`. Uses `go_router`."
4. **Theme tokens.** "Use `Theme.of(context).colorScheme.surfaceContainer`. Don't hardcode colors."
5. **Async UI.** Loading, error, and data states — `AsyncValue.when` for Riverpod, equivalents elsewhere.
6. **File path.** `lib/features/team/invitations/invitations_screen.dart`.

## Common mistakes

- **`setState` everywhere.** The default the agent reaches for, and almost always wrong if your project uses Riverpod / Bloc.
- **Inline styles instead of theme.** `TextStyle(fontSize: 14, color: Colors.black87)` proliferates and breaks dark mode.
- **Forgetting `const` constructors.** Performance and lint cost. Tell the agent to prefer `const`.
- **Swipe / pull-to-refresh on the wrong widget.** Should be on the scroll view, not the screen root.
- **Ignoring web/desktop sizing.** Agents assume phone widths.
- **Unbounded `Column` inside a `Column`.** Classic Flutter render error the agent will produce if you ask for nested vertical layouts without slivers or `Expanded`.

## Example prompt

```
Goal:
A team admin sees pending invitations as a scrollable list, can pull to refresh,
and can resend or revoke an invite from a row's overflow menu.

Layout:
Scaffold:
- AppBar: title "Invitations".
- body: CustomScrollView with:
  - SliverAppBar (pinned: false, floating: true) with a "Filter" chip row.
  - SliverList of InvitationTile widgets.
  - When empty: a SliverFillRemaining with centered icon + "No pending invitations".
- floatingActionButton: extended FAB "Invite member" (existing dialog).
- Pull-to-refresh wraps the CustomScrollView via RefreshIndicator.

Constraints:
- Flutter 3.22+, Dart 3.4+. Material 3 (useMaterial3: true).
- State management: Riverpod 2 with code generation. Watch `pendingInvitationsProvider`
  (already exists, returns AsyncValue<List<Invitation>>).
- Navigation: go_router. Route already registered as `/settings/invitations`.
- Use freezed models from `lib/models/invitation.dart`. Do not regenerate them.
- File: lib/features/team/invitations/invitations_screen.dart. New widgets in
  the same file unless they exceed ~80 lines, then split to siblings.
- Theme tokens only — no hardcoded colors. Use SF Symbols equivalents from
  Material Symbols.
- Const constructors wherever possible.

Edit pass:
Structure + Riverpod wiring in one pass. Resend/revoke actions should call
existing methods on `invitationActionsProvider`. No animations, no skeleton
loaders yet — just AsyncValue.when with a CircularProgressIndicator placeholder.
I'll polish loading and animations next.
```

## Folder layout note

If your repo uses feature-first (`lib/features/<feature>/...`), say so. If layer-first (`lib/screens`, `lib/widgets`, `lib/services`), say so. The wrong default will leak into every prompt.
