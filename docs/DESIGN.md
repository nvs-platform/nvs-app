# Design — Hravé reflexy na doma

Visual direction for the app. Product rules are in [PROJECT_BRIEF.md](PROJECT_BRIEF.md).

The starting values come from the Stitch design system "Playful Reflexes Home System".
Stitch is inspiration, so the direction below matters more than matching any mockup.

## Direction

- Calm, warm, natural and minimalist, with a subtle Montessori feel. Think soft organic
  shapes and wooden toys, not a clinic and not a game.
- Trustworthy and clear for parents, friendly and safe for children aged 4–6.
- Use generous whitespace and simple screens a busy parent understands at a glance. The
  parent often holds the phone in one hand while guiding the child with the other.
- **Avoid:** clutter, many colors, decorative bubbles, strong gradients, heavy shadows,
  mascots, loud animations and checkmarks everywhere.
- Gamification comes in phase 2. When it's designed, it should keep this calm tone.
- Illustrations are subtle, soft and hand-drawn, in palette tones, and used only where
  they help.

## Colors — ⚠️ NOT FINAL

The palette is still being decided. Use the tokens below as working values, keep all
colors in one theme file, and never hardcode hex values in components.

**Current working palette** (Stitch design system):

| Role          | Value                 | Use                                                         |
| ------------- | --------------------- | ----------------------------------------------------------- |
| Primary       | `#1E7F96` (deep teal) | primary buttons, active controls, progress, timer fill      |
| Secondary     | `#788A6D` (sage)      | info badges, tags, secondary states, active chips           |
| Tertiary      | `#E9B69A` (apricot)   | encouragement, completion, gentle highlights                |
| Background    | `#FFFFFF` (white)     | screen background, the same on every screen                 |
| Card          | `#FFFDF8`             | cards and raised surfaces                                   |
| Muted surface | `#E8EDE3`             | tracks, segmented controls, tip callouts, secondary buttons |
| Beige         | `#E8E1D5`             | inactive chips, recessed or completed items                 |
| Text          | `#303F49` / `#42483E` | body text and icons. Never use pure black.                  |
| Error         | `#BA1A1A`             | errors                                                      |

**Alternatives explored in the prompts:**

- **E — azure and mandarin:** background `#FFF9F0`, azure `#35AFCB`, mandarin `#F28B55`,
  soft yellow `#F5D875`, text `#303F49`. The feel is fresh, positive, warm and playful.
- **G — azure, navy and lime:** background `#F5FAF9`, azure `#25A8C7`, navy `#315B78`,
  lime `#C8D96B`, text `#273B49`. The feel is fresh, modern and a bit sportier.
- **Sage-led:** sage `#788A6D` as the primary color, with `#E8EDE3`, `#E9B69A`, `#E8E1D5`
  and text `#42483E`. The first brief said _not_ to use sage as the main color, but the
  later screens did. The current mix uses cyan as primary and sage as secondary.

Whatever palette wins, the colors must keep good contrast (body text at least WCAG AA).

## Typography

- **Nunito Sans** only: rounded, friendly, with full Czech diacritics.
  In Expo, load it with `@expo-google-fonts/nunito-sans`.
- Type scale (size/line height in px, then weight):

| Token       | Size / line | Weight | Note                                                |
| ----------- | ----------- | ------ | --------------------------------------------------- |
| display-lg  | 34/42       | 800    | completion and openers only; letter-spacing −0.02em |
| headline-lg | 26/34       | 700    |                                                     |
| headline-md | 22/28       | 700    |                                                     |
| headline-sm | 19/26       | 600    |                                                     |
| body-lg     | 17/26       | 400    |                                                     |
| body-md     | 15/22       | 400    |                                                     |
| body-sm     | 13/18       | 500    |                                                     |
| label-lg    | 15/20       | 700    | buttons                                             |
| label-md    | 13/16       | 600    |                                                     |
| label-sm    | 11/14       | 600    |                                                     |

- Body text stays at regular weight (400). Headings and step titles use 600–700.

## Spacing and layout

- Base rhythm of 8 px. Tokens: 2xs 4, xs 8, sm 12, md 16, lg 24, xl 32, 2xl 48.
- Screen side margin is 20 px on phones (token `spacing.screen`) and 32 px on tablets.
- Tab screens whose content starts with a page title (Poznámky, Průvodce) have
  32 px (`xl`) above the title, so it doesn't sit on the header. Domů and Kalendář are
  laid out differently and keep 24 px.
- Everything pressable dims to 70 % opacity while the finger is down (buttons scale
  instead, see below). Gutter is 16 px on phones
  and 24 px on tablets.
- Around illustrations and step instructions, lean toward `xl` (32 px).
- Touch targets are large. The primary button is at least 56 px tall.

## Shapes

- Very rounded with no sharp corners.
- Cards and panels use a 32 px radius; large routine cards use 48 px.
- Buttons, inputs, chips and badges are full pills (radius 9999).
- Smaller elements use 8 px (sm) or 16 px (default).

## Depth

- Show depth through layered surface tones (background → card → muted surface), not
  heavy shadows.
- Floating controls and key cards may use a soft shadow:
  `0 8px 24px -4px rgba(48,63,73,0.06), 0 2px 6px -1px rgba(48,63,73,0.03)`.
