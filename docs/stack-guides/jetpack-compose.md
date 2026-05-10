# LENS for Android with Jetpack Compose

Compose moves fast. Library defaults change between BOMs, Material 3 is now the baseline, and the agent's training data is biased toward older patterns. Pin versions and patterns aggressively.

## How LENS maps

| Letter | What it means here |
|---|---|
| **L** | Composable hierarchy. `Scaffold` slots (`topBar`, `bottomBar`, `floatingActionButton`, content). Layout composables (`Column`, `Row`, `LazyColumn`, `Box`, `ConstraintLayout`). |
| **E** | Structure (composables + sample state) → state (`StateFlow`, `mutableStateOf`, hoisting boundaries) → style (Material 3 theme, typography, spacing) → polish (animations, accessibility, configuration changes, large fonts). |
| **N** | Compose BOM, Kotlin version, Material version, navigation library, DI, state-hoisting conventions, target file. |
| **S** | The user task — affects defaults like ripple feedback, focus order, IME behavior. |

## What "constraints" means here

- **Compose BOM and Kotlin version.** The BOM (e.g., `2024.06.00`) determines compatible artifact versions. Pin it.
- **Material version.** Material 3 is the modern default. The agent will sometimes import Material 2 (`androidx.compose.material.*`) — explicitly say Material 3 (`androidx.compose.material3.*`).
- **Navigation.** `androidx.navigation.compose`, type-safe nav (Compose 1.7+), or a custom navigator. Decide and state it.
- **State holders.** `ViewModel` + `StateFlow`, plain `remember { mutableStateOf(...) }`, Molecule, Circuit, etc. Compose works with all of them.
- **DI.** Hilt is most common. If the project uses Koin or manual injection, say so.
- **Previews.** `@Preview` annotations, `@PreviewParameter`, light/dark, multi-device previews.
- **Module structure.** `:app`, `:core:ui`, `:feature:<x>`. Where the new file goes.
- **Edge-to-edge / status bar.** Compose 1.7+ defaults to edge-to-edge on API 35+. Specify insets handling.

## What a good prompt should mention

1. **The composable signature.** Parameters, hoisted state, callbacks.
2. **State source.** "Reads `uiState: InvitationsUiState` collected from a `StateFlow` in `InvitationsViewModel`."
3. **Scaffold slots.** Which slots are used, which aren't.
4. **List type.** `LazyColumn` vs `Column` (default to `LazyColumn` for any list >5 rows).
5. **Insets.** "Apply `Modifier.systemBarsPadding()` at the screen root" or whatever convention you use.
6. **Preview.** Whether to include one and what state to show.

## Common mistakes

- **Material 2 imports.** Easy to miss in review. Say "Material 3 only".
- **State in the view layer.** Holding business state in `remember { mutableStateOf(...) }` instead of the ViewModel.
- **Recomposition pitfalls.** Lambdas allocated in body, unstable parameters, missing `@Stable`. Say "prefer stable parameters; hoist lambdas where possible".
- **`Modifier` ordering.** The order matters and the agent will sometimes get it wrong. If you care, specify.
- **Forgetting `LazyColumn` keys.** Every `items()` should have a `key`. Say so.
- **Navigation arg types.** String args everywhere instead of type-safe nav. State your project's preference.

## Example prompt

```
Goal:
A team admin sees pending invitations as a scrollable list, can pull to refresh,
and can resend or revoke an invite from a row's overflow menu.

Layout:
Scaffold (Material 3):
- topBar: TopAppBar (small) with title "Invitations" and back nav.
- floatingActionButton: ExtendedFloatingActionButton "Invite member"
  (calls existing onInviteClick callback).
- content: a PullToRefreshBox wrapping a LazyColumn.
  - Each row: a ListItem with headline (email), supporting (role + sent),
    trailing IconButton (more_vert) opening a DropdownMenu with "Resend"
    and "Revoke".
  - Empty state: a centered Column ("No pending invitations" + a small
    secondary button "Invite your first teammate") inside the LazyColumn
    via a single item { ... }.

Constraints:
- Compose BOM 2024.06.00, Kotlin 2.0, Material 3 only.
- Navigation: androidx.navigation.compose, type-safe nav. Route is
  `InvitationsRoute` (already declared).
- State: collect `uiState: InvitationsUiState` from `InvitationsViewModel`
  (Hilt-injected) via `collectAsStateWithLifecycle()`. Do not hold
  business state in the composable.
- File: feature/team/src/main/kotlin/.../InvitationsScreen.kt.
- Edge-to-edge: apply `Modifier.consumeWindowInsets(...)` and
  `.systemBarsPadding()` per existing convention in `feature/home/HomeScreen.kt`.
- Use stringResource for all user-facing text. Strings already in `res/values/strings.xml`
  under `invitations_*`.
- LazyColumn items must have stable keys (use invitation.id).
- Include a `@Preview` showing a non-empty list with two sample invitations,
  and a second `@Preview(name = "Empty")` showing the empty state.

Edit pass:
Structure + state collection + actions wired to viewModel.onResend(id) /
onRevoke(id). No animations beyond Material defaults. I'll add error
snackbars and skeleton loading next.
```

## Module placement

If your project is multi-module, name the module. The agent will default to dropping new files in `:app` if you don't, which is rarely right.
