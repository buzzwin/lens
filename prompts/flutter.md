# LENS prompt template — Flutter

```
Goal:
<What the user does on this screen and what success looks like. 1-2 sentences.>

Layout:
<Scaffold slots used. Body widget tree (Column / CustomScrollView / etc.).
AppBar / FAB / bottom sheet placements. Pull-to-refresh / swipe behaviors.>

Constraints:
- Flutter <3.22+>, Dart <3.4+>. Material 3 (useMaterial3: true).
- State management: <Riverpod 2 with code gen / Bloc / Provider / setState>.
- Navigation: <go_router / auto_route / Navigator 2.0>. Route: <path>.
- Models: <freezed + json_serializable / hand-rolled>. Do not regenerate.
- Folder layout: <feature-first / layer-first>. New file path: <path>.
- Theme tokens only. No hardcoded colors. Use Theme.of(context).colorScheme.*.
- Use stringResource equivalent (l10n) for user-facing text if project is localized.
- Const constructors wherever possible.
- Web/desktop: <support / mobile only>. Specify width breakpoints if multi-platform.
- No new dependencies.

Edit pass:
<"Structure + sample state" | "Wire providers + actions"
 | "Theme tokens + spacing pass" | "Polish: animations, a11y, l10n">.
State what's coming next.
```

## Filled example

```
Goal:
A team admin sees pending invitations as a scrollable list, can pull to refresh,
and can resend or revoke an invite from a row's overflow menu.

Layout:
Scaffold:
- AppBar: title "Invitations".
- body: RefreshIndicator wrapping a CustomScrollView with:
  - SliverList of InvitationTile widgets.
  - When empty: SliverFillRemaining with centered icon + "No pending invitations".
- floatingActionButton: ExtendedFloatingActionButton "Invite member"
  (calls existing onInviteTap callback).

Constraints:
- Flutter 3.22+, Dart 3.4+. Material 3.
- Riverpod 2 with code generation. Watch `pendingInvitationsProvider`
  (returns AsyncValue<List<Invitation>>). Use AsyncValue.when.
- Navigation: go_router. Route already registered at `/settings/invitations`.
- Models: freezed `Invitation` from `lib/models/invitation.dart`. Do not regenerate.
- File: lib/features/team/invitations/invitations_screen.dart.
- New widgets in same file unless they exceed ~80 lines, then split to siblings.
- Theme tokens only. No hardcoded colors.
- Const constructors where possible. Provide ValueKey for list rows.
- No new dependencies.

Edit pass:
Structure + Riverpod wiring in one pass. Resend/revoke actions call
existing methods on `invitationActionsProvider`. AsyncValue.when with a
CircularProgressIndicator for loading. No animations or skeletons yet.
I'll polish loading states and animations next.
```

See [`docs/stack-guides/flutter.md`](../docs/stack-guides/flutter.md) for the full guide.