- Separate elements with 1 px hairline borders, for example
  `rgba(120,138,109,0.15)`, instead of dark dividers.

## Navigation and headers

Agreed with the user. Built: the tab bar, the shared tab header (avatar and three dots),
profile switching on the avatar, the back arrow on detail screens, and the headerless exercise player.

- **Bottom tab bar** as the main navigation (Domů · Kalendář · Poznámky · Průvodce).
  The exercise library is not a tab; it opens from „Průvodce". The „Profil" tab was
  removed on 2026-11-15: it was meant for the therapist, who comes in phase 2, so it would
  stay an empty screen until then.
- **The tab bar is a floating rounded bar** (agreed 2026-11-15; changed 2026-11-20 from a
  pill to rounded corners and smaller, standard sizes). Built 2026-11-20 in
  `app/(tabs)/_layout.jsx`, styles `getTabBarStyle` and `getTabBarShapeStyle` in
  `constants/theme.js`. Each tab is `components/ui/TabBarButton.jsx` (icon, label and the
  animation, core `Animated`, built 2026-11-22):
  - 24 px corners (`radius.default + spacing.xs`, the same as the series card on Home,
    so they match). It floats above the bottom edge with `spacing.screen` (20) on the
    sides and 8 px (`spacing.xs`) above the system navigation bar / home indicator (safe
    area; floating bars usually keep 8–16, so a thumb doesn't hit the system gesture).
    White fill (token `tabBar`; changed 2026-11-20 from `card`, which looked yellowish)
    and a 1 px border (token `tabBarBorder`, the same as `hairline` in light mode).
    Colors only from `constants/theme.js`.
  - **Shadow: stronger than the header's on purpose** (agreed 2026-11-22). The bar is
    white on a white screen, so the shadow is what sets it apart: `palette.shadow`, 4 px
    down, 12 px blur (Android `elevation: 4`). That is more than the soft shadow in
    „Depth" and more than the header above the tabs.
  - **Dark mode** (set 2026-11-22, seen on the emulator): the bar has the `card` color
    (`tabBar` #262A27, a step lighter than the screen) and a clearer border
    (`tabBarBorder`, white 15 %), because a black shadow can't be seen on a dark screen.
  - **See-through strip behind the bar** (agreed on a mockup 2026-11-20): over the whole
    width, from the bar's top edge down to the bottom of the screen, `overlay` (white
    70 %). Content that scrolls under it (e.g. note text) turns pale, so it doesn't cut
    sharply against the bar, but the parent still sees the page goes on. No blur: it
    would need `expo-blur`, blur on Android is experimental, and on such a thin strip it
    adds little.
  - **Size:** the bar is 64 px tall, icons are 24 px, each tab can be tapped over the
    bar's whole height. No square, circle or background behind the icons; they sit
    straight on the bar.
  - **Inactive tabs:** only the icon in `textAlt`, centred vertically in the bar, no
    label. Every tab keeps its name as `tabBarAccessibilityLabel`, so a screen reader still
    reads all of them.
  - **Active tab:** the icon in `primary` sits a bit higher, and its label
    (`labelTab`, 12 px, `primary`, one line) is under it.
  - **Pressed:** the tab gets lighter (opacity 0.7), like other buttons.
  - **Animation when a tab is tapped** (a smooth glide, chosen on a mockup 2026-11-22;
    a hop of the icon was tried first and felt too strong even when toned down):
    - The icon glides 8 px up to its place, quick at the start and slowing down softly
      at the end (0.3 s, easing `Easing.bezier(0.2, 0, 0, 1)`). No hop, no growing, no
      bounce.
    - The label slides up 6 px from below and fades in at the same time.
    - The tab that was active before goes back the same way: its icon glides down to
      the centre and its label slides down and fades out.
    - Nothing moves when the tab bar first appears.
    - Tapping the tab that is already active does nothing.
    - With motion turned off in the phone settings (reduce motion), the tab changes at
      once, without the glide (the same as the note field).
  - The strip with the bar lies over the screen (`position: 'absolute'`), so the content
    scrolls under it. Every tab screen scrolls and adds `getTabBarSpace(insets.bottom)` to
    its bottom padding (Domů, Kalendář, Průvodce), so its last row can come out from under
    the bar, also with a big system font. Poznámky have a bigger bottom padding anyway
    (about 40 % of the screen, for the keyboard).
  - It still hides while the keyboard is open (`tabBarHideOnKeyboard`).
- **Top-level screens** (the tabs) have no back arrow. The header has the **avatar on the
  left** and a three-dots icon on the right that opens Nastavení. The avatar is the chosen
  profile's animal from the avatar set (36 px, shown with `expo-image`), e.g. the cat
  (`assets/img/avatar-cat.svg`): an amber circle with a thin amber ring, so it doesn't
  fade into the white header (agreed 2026-11-07). The avatar is for **switching between
  child profiles** (one parent, several children), not a way to Nastavení. Next to it the
  chosen profile's nickname is the header title.
  - **Profile switching (agreed 2026-11-30 on an interactive mockup, built 2026-12-19 in
    `components/profile/ProfileSwitcher.jsx`):**
    a tap on the avatar slides a **card out from under the avatar** (`card` fill, about
    200 px wide, radius 20, soft shadow). It grows from the avatar (scale about 0.9 → 1
    and a few pixels down, about 250 ms, a small springy settle at the end) and the rows
    fade in a moment after it. The card lists **only the other profiles** (the chosen
    one is in the header): each row is the avatar (36 px) with the nickname next to it,
    at least 48 px tall. The rest of the screen dims slightly; a tap outside the card
    closes it. Picking a profile closes the card and the header and the tabs switch to
    that profile. With reduce motion on, the card just appears, without sliding.
    - Built as a transparent `Modal`; the card is placed under the avatar with
      `measureInWindow`. The dim layer is the `scrim` color (light: `text` 18 %, dark:
      black 45 %). The card has a `hairline` border, so it stands out in dark mode,
      where the shadow can't be seen. Its radius 20 is written by hand (no token).
    - A tap on the avatar first hides the keyboard, so a note being written is saved to
      the profile it was written for.
    - Not checked on a phone yet: on Android the card should sit right under the avatar.
  - **Avatars:** the cat (Miuška) and the owl (Tester, `assets/img/avatar-owl.svg`):
    the same style, a soft circle with a thin ring and a simple figure; the owl in sage
    green (`#E8EDE3` / `#788A6D`) so the two are told apart at a glance.
- **Detail screens** (exercise detail, one note, a guide chapter) get the standard back
  arrow on the left of the header. The bottom „Zpět" links go away.
- **Exercise player** has no header: the video fills the whole screen and the controls
  float over it in glass — a round back arrow at the top and one capsule at the bottom
  (see „Exercise player" below).
- **Overflow menu** (`⋮` on Android, `⋯` on iOS) only when a screen has 2+ secondary
  actions. No empty menu „just in case".

## Components

- **Primary button:** pill shape, at least 56 px tall, primary fill, white `label-lg` text,
  soft tinted shadow. Scales to 0.98 when pressed.
- **Secondary button:** pill shape, muted surface fill, dark text, hairline border, no
  shadow.
- **Encouragement button:** apricot fill with dark text. Use it only for completion
  moments.
- **Danger button** (`variant="danger"`, added 2026-12-02, softened 2026-12-03): a
  pale red `errorSurface` fill, a 1.5 px `errorBorder` border and `error` text, no
  shadow. Only for an action that can't be undone („Smazat" data). Not a full red
  fill: that was the loudest thing in Nastavení and didn't fit the calm look.
- **Outline button** (`variant="outline"`): transparent fill, `text` color, a 1.5 px
  `fieldBorder` border (grey, chosen over the sage `secondary` on 2026-12-02). The safe
  second choice next to a danger button („Zrušit").
- **Chips:** pill shape, 36 px tall, icon plus label. Inactive chips are beige; active
  chips are sage with white text.
- **Home „Dnes" card:** `greySurface` fill (ready state), 32 px radius, `lg` padding. Heading „Dnes" with a
  calendar-plus icon on the right (Lucide `CalendarPlus`, `text` color, in a 36 px muted
  surface circle with a hairline border; touch area at least 44 px; accessibility label
  „Zaznamenat cvičení"), then the day line in body text, then the full-width primary
  button „Cvičíme dnes". It stays the strongest element on Home.
  **Done state** (today exercised): the card keeps exactly the same height, so the series
  card below doesn't jump. The card switches to the card fill (`card`, cream) with a 1 px
  `beige` border, as in the agreed mockup; the content is centred both ways: a
  56 px soft green circle (`mutedSurface`, the calendar's „odcvičeno" green) with a 30 px
  Lucide `Check` in `text` color and 12 px below it, then „Dnes máte hotovo"
  (`headlineMd`, 22 px, the same as the „Dnes" heading) and right under it (2 px)
  „Další cvičení série na vás počká." in `bodyMd` (15 px). No heading, no button, no calendar-plus icon (it moves
  to the next free series row).
- **Home series card:** white (background color, not tinted, so it doesn't blend with the
  rows), hairline border. The heading „Série 1" (`headlineSm`, 19 px) with a
  primary-colored text link „Vaše cesta ›" on the right sits **inside the card**, above
  the rows (changed 2026-11-08), 24 px from the card's top and left edges like „Dnes", so
  it lines up with the row text. Below, 7 slim rows (40–64 px tall, sharing the free
  space, 16 px radius, 4 px apart, no thumbnails), labelled by the **order of exercises**
  („1. cvičení", „2. cvičení", …), not by days. Only one week shows at a time: the week of
  the next free exercise (rows 1–7, then 8–14, …), with no week label and no way to look
  back (agreed 2026-11-09; „Kalendář" shows the history). Row states: done = white
  (`background`) with a 1 px `beige` border and „odcvičeno"; today = `mutedSurface` with a
  1 px `secondarySoft` border and „dnes"; upcoming = `pinkSurface` with dark text, never
  shown as disabled. **Once today is done**, the next free row stays pink and gets the
  calendar-plus icon on the right (28 px circle, `pinkSurface` fill, 1 px `tertiary`
  border, 16 px icon); the whole row is tappable and opens the record window. The icon is
  the same as in the „Dnes" card, but the circle takes the colors of the row it sits in,
  because it is a secondary button there (decided 2026-11-09).
- **Journey screen („Vaše cesta", agreed 2026-12-19, not built yet):** the white
  `background` like every screen (tinted backgrounds were tried and dropped). „Série 1"
  and the line „12. cvičení z 30", then one winding path from top to bottom: circles
  joined by a dotted `beige` line. The sizes come from the mockup, to be checked on a
  phone.
  - **Circles:** done = 32 px, `secondarySoft` with a `Check` in `text` (the full
    `secondary` looked too heavy in a whole row of circles); today = 40 px, `primary` with
    the number in `onPrimary`, a pale ring around it and „dnes" in `primary` beside it;
    upcoming = 32 px, `pinkSurface` with the number in `text`, never shown as disabled.
    Today is blue here, while Home has it green, so it stands out among the green
    circles.
  - **Plant:** drawn in SVG beside the path, on the side with more space, with a small
    label under it („1. týden", …, „konec série"). Stages: a whole brown seed lying on a
    little mound of soil, with no leaves yet; a sprout with two leaves; a small plant with
    more leaves; a rounded shrub with a few apricot flowers; and at the end a bigger tree
    with a trunk, one soft crown and apricot flowers. Leaves in sage tones, flowers in
    apricot. A stage that is still to come has the same shape in pale colors.
- **Sheets (one look for every short task):** a short task after which the parent goes
  back to where they were (recording a day, later the notes panel) opens as a window that
  slides up from the bottom, never as a jump to another tab. Every sheet looks the same: a
  small grab handle at the top, the question as the title (`headlineMd`), an optional
  one-line hint in `bodySm`, the content, and at the bottom the full-width primary button
  with a plain „Zrušit" text button under it (at least 48 px tall). Agreed 2026-11-09.
  Exception: the notes panel saves itself and has a close cross instead (see
  „Notes panel").
  Built with `BottomSheet` from `@expo/ui/community/bottom-sheet`: a native sheet with
  the system grab handle, a dimmed background, pull-down, tap-outside and back-button
  dismiss; the sheet is as tall as its content and keeps the bottom safe-area inset.
  (Expo Router's `presentation: 'formSheet'` opened on Android in Expo Go but was never
  drawn, so it isn't used.)
  Not sheets: the Nastavení rows (Zpětná vazba, Vzhled, Smazat data, O aplikaci) open their
  own screens that slide in from the right (changed 2026-12-03, see „Settings screens").
- **Record window** („Zaznamenat cvičení", `components/home/RecordSheet.jsx`, built
  2026-11-09): a sheet with the title „Zaznamenat cvičení" and the hint „Vyberte den, kdy
  jste cvičili mimo aplikaci.", then the **same month calendar as „Kalendář"**
  (`react-native-calendars`, on the sheet's white) instead of the planned 14-day grid, so
  the parent knows it. Only today and the 14 days before it can be picked (`minDate` /
  `maxDate`); every free day in that range has a normal number, also the days of the
  previous month at the start of the grid. Day states: selected = `primary` fill with
  `onPrimary` number; free = plain number; recorded = `mutedSurface` (the „odcvičeno"
  green) with a dark number, not tappable; outside the range = a faint number in `track`,
  not tappable. Today is preselected while it is free, otherwise the latest free day.
  The weeks are only 2 px apart (`weekVerticalMargin`), so the sheet fits a 360×640
  phone. No line with the chosen day under the calendar (dropped 2026-11-09: the blue
  circle already shows it). Then „Uložit záznam" (disabled when no day is free) and
  „Zrušit".
- **Notes list** („Poznámky", agreed 2026-11-14): the page title „Na konzultaci" and the
  line under it scroll with the cards (not fixed, 2026-11-15), so with the keyboard
  open the cards get the room. One card per label, `greySurface` fill,
  no border, 20 px radius, on the white page. Card title in bold 16 px with a
  `ChevronUp` / `ChevronDown` on the right; the whole title is tappable and collapses the
  card. Note rows have no dividing lines: a 20 px round checkbox (`hitSlop` so the touch
  area is at least 44 px), the text at 15 px (never smaller), the whole text with no
  line limit (no „…", changed 2026-11-14), 10 px above and below each row so notes are
  20 px apart (changed from 8 + 8 on 2026-11-15: the 44 px touch areas of the checkbox
  and the bin overlapped the next row; never a divider line), then a
  small `Trash2` (18 px, `textAlt`, `hitSlop` for 44 px) on the right edge, as far from
  the checkbox as possible. A ticked note is crossed out in `secondary`, its checkbox is
  the quiet sage check (see „Checkbox and radio"), and its text can't be edited (the
  bin still works). No date in the
  row. Editing works as in the notes panel (changed 2026-11-14): the edited row turns
  into a field (background color, 1 px `textAlt` border, full text, no bin). No ⋮ menu.
  **Every label has a card, also an empty one** (2026-11-14). An **empty card** has
  only its title (no chevron: there is nothing to collapse) and, in the row under it,
  „Zatím tu nic není" in `bodySm` italic (`fonts.italic`, Nunito Sans Italic), `textAlt`.
  Order in a card: unticked notes first, ticked ones under them; re-sorted only when
  the tab gets focus, never right after ticking.
  **Add button:** every card (empty ones too) ends with its own 48 px row with the
  apricot circle on the right: 36 px `pinkSurface`, 1.5 px `tertiary` border (so it
  doesn't fade into the grey card), 20 px `Plus` in `tertiaryStrong`, `hitSlop` for
  44 px, accessibility label „Přidat poznámku: <label>". The row is as tall as the
  field, so the card never changes height when the field opens. (Tried and dropped
  2026-11-15: the circle in an empty card's title row with a drawer opening under it;
  it looked broken on the phone.)
  **The field grows out of the circle** (`grow` prop of `components/notes/NoteField.jsx`, only
  in the tab cards; the panel's field doesn't grow). The field is the panel's one: a
  pill, at least 48 px tall, background color, 1 px `fieldBorder` border (`secondary`
  while it has the cursor), placeholder „Napište poznámku…" (only once the field is
  fully open). It fills the row, and in an empty card „Zatím tu nic není" lies under
  it, so the field slides over the text. A long note makes the row and the card taller
  (see the multiline field below), and the card stays above the keyboard.
  - **Opening:** the tab bar hides at once and the list scrolls the card above where
    the keyboard will be. After 250 ms (a cursor during the scroll is dropped by
    Android) the cursor and the keyboard come and the field grows from 46 px (around
    the plus, no left padding) to the full width (left padding 16 px) in 600 ms,
    easing out. The plus stays in the same spot and now adds the note.
  - **Closing** (a tap outside, the plus, the back button; Enter keeps it open for the
    next note): the text is saved, the field shrinks back into the circle (400 ms),
    then the circle and the tab bar come back.
  - With „reduce motion" on in the phone settings the growing happens at once.
  **Keyboard** (2026-11-15, built-in tools only). In Expo Go the window doesn't shrink
  for the keyboard (Android apps from Expo draw edge-to-edge, and Expo Go ignores
  `softwareKeyboardLayoutMode` in `app.json`), so the screen moves the list itself:
  - **before** the keyboard comes it scrolls the card to where it will be above it
    (the keyboard's top edge is remembered from the last time; the first time it's a
    guess, 60 % of the screen), so the keyboard doesn't push the list late;
  - the list always has **free room under the last card** (40 % of the screen), so the
    last cards can move up too; it never changes at a tap;
  - the card's bottom stays 48 px above the keyboard (`KEYBOARD_GAP`; the keyboard's
    and the list's screen positions differ by about the status bar);
  - if the keyboard still covers the list, the list gets that much bottom padding and
    keeps the card in view; after closing it keeps the card in view while the tab
    bar comes back, until the parent scrolls by hand;
  - the tab bar hides as soon as writing or editing starts (`tabBarStyle: { display:
    'none' }` from the screen); `tabBarHideOnKeyboard` alone waits until the keyboard
    is fully up, so the bar rode up on it and then dropped away.
  Tried and removed: `react-native-keyboard-controller` (in Expo Go a band above the
  header, the field right on the keyboard, a jump to the top when editing),
  `KeyboardAvoidingView` (the bottom card stayed under the keyboard on the phone), the
  cursor right at the tap in cards with notes (Android scrolled on its own as well).
  To try in a real build (APK), not in Expo Go: `"softwareKeyboardLayoutMode": "pan"`,
  so the system itself moves the screen above the keyboard; then the screen's own
  scrolling may need to go.
- **Notes panel** (the notes sheet, mockup agreed 2026-11-14, variant D): a sheet, but
  unlike the other sheets it has **no „Uložit" / „Zrušit" buttons**: everything saves
  itself (see the brief, „Notes"). The system grab handle on top, then:
  - **Header row:** a 32 px `pinkSurface` circle with a 16 px `NotebookPen` in
    `tertiaryStrong` (the same pair as the calendar invitation), 12 px gap, then the
    title „Přidat poznámku" (`headlineMd`) with the date under it in `bodySm`
    (`textAlt`). On the right a close `X`, 24 px, `text` color, touch area 44 px,
    accessibility label „Zavřít".
  - **Label chips:** „Obecně" first, then the exercises of the series. **Every label is
    always visible**: the chips wrap onto the next line when they don't fit
    (`flexWrap: 'wrap'`, 8 px gap), never a sideways scroll that hides some of them.
    Chips are at least 40 px tall with a 1.5 px border on every chip (so selecting one
    doesn't shift the others) and a pressed state.
    Selected chip = `pinkSurface` fill with a 1.5 px `tertiaryStrong` border and `text`
    color (not blue: the panel has no primary button, and blue would shout); the others
    white with a 1 px `beige` border. A label with notes shows a small `tertiaryStrong`
    dot.
  - **Note rows:** `greySurface`, 12 px radius, no border, 6 px apart, the text in
    `bodyMd` (wraps, no line limit) and a small `Trash2` (18 px, `textAlt`, not red, so
    a long list stays calm; `hitSlop` for a 44 px touch area) on the right. No checkbox
    here: ticking off „probráno" happens only in the „Poznámky" tab. The row being
    edited is the background color with a 1 px `textAlt` border and no bin.
  - **Empty state:** instead of rows, one line in `bodySm` (`textAlt`):
    „Třeba: Po cvičení bolí lýtko."
  - **Field at the bottom:** multiline (agreed 2026-11-20 after the code review: a
    long note ran on sideways behind the plus). One line is a pill, 48 px tall; a longer
    note wraps onto up to 5 lines, then scrolls inside the field, and the field is a
    box rounded by 24 px with the plus at the bottom next to the last line. Enter
    still adds the note (no new line). Otherwise: background
    color, 1 px light grey `fieldBorder` border (`secondary` sage while it has the
    cursor; never a dark outline, agreed 2026-11-15), placeholder „Napište poznámku…" in
    `textAlt`, and inside on the right a 36 px `pinkSurface` circle with a 1.5 px
    `tertiary` border and a `Plus` in `tertiaryStrong` that adds the note.
  - **Keyboard:** on Android the sheet is as tall as its content and ignores the
    keyboard, so the chips (and later the list) sit in a `BottomSheetScrollView` that
    gets a max height while the keyboard is open (window − keyboard − top inset − 200).
    The field always stays visible above the keyboard (checked on 360×640, 2026-11-14).
- **Calendar day card:** small date (only the date, e.g. „20. listopadu": no weekday, no
  „dnes"), then the status in bold 19 px. The same layout and the same height in every
  state (`minHeight`), so the card never jumps when the parent taps another day. As
  little text as possible. States (agreed 2026-11-15, built 2026-11-16):
  - **exercised** (past or today): `mutedSurface` (soft green) fill, the same color as
    its marker in the month grid, status „Odcvičeno", and a big `Check` watermark;
  - **past day without a record:** card fill, status „Bez záznamu" (the parent can still
    record it on Home, so nothing like „rest day" or „you didn't exercise"), no icon;
  - **today without a record:** card fill, status „Zatím bez záznamu", no icon;
  - **future day:** card fill, only the date, no status line, a big `Sunrise`
    watermark. On purpose the only empty state with an icon: it has no text, so the
    icon fills the space; the past day has its status and doesn't need one.

  **Watermark:** a big Lucide icon (96 px) at the right edge, vertically
  centred, cut off by the card edge (`overflow: 'hidden'`). It lies **behind** the text
  (first in the JSX), so the date and status always stay on top and readable. Colors
  from the mockup (2026-11-16): `cardWatermark` (= beige `#E8E1D5`) on the card fill,
  `mutedWatermark` (a darker sage `#D3DCC9`) on the soft green. The default Lucide
  stroke (a thick line, as in the mockup). Decoration only: hidden from the screen
  reader (`importantForAccessibility="no-hide-descendants"`,
  `accessibilityElementsHidden`) and `pointerEvents="none"`, so the screen reader reads
  just the date and the status.
  **Border:** the states with the card fill have a 1 px `beige` border; the exercised
  card has none (its border is the same soft green as its fill).
- **Calendar note invitation** (agreed 2026-11-14, variant A with the text of D): only on
  an exercised day, 12 px under the day card. A `greySurface` card, 20 px radius, no
  border, `md` (16 px) padding, the same as the label cards in „Poznámky", so the parent
  links „here I write" with „there I find it". Inside, a row: a 40 px `pinkSurface`
  circle with a 20 px `NotebookPen` in `tertiaryStrong` (darker apricot; plain
  `tertiary` is only 1.5 : 1 on the pink circle), 12 px gap, then the text
  „Napadlo vás při cvičení něco, na co se chcete zeptat?" in `bodyMd` (15 px), left
  aligned, wrapping next to the icon. Under it (16 px) the full-width primary
  „Přidat poznámku" with `Plus`. The icon stays small and beside the text, never a big
  illustration above it. Not chosen: a pink „note with a folded corner" (louder than the
  day card, and pink already means „upcoming" on Home).
  **Note count** (agreed 2026-11-15, variant 5): when the day has notes, the number sits
  inside the „Přidat poznámku" button near its right edge: a 26 px circle in a light
  wash of `onPrimary` (`onPrimarySoft`, about 22 % on the primary fill) with the number
  in `labelMd`, `onPrimary`. `Plus` and the title stay centred exactly as without a
  count, only a bit to the left (`paddingRight: 80` instead of 24 while there is a
  count); the circle is positioned on its own (`position: 'absolute'`, `right: 20`)
  (changed 2026-11-15; `space-between` moved the title too much). No count when the day has no
  notes. Not on the icon: a badge there reads as „unread, act on it" and touched the
  text. Accessibility label of the button: „Přidat poznámku, zapsáno: 2".
- **Parent tip callout:** muted surface fill, 32 px radius, small leaf or lightbulb icon.
- **Inputs:** 52 px tall, 20 px horizontal padding, pill or heavily rounded, card fill,
  2 px primary focus ring. A multiline note field is at least 200 px tall, 16 px radius,
  with a 1 px `textAlt` border.
- **Checkbox and radio:** 24 px circles (20 px in the notes list). Checked state is a primary fill with a white
  check. Exception, the „probráno" checkbox in the notes list (agreed 2026-11-14): checked
  = still an empty circle, only its border turns light sage (`secondarySoft`), with a
  14 px `Check` in `secondary` inside. A discussed note should be the quietest thing in
  the card; a blue fill would pull the eye to what is already done.
- **Player controls:** see „Exercise player" below.
- **Week progress:** gentle rounded "pebbles", not a hard progress bar or percentages.
- **Icons:** [Lucide](https://lucide.dev) (`lucide-react-native`, needs `react-native-svg`),
  agreed on 2026-10-31. One set for the whole app: outline, 2 px rounded strokes, no
  filled variants. Pass the icon as a component (`icon={Plus}` on `ThemedButton`).
  - Tab bar: `House`, `CalendarDays`, `NotebookPen`, `LibraryBig` (not `Compass`:
    it looks like the Safari icon, agreed 2026-11-20). The active tab
    is shown by color (primary), a stroke of 2.5 instead of 2, a slightly higher icon and
    its label (see „Navigation and headers").
  - Header: `Ellipsis` (Nastavení). The avatar is an SVG file, not a Lucide icon.
  - Note rows (tab and panel): a small `Trash2` in `textAlt`, 18 px, deletes the note.
    No ⋮ menu (dropped 2026-11-14). Notes: `NotebookPen` in the calendar invitation and
    the panel header, `X` to close the panel.
  - Buttons and cards: `Plus`, `Play`, `Trash2`, `CalendarPlus`
    (manual record).
  - Player: `ChevronLeft`, `RotateCcw`, `Play` / `Pause` and `SkipForward`; play, pause
    and skip are filled (`fill` = the icon color) so they read as media buttons.
  - Good fits for later: `Leaf`, `Lightbulb` (parent tips), `Sprout` (progress).

## Settings screens

Agreed 2026-12-03: every Nastavení row has a chevron and opens **its own screen that
slides in from the right** (`animation: 'slide_from_right'` on these screens only, in
`app/_layout.jsx`; the rest of the app keeps the system default). Before that, Vzhled
and Smazat data were bottom sheets and Zpětná vazba opened the e-mail app straight
away. Each screen has the back arrow and its title in the header; content starts 24 px
under the header, 20 px from the sides. Variants were picked from mockups of four
options each (V1, Z1, S3, O2).

- **Zpětná vazba** (`app/settings/feedback.jsx`, Z1): „Máte nápad nebo něco
  nefunguje?" (`headlineMd`), „Napište nám, každou zprávu čteme." (`bodyMd`), 24 px,
  the full-width primary „Napsat e-mail" with `Mail` (opens `mailto:` with the subject
  and the app version; an `Alert` with the address if no e-mail app opens), then a
  48 px row with the address and a `Copy` icon in `primary`: a tap copies it
  (`expo-clipboard`) and the row says „Zkopírováno" with a `Check` for 2 s.
- **Vzhled** (`app/settings/appearance.jsx` + `components/settings/AppearancePicker.jsx`,
  V1 without the switch): the hint „Jak má aplikace vypadat?" (`bodyMd`), 24 px, then
  one `greySurface` group (20 px radius, 16 px inside) with three 56 px rows split by
  hairlines: a 22 px Lucide icon (`Sun`, `Moon`, `Smartphone`), the label („Světlý",
  „Tmavý", „Podle systému", semi-bold) and the 24 px radio on the right. A tap changes
  the look at once and saves it; the screen stays open so the parent sees the result.
  (The preview tiles of 2026-12-02 were replaced: the rows read more like settings.)
- **Smazat data** (`app/settings/delete.jsx`, S3): „Smazat data profilu
  Tester?" (`headlineMd`, with the chosen profile's nickname; only that profile's data
  are deleted), „Záznamy cvičení a poznámky tohoto profilu se trvale smažou. Data
  ostatních profilů zůstanou beze změny." (`bodyMd`), 24 px,
  then a **safety switch**: a 56 px `greySurface` row (20 px radius) „Rozumím, že to
  nejde vrátit" with a system `Switch` (`fieldBorder` / `primary` track); the whole row
  toggles it. At the bottom of the screen (above the safe area), a soft danger
  „Smazat" and an outline „Zrušit" **side by side** (half width each, 12 px gap),
  „Smazat" on the left and „Zrušit" on the right, under the thumb, so nobody deletes by
  mistake. „Smazat" is off until the switch is on, and while deleting. „Zrušit" goes
  back. After deleting, the screen switches to a done state in the middle of the screen
  (a 64 px `mutedSurface` circle with a `Check` in `secondary`, „Data profilu Tester jsou smazaná",
  a primary „Hotovo" that goes back; the screen reader announces it) instead of a
  system `Alert`; `Alert` stays only for errors.
- **O aplikaci** (`app/settings/about.jsx`, O2): the logo (`ThemedLogo`, 112 px) and
  „Hravé reflexy na doma" (`headlineMd`) centred, then full-width rows like in
  Nastavení (56 px, hairline above and between): „Web projektu" with `ExternalLink` in
  `secondary` (opens the browser) and „Verze" with the number on the right (not
  tappable). „Aplikace nenahrazuje odbornou terapii." is a quiet `bodySm` footer at
  the bottom of the screen.

## Guide (Průvodce)

Agreed with the user on 2026-11-15/20. Průvodce is an encyclopedia the parent opens
rarely (see the brief), so it reads as „pick what interests you", not as steps in order.

- **Tab screen:** page title „Průvodce", one intro line in `bodyMd`, `textAlt` („Když si
  chcete něco ověřit nebo se dozvědět víc."), 24 px gap, then a **2 × 2 tile grid** with
  a 12 px gap. Not a list: a list reads as a sequence.
- **Tile:** 20 px padding, `radius.card` (32), content at the top (icon, 16 px gap,
  title, 4 px, subtitle). Tiles in one row are as tall as the taller one; no fixed
  height, no text pushed to the bottom. Icon: 20 px Lucide in a 40 px white circle.
  Title 16/22 bold, subtitle `bodySm` in `textAlt`.

  The first tile says only „NVS" (agreed 2026-11-23): the full word „Neurovývojová"
  broke oddly in the narrow tile, so it moved to the smaller subtitle.

  | Tile | Fill | Icon (color) | Subtitle |
  | --- | --- | --- | --- |
  | NVS | `mutedSurface` | `Sprout` (`secondary`) | Neurovývojová stimulace, co to vlastně je |
  | Primární reflexy | `beige` | `Lightbulb` (`textAlt`) | Co reflexy dělají a proč je cvičíme |
  | Knihovna cviků | `pinkSurface` | `Play` (`tertiaryStrong`) | Cviky Série 1 s vysvětlením |
  | Další terapie | `greySurface` | `Users` (`primary`) | Jiné metody, se kterými se setkáte |

- **Article page** (template for the text pages: Neurovývojová stimulace, Další terapie,
  later others). Plain reading, no cards for the text.
  - Header: back arrow and „Průvodce" only.
  - Intro image (placeholder until real illustrations exist), `radius.card`, then the
    title (`headlineLg`) and a lead of one or two short sentences (`bodyLg` in `fonts.medium`, `text`
    color: one step above the paragraphs).
    No colored intro block, no reading time (both tried and dropped 2026-11-20).
  - **Contents** right under the lead: a `greySurface` box (20 px radius) with one row
    per chapter, at least 48 px tall, title on the left and an `ArrowDown` in
    `secondary` on the right; a tap scrolls to the chapter. No chapter numbers, no
    chips (both dropped 2026-11-20).
  - **Chapters** are separated by a full-width 8 px `greySurface` stripe. Heading
    `headlineSm`, plain (no number, no icon), paragraphs `bodyLg`.
  - **„V kostce"** closes every chapter: one sentence with the most important point in
    a `mutedSurface` box (16 px radius), label „V kostce" with a `Bookmark` icon in
    `secondary`. It is the only icon in the text, so it stands out.
  - **Časté dotazy** at the end (optional): collapsible questions with `ChevronDown`,
    rows divided by hairlines. Questions are `bodyLg` bold, at least as big as the
    answers (`bodyLg`).
  - All texts are placeholders until the specialist writes them.

## Exercise player

Agreed with the user on 2026-10-31: variant **B — glass capsule**. The child should watch
the character, not the controls, so everything the parent needs sits in one frosted
capsule at the bottom and a small row at the top. Mockups of all variants (B is the
chosen one) are on the design canvas „Přehrávač cvičení – návrhy".

- **Video** fills the whole screen, like a standard video player. Nothing covers the
  character in the middle of the screen.
- **Glass surfaces:** every control over the video uses the same look, chosen with the
  user on 2026-11-01 — a milky white fill (`glass`, `rgba(255,255,255,0.7)`) and a 1 px
  soft dark border (`glassBorder`, `rgba(48,63,73,0.12)`), both in `constants/theme.js`.
  Icons on glass are `text`, never white and never pure black. The surfaces are
  `BlurView`s from `expo-blur` (`blurTarget` = the `BlurTargetView` around the video,
  `intensity` 80, `blurReductionFactor` 1, because Android otherwise divides the
  intensity by 4). Blur is **off on Android for now** (`blurMethod="none"`): at 70 %
  white the difference was hardly visible. Open: switch it on
  (`dimezisBlurViewSdk31Plus`) or drop `expo-blur`. `tint="light"` is fixed for now;
  when dark mode is switched on (`"automatic"` in `app.json`), it should follow the color
  scheme like `glass` does.
- **Top row** (16 px under the top safe area, 20 px from the side): a round **back
  arrow**, 44 px, glass, lucide `ChevronLeft`. It is `router.back()`, so the icon points
  back, not to a house. It is required, because iPhone has no system back button. No
  exercise name and no settings button for now (later, if needed).
- **Bottom capsule**, centred, 300 px wide (never wider than the screen minus 2 × 20 px),
  24 px above the bottom safe area so it doesn't clash with the system home gesture.
  Radius `radius.card` (32 px), padding `spacing.md` (16 px) top and sides, `spacing.sm`
  (12 px) bottom, two rows with `spacing.sm` (12 px) between:
  1. **Progress segments** — one per exercise of the day, 4 px tall, fully rounded, 4 px
     gap; a finished exercise is a full primary bar, the current one fills with primary
     as the video plays, upcoming ones are a `track` (`text` at 18 % opacity). The
     elapsed time and „1/4" were left out for now.
  2. **Controls row**, centred with 32 px gaps: **restart** (48 px, no background,
     `RotateCcw`) · **play/pause** (60 px primary circle, filled `Play` / `Pause` in
     `onPrimary`) · **skip** (48 px, no background, filled `SkipForward`). No other
     buttons in the capsule.
- **Hiding:** while the video plays, the back arrow and the whole capsule hide after
  2 seconds (shorter on purpose, so they don't distract the child); only the video stays.
  Tapping anywhere on the video shows them again. When paused, they stay visible. Today
  they disappear at once; a soft fade of about 200 ms (no sliding or bouncing) is planned.
- **Touch targets** stay at least 44 px even where the icon is smaller.
