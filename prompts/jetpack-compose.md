# LENS prompt template — Android with Jetpack Compose

```
Goal:
<What the user does on this screen and what success looks like. 1-2 sentences.>

Layout:
<Scaffold slots used (topBar / bottomBar / FAB / content).
Composable hierarchy (Column / LazyColumn / Box / etc.).
Insets and edge-to-edge behavior if applicable.>

Constraints:
- Compose BOM <2024.06.00+>, Kotlin <2.0+>, Material 3 only.
  Do not import androidx.compose.material.* (Material 2).
- State: collected from <ViewModel + StateFlow / mutableStateOf at root>.
  Use collectAsStateWithLifecycle. No business state in composables.
- Navigation: <androidx.navigation.compose / type-safe nav>. Route: <path>.
- DI: <Hilt / Koin / manual>.
- Module / file path: <e.g., feature/team/src/main/kotlin/.../InvitationsScreen.kt>.
- Edge-to-edge: <project convention — Modifier.systemBarsPadding(), etc.>.
- All user-facing text via stringResource. Strings in: <res/values/strings.xml prefix>.
- LazyColumn items must use stable keys.
- Prefer stable parameters; hoist lambdas where they cause recomposition.
- Include @Preview blocks: <which states>.
- No new dependencies.

Edit pass:
<"Structure + state collection" | "Wire actions to ViewModel"
 | "Theme + typography pass" | "Polish: animations, a11y, configuration changes">.
State what's coming next.
```

## Filled example

```
Goal:
A team admin sees pending invitations as a scrollable list, can pull to refresh,
and can resend or revoke an invite from a row's overflow menu.

Layout:
Scaffold (Material 3):
- topBar: TopAppBar (small) with title "Invitations" and back nav.
- floatingActionButton: ExtendedFloatingActionButton "Invite member"
  (existing onInviteClick callback).
- content: PullToRefreshBox wrapping a LazyColumn.
  - Each row: ListItem with headline (email), supporting (role + sent),
    trailing IconButton opening a DropdownMenu with "Resend", "Revoke".
  - Empty state inside the LazyColumn as a single item: centered Column
    with "No pending invitations" + secondary CTA.

Constraints:
- Compose BOM 2024.06.00, Kotlin 2.0, Material 3 only.
- State: collect uiState from InvitationsViewModel (Hilt) via
  collectAsStateWithLifecycle. No business state in the composable.
- Navigation: androidx.navigation.compose, type-safe nav. Route: InvitationsRoute (registered).
- File: feature/team/src/main/kotlin/.../InvitationsScreen.kt.
- Edge-to-edge: apply consumeWindowInsets + systemBarsPadding per
  feature/home/HomeScreen.kt convention.
- All user-facing text via stringResource (existing keys: invitations_*).
- LazyColumn keys = invitation.id.
- Include @Preview "Populated" (two sample invitations) and @Preview "Empty".
- No new dependencies.

Edit pass:
Structure + state collection + actions wired to viewModel.onResend(id) /
onRevoke(id). No animations beyond Material defaults. No error snackbars yet.
I'll add error handling and skeleton loading next.
```

See [`docs/stack-guides/jetpack-compose.md`](../docs/stack-guides/jetpack-compose.md) for the full guide.
