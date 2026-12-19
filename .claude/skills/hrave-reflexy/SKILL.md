---
name: hrave-reflexy
description: Project knowledge, design principles and the working workflow for "Hravé reflexy na doma" — the Czech Expo app for parents doing short reflex-integration movement exercises with preschoolers. Use this for any feature, screen, UI or styling work in this repo (Dnes, přehrávač cvičení, kalendář, poznámky, knihovna cviků, průvodce reflexy, nastavení, přihlášení…), for questions about how the app should behave or look, for decisions about colors, texts or the program rules, and whenever the user says things like "udělej obrazovku", "naprogramuj", "uprav vzhled", "jak by to mělo fungovat" — even if they don't name the app.
---

# Hravé reflexy na doma

## What we're building (in one breath)

This is a calm Czech mobile app for **parents of children aged 4–6**. Each day, parent and
child do a short program of **4 movement exercises** that support the integration of
primary reflexes. The child watches the exercise video and the parent operates the app.
The program is a fixed sequence of series. A series is a set of (usually 4) exercises done
for about 30 days; the parent moves to the next series themselves (brief section 4). There
is no rest screen: the breaks are in the videos.
It should feel like a **quality tool for parents and a calm shared ritual**, not a clinic.

**We build in phases** (section 2 of the brief):

- **Phase 1 (now)** is the basic app, running locally on the device with **no backend, no
  login and no gamification**.
- **Phase 2 (later)** adds the backend, accounts/login and gamification.

Build phase 1, but don't paint phase 2 into a corner.

The full product brief, with screens, rules, data model and open questions, is in
`docs/PROJECT_BRIEF.md`. The visual tokens are in `docs/DESIGN.md`. Read the relevant part
before building. They are the source of truth, and this skill only explains how to work
with them.

## Principles that decide most questions

When something isn't specified, these decide it:

1. **Calm over exciting.** Use soft colors, generous space, few elements per screen and no
   loud animation. A tired parent at 6 pm with a wiggly kid should understand the screen
   instantly.
2. **No pressure; gamification comes later.** Missed days carry no guilt or penalties, and
   the calendar records only what actually happened.
   Gamification is planned for phase 2, so don't add points, badges or streaks now. Do keep
   progress data rich enough (records per exercise and per day, with dates) that it can be
   built on later.
3. **Not medical.** Don't add diagnoses, screening tests, symptom lists or promised
   outcomes. Exercise and guide texts are placeholders until a specialist supplies them,
   so don't invent clinical content.
4. **The parent operates and the child watches.** Use large touch targets, usable with one
   hand. In the player, the video is the hero: it fills the portrait screen and the controls
   hide while it plays and come back on a tap.
5. **Czech, warm, plain language, vykání.** Every visible string is Czech and addresses
   the parent formally („Vyberte si…", „Vítejte"). Mockup texts are often in tykání, so
   convert them.
   Never ask for or store any data about children. The only exception is the child profile
   (phase 2, switched via the avatar): a nickname and an avatar picture, nothing more.
   Phase 1 only prepares for it.
6. **Don't invent features.** Phase 1 has no accounts, child profiles, subscriptions or
   library filters. If something seems missing, ask; don't add it.

## Design: how to apply it

- `docs/DESIGN.md` gives the direction and the tokens: Nunito Sans, very rounded shapes
  (pill buttons, 32–48 px cards), an 8 px rhythm, soft layered surfaces instead of
  shadows, and a calm palette.
- **The palette is not final.** Every visual value lives in `constants/theme.js` (`colors`,
  `fonts`, `typography`, `spacing`, `radius`). Import it (`import { colors, fonts, spacing,
radius } from '../constants/theme'`) and reference values by semantic name
  (`colors.primary`, `colors.card`, `spacing.lg`, `radius.pill`). Don't put raw hex values
  in new code. Older screens still have hardcoded hex values; leave them unless the user
  asks for a cleanup.
