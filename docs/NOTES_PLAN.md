# Notes — build plan („Na konzultaci")

A learning plan for rebuilding the notes (started 2026-11-14). What the notes are and how
they look is in [PROJECT_BRIEF.md](PROJECT_BRIEF.md) („Notes — Poznámky") and
[DESIGN.md](DESIGN.md) („Notes list"); this file is only the order of the work. Tick a box
when the step works on the phone.

Already done and kept: the note model and functions in `storage/records.js` (`getNotes`,
`addNotes`, `toggleNoteDiscussed`, `updateNote`, `deleteNoteById`, `clearNotes`) and the
labels in `data/seriesExercises.js`.

**Changes 2026-11-14:**

- The „Poznámky" tab has no „Přidat poznámky" button (at least for now). New notes are
  written after exercising: a „Přidat poznámku" button with an illustration opens the
  notes sheet. It lives in „Kalendář", under the day card of an exercised day (decided
  2026-11-14; it replaces the old „Přidat poznámku" link and `NoteCard` there). The tab is only for reading, ticking
  off, editing and deleting. Until then a temporary „Testovací poznámky" button at the
  bottom of the list saves test notes.
- New look of the list: one collapsible card per label, rows without a date (steps 5
  and 6).
- **Later the same day she changed the first point:** notes can be added in the tab
  too, right inside each label's card (level 4 below). Every label always has a card.
  Ticked notes go to the bottom of their card, re-sorted only when the tab gets focus.

Each step gives XP. Each level ends with a badge. The XP are only for learning; the app
itself has no gamification in phase 1.

## Level 1 — The list 🌱 (Sazenička)

- [x] **1. New texts in the tab** (10 XP) — title „Na konzultaci", the line „Poznámky
      vidíte jen vy." and the empty state. _You learn: JSX text, props._
- [x] **2. Test notes** (10 XP) — a temporary button saves two test notes with
      `addNotes`, so the list has something to show. _You learn: async/await, calling
      storage, moving a function out so two places can call it._
- [x] **3. Group by label** (30 XP) — „Obecně" first, then the exercises in program order,
      in a `SectionList`; the empty state and the test button go into the list. _You
      learn: `map` and `filter`, `||`, fragments._
- [x] **4. `NoteRow` component, first version** (30 XP) — a dumb row: round checkbox,
      text (2 lines, then „…"), date. _You learn: props in, UI out; `numberOfLines`;
      style arrays; relative import paths._
- [x] **5. Card per label** (30 XP) — each label in its own card (`greySurface`, 20 px
      radius, no border), title in bold 16 px; under it the `NoteRow` rows with no
      dividing lines. `NoteRow` gets the new look: round 20 px checkbox (`hitSlop` for a
      44 px touch area), text at 15 px (2 lines, then „…"), ⋮ on the right (only the look
      for now), no date; a ticked note is crossed out in `secondary`. _You learn: `map`
      inside JSX, a `ScrollView` instead of a `SectionList`._
- [x] **6. Collapse a card** (20 XP) — a chevron (`ChevronUp` / `ChevronDown`) on the
      right of the card title; a tap on the whole title collapses or expands the card.
      All cards start expanded (the app doesn't remember it yet). _You learn: state for
      which cards are collapsed, conditional rendering `{!collapsed && ...}`._
- [x] **7. Tick off „probráno"** (20 XP) — a tap on the checkbox calls
      `toggleNoteDiscussed` and reloads; a ticked note is crossed out. _You learn: passing
      a function as a prop (`onToggle`); the Android line-through `key` workaround._

🏅 Badge: **Seznamová** (150 XP) — earned 2026-11-14 ✅

## Level 2 — The notes panel 🌿 (Výhonek)

- [x] **8. „Přidat poznámku" in the calendar** (20 XP) — on an exercised day, under the
      day card: an illustration, the line „Napadlo vás při cvičení něco pro terapeuta?"
      and a „Přidat poznámku" button. It replaces the old `Link` to `/notes/[date]` and
      the `NoteCard`. The illustration is a placeholder until the real graphic exists.
      _You learn: replacing an old flow step by step._
      **New look 2026-11-14 (done in `calendar.jsx`):** a grey card with a small apricot
      icon next to the line „Napadlo vás při cvičení něco, na co se chcete zeptat?", the
      button under it (DESIGN.md „Calendar note invitation"). Checked in the emulator.
      The sheet itself is unchanged by the new look.
      **Open question (she's thinking about it):** should the invitation hide once the day
      has notes? Then all of a day's notes are written in one go and step 19 shows them in
      its place. Other options: always show it with the day's notes under it, or show the
      notes plus a small „Přidat další". For now it shows on every exercised day.
      _Since panel variant D the panel itself lists the day's notes per label and edits
      them, so hiding the invitation would hide the only way back to them. Suggestion:
      keep it always; decide together with step 19._
      **Decided 2026-11-15:** the invitation stays on every exercised day, also with
      notes; the button shows their count (step 19).
- [x] **9. Empty sheet** (20 XP) — `components/NotesSheet.jsx` with `BottomSheet`,
      opened by that button (like `RecordSheet` on Home). _You learn: `ref` and
      `present()`._
- [x] **10. Label tabs** (30 XP) — „Obecně" + the exercises, one is selected. All
      labels are always visible: chips that don't fit wrap onto the next line
      (`flexWrap: 'wrap'`, see DESIGN.md „Notes panel"). _You learn: state for the
      selected item._ Also done on the way: a draft text per label (`texts` =
      `{ label: text }`, she learned state as an object and `[key]: value`) with the dot
      on chips that have text; the variant D header, chip colors, pill field and the
      keyboard handling were styled in a design session. Checked in the emulator.
**Change 2026-11-14 (panel variant D):** no „Uložit" / „Zrušit"; everything saves
itself. One field at the bottom with a plus, the notes of the selected label as a list
above it, edit in place, a bin per row, a cross to close. Details in the brief („Notes")
and DESIGN.md („Notes panel"). The header, chips and the cross are already styled in
`NotesSheet.jsx`; steps 11–14 below were rewritten for it.

- [x] **11. Field and list** (30 XP) — the pill field „Napište poznámku…" with the plus;
      plus or Enter adds the text to the selected label's list (for now only in the
      panel's state, `{ label: [text, text] }`) and empties the field. A label with notes
      shows the dot; an empty label shows „Třeba: Po cvičení bolí lýtko." The field gets
      the cursor when the panel opens (`autoFocus`). Starts from the existing `texts`
      draft: the field keeps the draft, the list is new state. _You learn: state as an
      object of arrays, adding to an array without changing the old one
      (`[...list, text]`)._
- [x] **12. Save right away** (30 XP) — the calendar passes the day's notes and an
      `onAdd` to the panel; plus calls `addNotes` with the selected day's date
      (`'yyyy-MM-dd'`) and the list shows the saved notes. Text left in the field is
      saved when the panel closes (today `onClose` throws the drafts away with
      `setTexts({})`, so this changes). Removes the temporary test button from step 2. _You
      learn: a dumb component that reports up through a callback._

🏅 Badge: **Zapisovatelka** (130 XP) — earned 2026-11-14 ✅ (also: the panel's list scrolls
with a max height at all times, so a long list never pushes the field off screen)

## Level 3 — Edit and delete 🌳 (Stromek)

- [x] **13. Bin** (20 XP) — the bin on a row calls `onDelete` → `deleteNoteById`. No
      confirmation: the parent deletes one note they can see.
- [x] **14. Edit in place** (40 XP) — a tap on a row makes it a `TextInput`; leaving it
      (`onBlur`) calls `updateNote`; empty text deletes the note. The edited row has no
      bin. _You learn: which row is being edited (state with the note's `id`)._
      Her rule (2026-11-14): while editing, the first tap anywhere else only ends the edit
      (saves, hides the keyboard); a tap on another note or a bin does nothing more, a
      chip also switches the label. Closing the panel saves the edit too. Needed because
      `keyboardShouldPersistTaps="handled"` keeps the field focused on taps on buttons.
      Later (step 21 UX check): with the keyboard open, little room for the list on a
      small phone.
- [x] **15. The tab works like the panel** (10 XP) — decided 2026-11-14: in the
      „Poznámky" tab the ⋮ menu goes away. `NoteRow` gets the panel's behavior: a tap on
      the text edits in place (`updateNote`, empty text deletes), a small bin on the
      right (`deleteNoteById`), no bin while editing; the „probráno" checkbox stays on
      the left. A ticked note can't be edited (a tap on its text does nothing), but its
      bin works. Delete the menu card (`Modal`) from `NoteRow`. (Already done: the ticked
      checkbox is the quiet sage check instead of the blue fill.) _You learn: reusing the
      same behavior on a second screen (maybe one shared row component for both)._

🏅 Badge: **Úpravářka** (70 XP) — earned 2026-11-14 ✅
Found while testing step 15: with the keyboard open, the tab bar rides above it with
squashed labels (fix: `tabBarHideOnKeyboard: true` in `app/(tabs)/_layout.jsx`); a tap
on the page title (outside the `ScrollView`) doesn't end an edit, a tap inside does.

## Level 4 — Writing in the tab 🌼 (Kopretina)

Decided 2026-11-14: add where the note will end up (see the brief, „Adding notes in the
tab").

- [x] **16. A card for every label** (20 XP) — all labels get a card, also without
      notes; an empty card shows only the title and a „+ Přidat poznámku" row (apricot
      `tertiaryStrong`, at least 44 px tall, no action yet). Removes the temporary test
      button if it is still there. _You learn: building the list from the labels
      (`labels.map`) instead of from the notes._
- [x] **17. Write in the card** — done 2026-11-14 with the „+ Přidat poznámku" text row;
      the plus-circle look below is postponed (she'll redo it later). She decided: Enter
      keeps the field open, the plus saves and closes it (it closes through the
      ScrollView's default keyboard tap handling + `onBlur`). New `components/NoteField.jsx`
      is shared by the panel and the cards.
      **Plus-circle look done 2026-11-15/16 (commit d5737b2):** every card (empty ones
      too) has the apricot circle in its own row; the field grows out of it and shrinks
      back on close; empty cards show „Zatím tu nic není" in italic and the field slides
      over it; the tab scrolls the card above the keyboard before it opens, keeps free
      room under the last card and hides the tab bar while writing. Long keyboard
      debugging: what was tried and dropped is in DESIGN.md („Notes list"). Still to try
      in the next APK build: `softwareKeyboardLayoutMode: "pan"`.
      Original text: (40 XP) — first the new look (decided after step 16):
      the „+ Přidat poznámku" text row becomes only the apricot plus circle at the bottom
      right of the card; an empty card is one row: no chevron, the circle on the right level
      with the title (the field opens under the title).
      A tap on the circle grows the panel's field out of it to the left, the plus stays
      in the same spot and adds the note (cursor in the field, the page scrolls the card
      above the keyboard). Plus or Enter calls `addNotes` with today's date and the card's label;
      the field stays open for the next note. A tap outside closes it (text in it is
      saved, an empty field goes back to the row). Only one card's field is open at a
      time. _You learn: state for which card is writing; reusing the panel's field
      (maybe as its own small component)._
- [x] **18. Ticked notes to the bottom** (30 XP) — in each card the unticked notes
      first, then the ticked ones. Sort only in the load in `useFocusEffect`. Ticking
      must not reload the list: it calls `toggleNoteDiscussed` and changes just that one
      note in the state (`map`), so the note stays where it is until the next visit.
      _You learn: „load again" vs. „change one thing in the state"; sorting with
      `filter` (or `sort`)._

🏅 Badge: **Pisálek** (90 XP) — earned 2026-11-14 ✅ (ticking, editing and deleting
change one note in the state; only the focus load and adding a note load and sort)

## Level 5 — Calendar 🌻 (Slunečnice)

- [x] **19. Note count on the button** (10 XP) — decided 2026-11-15: no list in the
      calendar (the panel shows and edits the day's notes). When the selected day has
      notes, the „Přidat poznámku" button shows their number in a small light circle on
      its right (DESIGN.md „Calendar note invitation" → „Note count"). `dayNotes.length`
      is already in `calendar.jsx`. `ThemedButton` needs a new optional prop for it
      (e.g. `count`), shown only when it's above 0; plus a theme token for the light
      circle. _You learn: an optional prop that changes a shared component only where
      it's used._

🏅 Badge: **Propojovačka** (10 XP) — earned 2026-11-15 ✅ (`ThemedButton` got an
optional `count`, token `onPrimarySoft` in both palettes)

## Final boss 🐉 — Cleanup

- [x] **20. Delete the old flow** (20 XP) — `app/notes/[date].jsx`, `components/NoteCard.jsx`,
      `saveNote`, `deleteNote` and the `old-…` id fallback in `getNotes`.
- [ ] **21. Check and commit** (30 XP) — `mobile-ux-reviewer`, fix the 🔴 findings, test on
      the phone, update `CLAUDE.md` and `docs/DESIGN.md`, commit.

🏆 **Mistryně poznámek** — 500 XP

---

## UX review 2026-11-15 (step 21)

`mobile-ux-reviewer`: no 🔴. Her decisions:
- [x] 🟡 Touch areas of neighbouring rows overlapped → `NoteRow` rows 10 + 10 px.
- 🟡 Ticked text contrast (secondary 3.3 : 1) → she keeps it as it is.
- [x] 🟡 Android back button hid the keyboard but kept the cursor, so an edit could be
      lost → `hooks/useBlurOnKeyboardHide.js` in the tab and the panel. The panel's own
      guards (chip, other note, bin, close) stay: the panel lets buttons get taps while
      the keyboard is open (so its plus works), so it can't rely on the keyboard alone.
- [ ] 🟡 **Own task:** the writing field must always stay above the keyboard (panel on
      360×640: only the chips fit; `RESERVED_HEIGHT` ignores `insets.bottom`).
- [ ] 🟢 Small items (pressed state on card titles, title row height jump, long names
      `flexShrink`, accessibility labels, functional `setNotes`, stale comments, unused
      `title` style in the calendar) and the question: edit field border `textAlt` vs
      the new-note field's soft border.

## Later, to consider

- Ticked notes move to a collapsed „Probráno (n)" at the bottom.
- A small „1/2 probráno" line with a thin bar in each card's title.