- Nunito Sans is loaded in `app/_layout.jsx` in the 400, 500, 600 and 700 weights (plus
  800, used only for the big „Hotovo" title), so every `fonts` and `typography` token
  works. Write fonts as tokens (`fonts.bold`), never as a name like `'NunitoSans_700Bold'`.
- Extract shared components (`components/PrimaryButton.jsx`, `Card`, `Chip`,
  `ParentTip` …) the second time a pattern repeats, not before.
- Visual references and mockups, including the Stitch project, are **inspiration, not a
  spec**. Take the mood, hierarchy and good ideas, and design the actual screen for React
  Native and for the rules above. It's fine, and expected, to diverge.

## Screen conventions in this repo

The user set these while building the first screens. Follow them for new screens:

- **Header from the Stack.** `app/_layout.jsx` shows the native header; each screen's
  Czech title is set there in a `<Stack.Screen name=… options={{ title: … }} />`. Add a line
  for every new screen. `index` (welcome) has no header. The tabs share one header, set on
  the `(tabs)` screen: the **avatar** in `headerLeft` (`greySurface` circle with a `text`-colored Lucide `Heart`, not primary, so it doesn't look like the main button). The avatar is for
  switching between child profiles (one parent, several children, each with their own
  progress), not a way to Nastavení; for now it is a placeholder with no action. On the
  right, an `ellipsis-horizontal-outline` icon opens `/settings`.
- **Navigation is agreed and built:** the tab bar in `app/(tabs)/`, the tab header, the
  back arrow on detail screens and the headerless fullscreen player (`app/workout.jsx`,
  `headerShown: false`). See „Navigation and headers" and „Exercise player" in
  `docs/DESIGN.md`.
- **Page container:** give the root view
  `{ flex: 1, justifyContent: 'center', paddingHorizontal: 20 }`. Use a `ScrollView` for
  long text. A screen without a header (`index`, the player) starts under the status
  bar, so keep its first text clear of the clock and battery (the player uses
  `useSafeAreaInsets()` for this).
- **Will it fit a small phone (360×640)?** If a screen can be taller than that (calendar plus
  cards, a growing text field), wrap it: `ThemedView` (`styles.screen = { flex: 1 }`) →
  `ScrollView contentContainerStyle={styles.container}` with `paddingHorizontal: 20,
paddingBottom: 24` and no `flex: 1` (otherwise nothing scrolls). Otherwise buttons end up
  under the tab bar.
- **Text fields and the keyboard:** a field in a tab `ScrollView` (the notes cards) gets
  scrolled above the keyboard by Android; keep the default `keyboardShouldPersistTaps`
  there, so the first tap elsewhere only closes the keyboard and the field's `onBlur`
  saves. In a `BottomSheet` (the notes panel) use `keyboardShouldPersistTaps="handled"`
  so its buttons work while typing, and end an edit by hand where needed. Call
  `useBlurOnKeyboardHide()` (`hooks/`) on screens whose fields save in `onBlur`: the
  Android back button hides the keyboard but keeps the cursor.
- **Themed components** in `components/ui/` (the user made them; use them on every screen):
  - `ThemedView` instead of the root `View`; it sets `palette.background`. A long screen
    keeps its `ScrollView`.
  - `ThemedText` instead of `Text`. It sets the default size (`typography.bodyMd`, 15/22),
    font and color: `title={true}` gives `fonts.bold` and `palette.text` (titles,
    subtitles, card titles), without it `fonts.regular` and `palette.textAlt` (body
    text). The screen's `style` comes last and wins. Don't repeat these colors in styles. Text on a primary button keeps
    `color: palette.onPrimary` in its style, which overrides the default.
  - `ThemedLogo` for the logo (light or dark image); give it a size via `style`.
  - `Spacer` (`height`, default 40) for vertical gaps where the user uses it (the welcome
    screen). Don't add a `margin` on top of a `Spacer` for the same gap. With `flex` (and
    an optional `minHeight`) it is a flexible gap that shares the free room: `done.jsx`
    places the celebration and the button with `Spacer flex` 4 : 1 : 2, so the layout looks
    the same on small and big phones. Prefer this to large fixed paddings.
  - `ThemedCard` (`palette.card`, `radius.card`, `spacing.lg` padding) for large cards. The
    small library tiles don't use it: they have their own radius and border and one is a
    `Pressable`.
  - `ThemedButton` (`title`, `icon`, `variant`: primary, secondary, encouragement;
    `disabled`; optional `count`, a number in a light circle on the right, primary only).
    It has a `Pressable` inside, so it goes straight into `<Link href=… asChild>`.
  - Notes pieces: `NoteRow` (one note: checkbox, text, bin, edit in place; the screen
    passes `isEditing` and the `on…` callbacks), `NoteField` (the pill field with a plus
    for a new note, used in the panel and the tab cards), `NotesSheet` (the notes panel
    in „Kalendář"). Change the note look here, not in the screens.
  - Import them under a `//themed components` comment, as in `app/index.jsx`.
- **Smart screens, dumb components.** The screen file in `app/` is the "smart" part: it
  holds the state (`useState`), loads and saves records through `storage/records.js`
  (`useFocusEffect` in tabs, `useEffect` in detail screens), sorts and filters, and decides
  what to show (empty state, loading). Components in `components/` are "dumb": they only
  draw what they get in props.
  - A component never imports `storage/records.js` and has no `useState`/`useEffect` for
    data. If it needs data, the screen loads it and passes it in a prop.
  - Allowed in a component: `useColors()` (theme), a `Link`/`Pressable` that it always
    has, UI-only state (the selected chip in `NotesSheet`, the draft text in `NoteRow`),
    and props such as `onPress`, `disabled` or `variant`. The screen decides what
    happens on press: `NoteRow` only calls `onToggle` / `onDelete`, the screen saves.
  - The screen prepares texts and values; the component just shows them. Example:
    `calendar.jsx` formats the date and passes it as `dateLabel` to `NotesSheet`.
  - Keep it simple: the screen itself is the smart component. Don't add separate
    `*Container` files or wrappers around screens.
  - When a screen grows long, move self-contained UI pieces into a dumb component in
    `components/`.
  - **Logic that can be reused goes into a hook** in `hooks/` (a `use…` function that
    returns values and actions and draws nothing), not into a smart component. The user
    chose this on 2026-11-02 for the player. A hook never calls `router` or
    `storage/records.js` itself: the screen passes in what should happen, as a callback
    (`useExercisePlayer(profile.videos, () => router.replace('/done'))`, with the video
    list of the chosen profile from `useProfile()`). The screen calls the
    hook and passes its values to dumb components as props: data flows down, taps come
    back up through `on…` props.
  - The player is the example: `app/workout.jsx` (video, back arrow, which videos, where
    to go after the last one) → `hooks/useExercisePlayer.js` (index, playing, pausing,
    skipping, auto-hide; returns `player`, `index`, `progress`, `isPlaying`,
    `controlsVisible`, `showControls`, `restart`, `togglePlay`, `goNext`) →
    `components/workout/PlayerControls.jsx` (the glass capsule: segments and three buttons).
- **Page title** is `ThemedText` with `title={true}` and the style
  `{ ...typography.headlineLg, alignSelf: 'flex-start' }` (bold, 26/34, aligned left).
  Use a whole `typography` token rather than a bare `fontSize`: `ThemedText` defaults to
  `bodyMd` (line height 22), so a bigger `fontSize` without its `lineHeight` gets clipped
  (Č, Ř, Ž on Android). If no token fits, set `lineHeight` together with `fontSize`.
- **Screen container:** `paddingHorizontal: spacing.screen`.
- **Colors:** get the palette with `useColors()` from `constants/theme.js` (light or dark,
  by the phone's setting) and build styles inside the component:
  `const styles = getStyles(useColors())` with `const getStyles = (palette) => StyleSheet.create({…})`.
  When the styles need no palette value (the themed components already set the colors),
  use a plain `const styles = StyleSheet.create({…})` below the component.
- **Going back:** the header back arrow (set up in `app/_layout.jsx`, on every detail screen
  outside the tabs) is the only way back. Don't add „Zpět" links to the page body.
- **Buttons that navigate:** `ThemedButton` goes inside `<Link href=… asChild>`. A
  `Pressable` with its own pressed style (a card, an icon) uses
  `onPress={() => router.push(…)}` instead: `Link asChild` merges the child's `style` as an
  object, so a style function (`({ pressed }) => …`) is silently dropped and the pressed
  state never shows. A card that opens something is `Pressable` → `ThemedCard`.
- **Pressed state:** a `Pressable` gets `style={({ pressed }) => [styles.x, pressed && styles.pressed]}`
  with `pressed: { opacity: 0.7 }` in its styles. `ThemedButton` has its own (scale).
- **Detail screens go in a folder** together with their list screen: `app/library/index.jsx` is the
  list and `app/library/starfish.jsx` is a detail at `/library/starfish`. When the list is a
  tab, the detail folder sits at the top level (outside `(tabs)`, so it has no tab bar).
  Register each detail in `app/_layout.jsx` (`<Stack.Screen name="library/starfish" …>`).
  A dynamic screen (`[id].jsx`) reads its param with `useLocalSearchParams`. Short tasks
  (recording a day, writing notes) are sheets, not screens.
- **Every new screen needs a way in.** After creating one, ask where its link or button
  should go (usually the menu on `home`).
- **Current flow:** `index` (welcome, „Pokračovat") → `home` („Dnes" menu) → `workout`
  (after the last video) → `done` (celebration, „Hotovo" button with `dismissTo`) →
  `calendar`.

## Workflow for a feature or screen

1. **Understand:** find the screen or rule in `docs/PROJECT_BRIEF.md`. If it's missing or
   ambiguous, ask the user in Czech before coding. Briefly check what already exists in
   `app/`, `components/` and `constants/theme.js`.
2. **Plan small:** decide the route (top-level `app/`, short English file names such as
   `app/today.jsx`, `app/player.jsx`, `app/library/[id].jsx`), which components to reuse,
   and what data it needs. In phase 1, data lives on the device. Put the program and
   exercise content in `data/`, and read and write user records only through one small
   storage module, so phase 2 can swap it for a backend. Don't build auth or an API yet.
3. **Build:** use plain JSX, React Native and `StyleSheet.create` with theme values.
   React Native styles look like CSS but have no shorthands: `border: '1px solid …'` is
   silently ignored; write `borderWidth: 1` and `borderColor` (numbers, no `px`).
   Palette values go in the inline part of `style={[styles.x, { borderColor: palette.… }]}`,
   because a `StyleSheet.create` below the component can't see `palette`.
   - `SafeAreaView` from `react-native-safe-area-context`
   - `ScrollView` or `FlatList` for long content
   - `Pressable` with the pressed state (opacity 0.7, see above)
   - icons from `lucide-react-native` (outline, 2 px stroke; see „Icons" in
     `docs/DESIGN.md`), not `@expo/vector-icons`
   - new packages only via `npx expo install` (see `AGENTS.md`). `react-dom` is pinned to
     the same version as `react`; keep them equal, or npm fails with ERESOLVE.
4. **Check the rules:**
   - nothing from phase 2 has slipped in (login, gamification)
   - upcoming days don't look disabled
   - a day is complete only after all 4 exercises are done or skipped
   - the player keeps its position when paused or when info is opened
   - all text is Czech and uses vykání
   - no child data is collected
5. **Verify:** `npx expo export --platform android --output-dir <scratchpad>/android-export`
   must build. Web export doesn't work, because `react-native-web` isn't installed;
   don't install it without asking. There are no tests or lint yet. If the user wants to see it, use `npm run emulator` plus `npm run android` (or the
   `run` skill) and take a screenshot.
6. **Hand back:** summarize in Czech what was built, what is mocked and what is still
   open. Don't commit unless asked.

## Calendar and notes: in progress

The user builds „Kalendář" (`app/(tabs)/calendar.jsx`) and „Poznámky" herself, lesson by
lesson, to understand the code. One small change per message: show the snippet, give the
exact place as a clickable `file:line` link, say „změň řádek" vs. „přidej pod řádek"
clearly (a vague „přidej" once led to a duplicate import), and explain why. Going bottom-up
in a file keeps the line numbers valid. Don't quiz her on syntax. When she asks you to
finish something („udělal bys to"), do it and explain what changed.

**Built:**

- **Library:** `react-native-calendars` (Wix), plain JS, works in Expo Go. Chosen over
  `@marceloterreiro/flash-calendar`, which needs `@shopify/flash-list` and is built for
  infinite scrolling we don't need (one month plus ‹ › arrows).
- **Czech and Monday first:** `LocaleConfig` with hand-written Czech month and day names
  (kept by hand on purpose: easier to read than generating them) in
  `constants/calendarLocale.js`, imported once in `app/_layout.jsx` so every calendar is
  Czech; and `firstDay={1}`. The record window (`components/home/RecordSheet.jsx`) uses the
  same `<Calendar>` with `minDate`/`maxDate` for the 14 days.
- **Colors:** values from `useColors()` in `theme` (selected day `primary` with
  `onPrimary` text); no hex values.
- **Exercised days:** `markingType="custom"` with `customStyles.container`
  `backgroundColor: palette.mutedSurface` (soft green). This replaced the planned
  `dayComponent`; switch to `dayComponent` only when the note pencil icon needs it.
- **Selected-day panel:** the page is a `ScrollView`. A day card with the small date
  (`format(parseISO(selectedDate), 'd. MMMM', { locale: cs })`) and the bold status
  „Odcvičeno" (card fill `mutedSurface`, like the grid marker) or „Zatím bez záznamu". Below
  it, only on exercised days, the notes invitation card: „Přidat poznámku" (with the
  day's note count) opens `NotesSheet` for that day. The calendar doesn't list notes.
- **Data:** `storage/records.js` (exercise records `{ date, series }`:
  `getExerciseRecords`, `getCurrentSeriesRecords`, `getExercisedDates`,
  `addExerciseRecord`, `clearExerciseRecords`; notes: `getNotes`, `addNotes`,
  `toggleNoteDiscussed`, `updateNote`, `deleteNoteById`, `clearNotes`; AsyncStorage); `done.jsx` saves today on open (to be moved:
  after the workout the parent should land on the calendar, where an animation marks the
  day; decided 2026-11-07, built together with the calendar); the calendar
  loads days and notes in one `useFocusEffect` (`loadRecords`).

**Notes (built 2026-11-14/15, rules in `docs/PROJECT_BRIEF.md` „Notes"):** notes are the parent's private
points for the therapist, several per day, each with a label (an exercise or „Obecně").
Everything saves itself (no „Uložit"): `NoteField`'s plus or Enter adds, leaving a field
(`onBlur`) saves an edit or leftover text, empty text deletes. The „Poznámky" tab has one
collapsible card per label, writing and editing in place; the calendar's `NotesSheet`
does the same for one day with label chips. Ticking, editing and deleting change one note
in the state; only the load on focus re-sorts (unticked first), so nothing jumps from
under the finger. `done.jsx` has no note button: that screen is for the child.

**Still to do:** the pencil marker in the month grid (needs `dayComponent`; postponed),
whether the „Poznámky" tab keeps its „Přidat poznámku" button (open question), 🟡 items
from the last `mobile-ux-reviewer` run (placeholder color and the word „dnes" when editing
a past day, text hierarchy in cards: title and text are both 15 px). The manual record
„Zaznamenat cvičení" is built (`components/home/RecordSheet.jsx`, 2026-11-09). **Before
release:** delete `data/testData.js` and its uses in `storage/records.js` (test data in
code, every install would see it) and `components/DevButton.jsx` with its line in
`app/_layout.jsx`.

## Keeping the docs alive

When the user decides something (the final palette, tykání/vykání, a new rule, a dropped
screen), update `docs/PROJECT_BRIEF.md` or `docs/DESIGN.md` in the same change and remove
it from "Open questions". The docs are in English, and the conversation with the user is
in Czech. When writing larger doc changes, show the user a Czech summary first, then
write the English version.

## Stitch (only when asked)

The early mockups and the original design prompts live in Google Stitch (project
`1659365077091035402`). Only open it when the user explicitly asks to look at it or pull
something from it. For how to do that, including reading the original prompts through
Chrome, see `references/stitch.md`.
