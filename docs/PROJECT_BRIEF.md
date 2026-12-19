# Project Brief — Hravé reflexy na doma

Product context for building the app. Visual rules live in [DESIGN.md](DESIGN.md).

The first version of this brief came from early design exploration in Google Stitch
(project `1659365077091035402`, Oct 2026). Treat Stitch as **inspiration, not a spec**.
The rules in sections 1–4 are intended product behavior. The screen descriptions in
section 5 are a starting point that can change during implementation.

## 1. The app

- **Name:** Hravé reflexy (na doma). Tagline: _„Malé krůčky, společný čas"_.
- **What it does:** helps parents of preschool children (about **4–6 years**) do short,
  regular movement exercises at home, following a prepared program that supports the
  integration of **primary (primitive) reflexes**.
- **Users:** the **parent** is the main user and operates the app. The **child** mainly
  watches the exercise videos.
- **Child profiles:** one parent with several children uses one app. Each child
  has their own profile with their own program progress, and the parent switches between
  them with the avatar in the header. A profile holds **only a nickname** (it doesn't have
  to be the real name) **and an avatar picture**, nothing else.
  When creating a profile, the parent **picks the avatar from a set of animal avatars**
  (idea from 2026-11-07).
  - **Built in phase 1 (decided 2026-11-30, built 2026-12-19):** switching profiles is
    pulled forward from phase 2, so the app can be tested on two children with different
    programs before login exists. There are **two fixed profiles** written in the code,
    with no screen for creating or editing profiles:
    - **Miuška** with the cat (`assets/img/avatar-cat.svg`): the daughter, who has her own
      program, the vestibular exercises (`assets/videos/vestibular/`): **all 8 exercises
      every day**, with the doll's greeting before them and the goodbye after them
      (decided 2026-12-19).
    - **Tester** with the owl (`assets/img/avatar-owl.svg`, made 2026-11-30): the
      tester, with the current program. Only Tester gets the test data
      (`data/testData.js`); Miuška starts empty.
    - Data saved before profiles existed is **not moved** to Tester (decided 2026-12-19:
      it was only test data). It stays unread in the old storage keys.
    - The profiles are in `data/profiles.js` (`id`, `nickname`, `avatar`, `exercises`,
      `videos`).
  - Each profile has its own **program** (exercises and videos), its own **exercise
    records** (the calendar and series progress), its own **notes** (with labels from its
    own exercises) and its own list of **things needed** for exercising (see „Co budeme
    potřebovat"). Settings stay shared.
  - The app remembers the last chosen profile and opens with it.
  - Switching works as described in „Navigation and headers" in [DESIGN.md](DESIGN.md):
    a tap on the avatar slides out a list of the other profiles under it.
  - Login and accounts stay in phase 2. Later a profile simply moves under the parent's
    account; nothing is rebuilt.
- **Feel:** trustworthy and clear for adults, friendly and safe for small children.
  It should feel like a quality tool for parents, **not a game for toddlers**. Exercise is
  framed as a calm daily ritual, not as therapy.
- **Platform:** mobile-first, portrait phone only, the video player included (portrait
  9:16 videos, see section 7). Tablet is secondary.
- **UI language:** Czech only. All visible text must be in Czech.
- **Form of address: vykání.** Address the parent formally (for example „Vítejte",
  „Vyberte si čas", „Prohlédněte si cviky"). This is the current decision and may still be
  revisited. Many strings quoted in section 5 come from mockups in tykání. Convert them to
  vykání when implementing.
- **No data about children.** The app never asks for or stores a child's name, age or any
  other child data. The one exception is the child profile: a nickname and an avatar
  picture, nothing more (no age, birth date, photo or health data).

## 2. Phases

The app is built in phases. Build the basic version first and keep later phases in mind,
but don't implement them early.

| Phase                           | Scope                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1 — Basic version (current)** | Core app on the device: Home / Today, exercise player (completion), program progress, calendar and manual records, notes, exercise library, reflex guide, settings (reminders). Data is stored **locally on the device**. Exercise **videos are bundled in the app**. There is **no backend, no login and no gamification**.                                                        |
| **2 — Later**                   | **Backend and accounts:** sign-in, registration, password reset and data sync. **Videos are served from the backend.** **Child profiles:** creating and editing profiles (two fixed profiles and switching via the avatar are pulled into phase 1, see section 1). **Gamification:** motivating elements for the family; the form is not designed yet. Other extensions as decided. |

Keep phase 1 code ready for phase 2:

- Keep data access behind a small storage module (for example `data/` or `storage/`) so it
  can later be swapped for an API.
- Resolve video sources in one place (for example `video` on each exercise in `data/`) so
  bundled files can later become URLs.
- Record progress per exercise and per day with dates, which gamification will need later.

## 3. Rules (apply everywhere)

- **Gamification is not in phase 1.** Don't add points, badges, streaks, percentages or
  similar yet. It is planned for later, so don't build anything that would block it.
- No mascots, no visual clutter, no loud animations.
- No pressure: missing a day has no penalties („Bez spěchu a sankcí").
- **Not a medical tool:** no screening tests, symptom checklists, diagnostic scores or
  promises of treatment outcomes. Educational content is general and does not replace
  an assessment by a doctor or physiotherapist.
- Exercise names, descriptions and instructions are **placeholders**. The final content
  will be supplied and reviewed by a qualified specialist.
- Do not invent extra features beyond what is described here.

## 4. Program structure and business rules

Agreed with the user on 2026-11-08 (replaces the earlier „12 series × 7 days").

- **Program = series in a fixed order** (Série 1, Série 2, …). How many series there are
  is not final; it depends on the content from the specialist.
- **A series = a set of exercises, usually 4** (Miuška's program has 8). The family does the same set every day it
  exercises, for a period of **about 30 days**. In real therapy the therapist then reviews
  the progress and assigns the next series.
- **The parent moves to the next series themselves.** The app never switches on its own,
  not even after 30 days. The 30 days are only a guide, so the parent has time to talk it
  over with the therapist first. Phase 1 has no therapist account, so the switch is a
  manual step in the app. Where it lives is not designed yet; it is **not** on „Vaše
  cesta" (decided 2026-12-19).
- **The therapist decides how long a series is** (2026-12-19); about 30 exercises is the
  usual length. Phase 1 has no therapist account, so the length is a value in the
  program data, never a number written in a screen.
- **Switching to the next series deletes all notes** (agreed 2026-11-08), ticked or not:
  the new series brings new exercises, so old notes would only add chaos, and a question
  the parent never asked was probably not important. Before the switch the parent
  confirms a dialog (working text, final wording later): „Přechod do další série je
  vhodné probrat s vaším terapeutem. Cviky z této série už nebudou k dispozici a všechny
  poznámky se smažou. Chcete přejít do další série?" with „Přejít do další série" and
  „Zrušit". In phase 2 the same happens when the therapist assigns the next series.
- A series can be repeated or kept longer than 30 days; that's never shown as a failure.
- **No breaks between exercises in the app.** The rest moments are part of the exercise
  videos, so the player goes straight from one exercise to the next.
- A day counts as **exercised when all exercises of the day were completed or explicitly
  skipped**. If the parent leaves mid-session, the day is not exercised.
- The 30 days must not imply that the family has to exercise every calendar day. The
  **calendar records actual exercise dates**, not a required schedule.
- Parents can **record exercise manually**, including for a **past date**. Today is
  preselected. Only the day is recorded, not single exercises (see „Manual record").
- **Reminders:** on first launch (in phase 2, on first sign-in), ask whether the parent wants exercise reminders and at
  what time. This can be changed later in Settings.
- **Out of scope for phase 1:** backend, accounts and login, gamification (see section 2), creating and editing child profiles (the two fixed profiles are in phase 1, see section 1), therapist accounts, subscriptions or
  payments, social login, advanced notification schedules, search, filters and sorting in
  the exercise library.

## 5. Screens

### Auth (phase 2)

Not built in phase 1. In phase 1 the app opens straight to Home. A short welcome on first launch is optional.

| Screen         | Content                                                                                                                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Welcome        | App name, „Malé krůčky, společný čas", „Jednoduché pohybové aktivity pro společné chvíle doma.", illustration of a parent and child moving together, buttons „Přihlásit se" (primary) and „Vytvořit účet" (secondary) |
| Sign in        | „Vítej zpátky", fields E-mail and Heslo, „Zapomněli jste heslo?", „Přihlásit se", „Ještě nemáš účet? Vytvořit účet"                                                                                                   |
| Register       | „Vytvoř si účet", fields E-mail, Heslo (at least 8 characters) and Potvrdit heslo, checkbox „Souhlasím s podmínkami používání a zásadami ochrany osobních údajů.", „Vytvořit účet", „Už máš účet? Přihlásit se"       |
| Password reset | „Obnovení hesla", „Zadej svůj e-mail a pošleme ti instrukce k obnovení hesla.", „Odeslat instrukce", „Zpět na přihlášení", success state „Instrukce odeslány"                                                         |

### Home — „Domů"

Agreed with the user on 2026-11-07. Home is the **parent's** screen: at a glance it shows
what we exercise today and where we are in the program. The child's moments are the player
and „Hotovo", not Home. Top to bottom:

- **Header:** avatar on the left (switching between child profiles; in phase 1 only a
  placeholder, see „Navigation and headers" in [DESIGN.md](DESIGN.md)), the child's
  **nickname** in the middle and the three dots on the right. The avatar and the
  nickname are those of the chosen profile (Miuška or Tester, section 1); a tap on the
  avatar switches the profile. The earlier idea of a changing greeting („Dobré odpoledne") was dropped
  on 2026-11-08.
- **„Dnes" card** (first on the screen): heading „Dnes", the line „Série 1 · 3. den · asi 5
  minut" and the wide primary button **„Cvičíme dnes"** with a play icon. This is the main
  action. On the right, level with the heading, a small **calendar-plus icon** opens the
  manual record („Zaznamenat cvičení"). It is the only way into it from the tabs.
- **„Série 1" card** below it: the heading „Série 1" and, on the right, a link
  **„Vaše cesta ›"** to the whole current series (see „Journey" below). Home shows only
  one week of it, so the program doesn't feel like a long road.
- Inside the series card, **7 slim rows**, one per exercise of the series in order
  („1. cvičení", „2. cvičení", …), not per calendar day (see „Manual record" below). No
  pictures: every exercise of a series is the same set of 4 exercises. The rows are split
  **by week**, so the parent never sees 30 rows at once: Home shows only the week of the
  next free exercise (1–7, then 8–14, …), with no week label and no paging back (agreed
  2026-11-09). The list is an overview; only the row with the calendar-plus icon can be
  tapped. States:
  - done: with „odcvičeno"
  - today: green with a border, with „dnes"
  - upcoming: soft pink, plain label, still readable (never looks disabled; no
    „Plánováno", which would suggest a schedule)
  - once today is done: the next free row stays pink and gets the calendar-plus icon,
    which opens the manual record
- **After exercising:** when the parent finishes the day (reaches „Hotovo") or records it
  manually, the date is saved to „Kalendář" and, on Home, that day's row turns grey
  („odcvičeno"). Both come from the same exercise record, so they always match.
- **„Dnes" card when today is already exercised** (look agreed 2026-11-08): the app
  doesn't jump to the next exercise on its own. The card keeps **the same size**, so
  nothing below it moves, but its content is rebuilt and **centred**: no heading and no
  „Série 1 · …" line, only a soft green circle with a checkmark, „Dnes máte hotovo" in
  bold and below it „Další cvičení série na vás počká." (no „zítra", which would suggest
  exercising every day). A checkmark, not a sun: Home is the parent's screen, the sun
  belongs to the child's celebration (which picks one of five pictures at random), and
  green already means „exercised" in „Kalendář". The calendar-plus icon leaves the card
  and moves to the next free row of the series (see „Manual record"). The next exercise
  becomes the current one on a later date.
- **Testing reset (development only):** while the app is being built, the tab header has a
  small dark „dev" button with a skull (`components/DevButton.jsx`) that brings back the
  test state of Tester (it is shown only for Tester, who has the test data): it
  deletes Tester's saved exercise records and notes and reopens the tabs, so
  the cycle can be run through again and again. The test data is all in
  `data/testData.js`: two exercise records that always stay (never saved) and three notes
  that are saved on the first start and again after the reset, so Home, „Kalendář" and
  „Poznámky" are never empty while testing. It is shown only in
  development builds (`__DEV__`) and never reaches parents; both are deleted before
  release.
- A day left in the middle is not completed; next time it starts again from the first
  exercise (the player lets the parent skip exercises).
- One icon never has two meanings across the app: the pencil means notes, the plus means
  "add something". That's why the manual record uses the calendar-plus icon, not a pencil.
- **Menu:** a **bottom tab bar** with 4 tabs: **Domů · Kalendář · Poznámky · Průvodce**,
  shaped as a floating bar with rounded corners and icons only; the active tab shows its label (look in
  [DESIGN.md](DESIGN.md), „Navigation and headers"). The exercise library is not a tab; it
  opens from „Průvodce". The tab bar is for switching screens only; actions like „Cvičíme
  dnes" stay on the screen. The „Profil" tab was removed on 2026-11-15: it was meant for
  the therapist, who comes in phase 2. Its content will live in Nastavení (see
  „Nastavení" below).
- **Settings are not a tab.** A three-dots icon on the right of the header (shared by all tabs) opens
  „Nastavení" (see below). On the left of the header is the avatar (the cat).
- The welcome screen and the exercise player do not show the tab bar.

### Journey — „Vaše cesta" (agreed 2026-12-19, not built yet)

The **whole current series at once**, opened from the series card on Home: Home shows one
week, „Vaše cesta" shows all of it (about 30 circles). It is only a picture of where the
family is: nothing on it can be tapped, it isn't an overview of all series and it has no
step to the next series. Look in [DESIGN.md](DESIGN.md), „Journey screen".

- At the top „Série 1" and „12. cvičení z 30". Below it a winding path of circles, one per
  exercise of the series in order, the same as the rows on Home (not calendar days). The
  states match Home: done, „dnes", upcoming.
- The screen opens scrolled to the current exercise.
- **A plant grows along the path.** After every 7 exercises there is its next stage:
  seed (1st week), sprout (2nd), small plant (3rd), shrub (4th). The **tree** comes only
  at the end of the series. A stage gets its colors once its 7 exercises are done, the
  tree after the last exercise; until then they are pale.
- A week here means 7 exercises, not 7 calendar days. Missed days take nothing away and
  the plant never wilts. An incomplete last week (exercises 29 and 30) has no stage of its
  own, the tree stands there instead.
- The number of circles follows the length of the series, so the tree always stands at
  its end.
- No points, percentages or streaks (section 3): the plant only shows exercised days.

### Getting ready — „Co budeme potřebovat" (planned 2026-11-30, not built yet)

A short game for the **child** between „Začít cvičení" and the exercises: the child
gets the things needed for today's exercises ready. The screen is the same for the whole
app; only the list of things differs by program (each profile has its own, see
section 1). The flow:

1. „Začít cvičení" on Home.
2. **Greeting video:** the guide girl (the doll, `assets/videos/nvs/reference-character.jpg`)
   says hello. The greeting moves here, out of the player's video list.
3. **„Co budeme potřebovat":** at the top a video in which the doll names today's things
   („Dnes ke cvičení budeme potřebovat…"); no speech bubble and no text to read, because
   the children can't read yet. Below it, **large picture tiles** of the things (ball,
   mat…). The child brings a thing and taps its tile, which ticks it off with a small
   happy animation.
4. When **everything is ticked**, the doll's video „Máme všechno, tak pojďme cvičit!"
   plays and then the **player starts by itself** with the exercises, without a button.
5. When the program needs no things, the screen is skipped.

Until the doll videos exist, a still picture of the doll stands in for them. This is
not gamification: no points, badges or collecting.

### Exercise player (core screen)

- **The video is the focus:** it fills the whole screen, with no header and no text over
  it.
- At the top: a round glass **back arrow** on the left. At the bottom: one glass
  **capsule** with the progress segments (one per exercise of the day) and the controls:
  - **restart** the current exercise
  - large central **play/pause**
  - **skip** to the next exercise

  While the video plays, the controls hide after 2 seconds and come back on a tap. The
  exact layout is in „Exercise player" in [DESIGN.md](DESIGN.md).

- **Later (not built yet):** the exercise name, the elapsed time and „1/4", „Série 1 ·
  1. den" and an info icon for the parent. The info
     icon comes together with the exercise library, which holds the same exercise texts.
     Where both go in the fullscreen player is not decided.
- **No rest screen.** The breaks between exercises are part of the videos, so the player
  goes straight to the next exercise (decided 2026-11-08).
- **Info panel** („Poznámka pro rodiče" / „Instrukce pro rodiče", „Na co si dát pozor")
  opens over the video and has a „Zpět k videu" action. Opening it or pausing must
  **not reset the video position**.
- **Completion** („Hotovo" screen): a short, cheerful celebration, the moment when the
  child hands the exercise back to the parent. A short animation plays once (about 3 s:
  soft turning rays, a confetti burst, a circle with an icon that moves) and one big title
  appears („Hurá!"), then the button. No subtitle, no numbers, no streaks and no
  collecting; the guide girl says goodbye in the video, so there is no mascot here. For
  now there are five (sun, star, balloon, rocket, paw), picked at random; more celebrations and
  a melody may come later (see [CELEBRATION_PLAN.md](CELEBRATION_PLAN.md)). No „Přidat poznámku" here: this screen is
  for the child; notes are added from „Poznámky" and „Kalendář". Afterwards the calendar
  shows today recorded.

### Calendar — „Kalendář"

- Monthly grid with Czech weekdays (Po Út St Čt Pá So Ne) and month navigation
  (for example „Říjen 2026").
- Today is highlighted subtly. Days with recorded exercise get a soft green marker.
  A marker for days with notes is postponed (it needs a custom day component).
- **Selected-date panel**: the day card has the date in small text (for example
  „12. října") and the status in bold, larger text. Agreed 2026-11-15, built 2026-11-16 (look
  in DESIGN.md „Calendar day card"), as little text as possible, no weekday:
  - exercised day: „Odcvičeno" (card in the same soft green as the calendar marker,
    with a big faint checkmark)
  - past day without a record: „Bez záznamu". Neutral on purpose: the parent can still
    record the day afterwards, so „Den odpočinku" or „V tento den jste necvičili" would
    be wrong or sound like a failure.
  - today without a record: „Zatím bez záznamu" („zatím", because today can still come)
  - future day: no status, only the date and a big faint sunrise icon. There is nothing
    to say about a day that hasn't come, and a text like „Plánováno" would turn the
    calendar into a schedule.
- **Invitation to notes** (agreed 2026-11-08): this is the main place where notes are
  written, right after exercising. Notes can also be added in the „Poznámky" tab (changed
  2026-11-14, see „Notes").
  On an exercised day, below the day card: a calm grey card with a small apricot notebook
  icon next to the line „Napadlo vás při cvičení něco, na co se chcete zeptat?" and a
  button „Přidat poznámku" (look agreed 2026-11-14, see DESIGN.md „Calendar note
  invitation"). It stays quieter than the day card, so it never pushes the parent to
  write. It opens the notes panel (see „Notes") for that day; the panel lists the day's
  notes and edits them. **The calendar doesn't list the notes** (decided 2026-11-15):
  the invitation stays the same on every exercised day, also a past one and one that
  already has notes. When the day has notes, the button shows how many in a small
  circle on its right („Přidat poznámku ②"), so the parent knows something is written
  there. Only the number, no word, so nothing has to be declined. The invitation for
  future days doesn't exist (a future day can't be exercised). No daily diary: nothing
  nudges the parent to write how it went.
- No „Zaznamenat cvičení" button here (changed 2026-11-08): „Kalendář" is a view of how
  the family is doing, the manual record opens from Home. The tab gets redesigned later
  (open: maybe a calm overview or „Vaše cesta"; no streaks or percentages, see section 3).
- **Therapy visit day (phase 2, needs the backend; noted 2026-11-15):** the day the family
  is booked at the therapist („kontrola") is marked in the month grid, for example with
  an apricot circle (apricot = the notes / „Na konzultaci" color, so it links the visit
  with the notes prepared for it). The date comes from the therapist's side, not typed
  by the parent. Selecting that day shows, like an exercised day, the date in small text
  and under it the line „Jste objednaní na kontrolu v 10:30." (the booked time). The
  exact look (marker, card color, how it combines with „Odcvičeno" on the same day) is
  decided in phase 2. See also „My therapist".

### Manual record — „Zaznamenat cvičení"

Agreed with the user on 2026-11-08, built on 2026-11-09 (`components/home/RecordSheet.jsx`, look in
DESIGN.md „Record window"). A safety net for exercise done **outside the app**
(for example three days at grandma's). It has the same effect as finishing the workout in
the app, only with a choice of the day.

- **Opens only from the calendar-plus icon on Home** as a window over the screen. Today is
  preselected (or the latest free day) and the parent can change it.
- **„Hotovo" is not a way in.** After „Hotovo" the parent lands on „Kalendář" (as now),
  where today is marked as exercised (with a small animation, agreed in the code review on
  2026-11-07) and a note can be added. The finished workout is saved automatically; the
  parent doesn't confirm anything.
- **„Kalendář" has no „Zaznamenat cvičení" button** (changed 2026-11-08): the tab shows
  how the family is doing. What else it shows (maybe a calm overview or „Vaše cesta") is
  decided when the tab is redesigned.
- **The window asks only for the day** (title „Zaznamenat cvičení", hint „Vyberte den, kdy
  jste cvičili mimo aplikaci.") in the **same month calendar as „Kalendář"** (changed
  2026-11-09 from a separate 14-day grid), with the recorded days in the same soft green,
  so the parent sees at once where the gap is. Only today and the 14 days before it can be
  picked. Today is preselected while it is free. No ticking of single exercises: a
  recorded day counts as a whole exercise. Then „Uložit záznam" and „Zrušit". After saving
  the window closes and Home shows the new row at once.
- **Why a window and not a jump to „Kalendář"** (asked 2026-11-09): recording is a short
  task after which the parent stays on Home and sees the new row at once. A jump to
  another tab would leave them without a way back and turn the overview tab into a form.
- **Only today or the past**, never the future. A day that already has a record can't be
  picked again (one day = one exercise).
- **At most 14 days back** (the user suggested „a week or two"; 14 is the working value).
  It is enough for a family that exercised a little before installing the app. The ~30
  days of a series count from its **first recorded exercise**, not from the day the app
  was installed.
- **Today recorded:** the „Dnes" card turns grey with the calm line (the same as after
  „Hotovo") and the next free row of the series is filled.
- **A past day recorded:** the „Dnes" card stays ready for today; only the next free row
  of the series is filled.
- **Series rows are the order of exercises** („1. cvičení", „2. cvičení", …), not
  calendar days, so a record always fills the next free row. The order doesn't have to
  match the dates: every exercise of a series is the same.
- **Where the calendar-plus icon is:** in the „Dnes" card while today is free. Once today
  is done, it moves to the next free row of the series, so more past days can still be
  added, one after another.
- **Later:** opening the notes panel from this window (a separate task), recording several
  days in one go, and several versions of the same series' videos so the child doesn't get bored.

### Notes — „Poznámky"

Agreed with the user on 2026-11-08 (replaces the earlier „one reflection per day").

**Purpose.** Notes are the parent's own preparation for the next visit to the therapist:
questions and observations they don't want to forget („Děláme tenhle cvik správně?",
„Tenhle cvik ho nebaví", „Stěžoval si na bolest v lýtku"). When the therapist asks how it
went, the parent opens the tab and has everything written down. It is **not a diary**:
the app never asks the parent to write how the exercise went.

- **Private.** Notes are never shared with the therapist, not even in phase 2. Things
  change and the parent may no longer want to ask, so every note can be edited or deleted.
- **A note** is one short point with a date (the day it was written, set automatically)
  and an optional **label**: one exercise of the current series, or „Obecně" when it has
  none. A day can have any number of notes.
- **Tab layout** (look agreed 2026-11-14): title „Na konzultaci" (working title) and the
  line „Poznámky vidíte jen vy." Each label has its own card: „Obecně" first, then the
  exercises in program order. **Every label always has a card, also an empty one**
  (changed 2026-11-14), so the parent sees ready categories to write into; an empty card
  has its title with no chevron (there is nothing to collapse) and under it the quiet
  line „Zatím tu nic není" with the plus circle on the right. The title of a card with
  notes is the
  label name with a chevron on the right; a tap anywhere on the title collapses or
  expands the card (all cards start expanded; the app doesn't remember it yet). Under the
  title, one row per note, with no dividing lines: a round checkbox („probráno", the
  parent ticks it off during or after the visit; a ticked note is crossed out), the text
  (always the whole text, never cut with „…": since the ⋮ menu is gone there is no
  other place to read a long note, and a ticked note can't even be opened for editing;
  changed 2026-11-14) and a small bin on the right. No date in the row.
- **Adding notes in the tab** (agreed 2026-11-14, replaces „no adding in the tab"): the
  tab has its own place in the tab bar, so the parent expects to add there too (for
  example a question that comes up in the evening or on the way to the therapist). The
  rule from well-made list apps: **add where the note will end up.** At the bottom right
  of every card (empty ones too, in their own row) only a small apricot circle with a
  plus (the same one as in the notes panel, no text). A tap grows it to the left into
  the same field as in the notes panel, with the cursor in it; the plus stays where it
  was and now adds the note. In an empty card the field slides over „Zatím tu nic
  není". The page scrolls so the card stays above the keyboard, and the tab bar hides
  while the parent writes. No label chips: the card is the label. **Enter** adds the note
  and the field stays open for the next one (several notes in a row, like a shopping
  list). **The plus** saves the note and closes the field with the keyboard (decided
  2026-11-14: the parent often adds one note, or goes on in another card). A tap
  outside closes the field too: text in it is saved, an
  empty field just shrinks back into the plus circle. Notes added here are
  dated today. „Kalendář" stays the main place right after exercising.
- **Ticked notes go to the bottom** (agreed 2026-11-14): in each card the unticked notes
  are on top and the ticked („probráno") ones under them. Never right after ticking: the
  note would jump from under the finger and a mis-tap couldn't be undone, and at the
  therapist the parent ticks one item after another. The order changes only **when the
  parent comes to the tab** (switching back from another tab or opening the app), not
  after ticking and not after editing.
- **Later, to consider:** ticked notes in a collapsed „Probráno (n)" at the bottom of a
  card; a small „1/2 probráno" line with a thin bar in each card's title.
- **Edit and delete** (changed 2026-11-14): exactly the same behavior as in the notes
  panel, so the parent learns it once. A tap on the note text makes that row editable in
  place (the full text shows while editing); leaving the row saves it, and deleting all
  its text deletes the note. A small bin on the right deletes just that one note, with
  no confirmation. The row being edited has no bin. While editing, the first tap
  anywhere else only ends the edit. The checkbox on the left stays for „probráno". The
  three-dots menu (⋮ with „Upravit" / „Smazat") is dropped.
  **A ticked („probráno") note can't be edited** (agreed 2026-11-14): it is done, so a tap
  on its crossed-out text does nothing. It can still be deleted with the bin; to change
  it, the parent unticks it first. Its checkbox is quiet (a sage check in an empty
  circle), not blue.
- **The notes panel** is a bottom sheet (agreed 2026-11-08, reworked 2026-11-14). It
  opens from „Přidat poznámku" in „Kalendář" and its notes are dated the selected day.
  - At the top: the title „Přidat poznámku" with the day („14. listopadu") small under it,
    and a close cross (X) on the right. Under it the label chips: „Obecně" (selected
    first) and the exercises of the current series, all always visible; a label that
    already has notes that day shows a small dot.
  - Under the chips, the notes of the selected label for that day as a short list, and
    at the bottom one field „Napište poznámku…" with a plus. Plus or Enter adds the note
    to the list. Like writing a message or a shopping list.
  - **Everything saves itself.** There is no „Uložit" and no „Zrušit" (a save button for
    every small thing feels old-fashioned). A new note is saved the moment it is added;
    text left in the field when the panel closes is saved too, so nothing gets lost.
  - **Edit:** a tap on a note makes that row editable in place (no jumping to another
    field). The change is saved when the parent leaves the row. If all its text is
    deleted, the note is deleted. While a note is being edited, the first tap anywhere
    else only ends the edit (saved, keyboard hidden): it doesn't open another note or
    delete one; a tap on a label chip ends the edit and switches the label (decided
    2026-11-14).
  - **Delete:** a small bin on each row deletes just that one note, which the parent can
    see. The row being edited has no bin.
  - The cross only closes the panel; nothing is lost, because everything is saved.
  - **Empty panel** (no notes for that label yet): one short example line above the field,
    „Třeba: Po cvičení bolí lýtko." (gender-neutral, the child can be a girl or a boy);
    it disappears with the first note. The field gets the cursor as soon as the panel
    opens.
- **Deleting:** in phase 1 the parent ticks off and deletes notes themselves. All notes
  are deleted when the parent switches to the next series (see section 4), and in phase 2
  when the therapist assigns the next series.
- **Empty state:** „Zatím tu nic není. Zapište si, co chcete probrat s terapeutem."
- Notes are free text written by the parent. The app offers no symptom lists or prompts
  about the child's health (see „Not a medical tool").

### Guide — „Průvodce"

The one place where the parent reads background information. A short list of cards that
lead to:

- **Co je neurovývojová stimulace:** what the method is and how the program works.
- **Primární reflexy:** the reflex guide below.
- **Knihovna cviků:** the exercise library below.
- **Další terapie:** a short general description of other methods the parent may meet
  around NVS (RMTi, vestibular and sensorimotor stimulation), plus a few questions about
  combining them. No tests, checklists or statements about the child (see „Not a medical
  tool"). Agreed 2026-11-24: no chapter on other specialists and no „how the therapy
  works" chapter (that belongs to the NVS article); the questions stay about the methods.
- **Můj terapeut** (phase 2).

**Purpose** (agreed 2026-11-15): an **encyclopedia**, not a daily screen. The parent
comes here rarely: when they are curious and want to know more, or when they aren't sure
they remember something right and want to check it. So the tab is built for looking
something up quickly, not for reading from start to end, and nothing in it pushes the
parent to come back.

**Texts are placeholders.** All content (the method, the reflexes, other therapies, the
exercise descriptions) is written and reviewed by the specialist. That includes how the
reflex pages talk about what happens when a reflex persists: today's „pokud přetrvává…"
lists are only placeholders and the specialist decides the final form (see „Not a
medical tool").

### Reflex guide — „Primární reflexy" (Průvodce reflexy)

- One continuous scrollable educational page.
- Intro „Co jsou primární reflexy?" with an illustration and „Více o primárních reflexech"
  (expanded by default), followed by a parent disclaimer.
- „Přehled témat" lists chapter cards that scroll to the matching section. Each section
  ends with a „Zpět na přehled" link.
- Placeholder chapters:
  1. Jak reflexy fungují
  2. Vývoj dítěte a pohyb
  3. Přehled jednotlivých reflexů
  4. Časté otázky rodičů
- Content is placeholder until it is reviewed by an expert.

### Exercise library — „Cviky" / „Knihovna cviků"

- „Prohlédni si cviky a seznam se s tím, jak se provádějí."
- **Only the exercises of the current series** (agreed 2026-11-15), possibly with their
  variants. After the switch to the next series, the library shows the new series.
- **Two kinds of video** (agreed 2026-11-15):
  - **Exercise videos** (the player) are for the child: one character, no expert
    explanations, each exercise repeated as many times as the child should do it.
  - **Library videos** are for the parent: a specialist next to the person exercising
    shows the exercise once and explains it, for example what to watch out for and
    which muscles stretch.
- Grid of cards in a photo-gallery style, about 3 per row, showing only the thumbnail and
  the name.
- Placeholder exercises: Houpání v klubíčku, Pomalé převalování, Pohyb do stran,
  Klidné natažení, Kočičí protažení, Hnízdečko v lehu.
- **Detail:** large video preview, title, short description, a „Jak na to" section with
  room for instructions and safety notes, and a back link „Zpět do knihovny".

### My therapist — „Můj terapeut" (phase 2)

Contact for the family's therapist: name, address and phone (tap to call).

Before the app is linked to a therapist, the parent must confirm consent to share their
exercise records with the therapist. Without this consent the app is not linked. Notes
are never shared (see „Notes").

The booked visit („kontrola") with its date and time comes from the therapist and shows
in „Kalendář" (see „Calendar", therapy visit day).

When the therapist ends the therapy, the plan disappears from the app and the parent sees
a short message: „Program máte odcvičený. Další postup proberte se svým terapeutem."

### Settings — „Nastavení"

Opens from the three-dots icon in the tab header (there is no separate „Více" menu,
changed 2026-11-23). A plain list of rows, without the tab bar. Rows, look and behaviour
in detail: [SETTINGS_PLAN.md](SETTINGS_PLAN.md).

- **Phase 1, in this order:**
  - **Zpětná vazba** — opens the phone's e-mail app (`mailto:`, no backend) with the
    subject and the app version filled in.
  - **Vzhled** — „Světlý", „Tmavý", „Podle systému" on its own screen.
  - **Smazat data** — deletes the exercise records and notes **of the chosen profile**
    (the other profiles stay, decided 2026-12-19) after a confirmation on its own screen. Replaces the development skull button before release.
  - **O aplikaci** — a screen with the logo, the version, a few short sentences (what the
    app is, the data stay in the phone) and a link to the project website. No terms of
    use and no privacy policy for now; Google Play will need a privacy-policy link before
    release.
- **Later (still phase 1):** **Připomínky** — a toggle „Připomínat cvičení" and a time
  picker „Čas upozornění" (default 18:00), with „Vyber si čas, který vám doma vyhovuje."
  The time picker is inactive when reminders are off. Also „Novinky ve verzi".
- **Phase 2:** **Můj účet** — the signed-in e-mail, „Údaje účtu", „Změna hesla",
  „Odhlásit se". **The profile also ends up here** (agreed 2026-11-15): whatever the
  removed „Profil" tab was meant to hold (the therapist part in phase 2) goes into
  Nastavení, not into a tab and not into „Průvodce", which stays a general encyclopedia.
  Switching between child profiles stays on the avatar in the header.
- **Not in Settings** (decided 2026-11-23): sounds and vibrations, rating the app,
  sharing, exercise settings (tempo, length), export, bigger font.

## 6. Data model (derived)

In phase 1 everything is stored locally on the device with AsyncStorage, behind the
`storage/records.js` module. So far it saves only the list of days with exercise
(`'yyyy-MM-dd'` strings), written when the „Hotovo" screen opens. The full exercise record
below (series, day, exercise, status) replaces it when the manual record is built.

- **Settings:** appearance (`light` / `dark` / `system`), reminder enabled and reminder
  time.
- **Account (family)** (phase 2): e-mail and password. Settings and records sync to it.
- **Child profile:** nickname and avatar picture only. Exercise records, notes and
  program progress belong to a profile. Phase 1 (section 1): two fixed profiles in
  `data/profiles.js`, each with its program; the chosen profile's id is remembered on
  the device. Each profile has its own storage keys (`exerciseRecords-<id>`,
  `notes-<id>`).
- **Things needed:** per program, a list of things for „Co budeme potřebovat" (name and
  picture).
- **Program:** series in a fixed order. Each series has a set of exercises (usually 4)
  and a length (the number of exercise days, usually 30) set by the therapist; in phase 1
  it is a value in `data/`.
- **Current series:** which series the parent has chosen and the date they started it.
- **Exercise:** id, name, short description, video (a bundled asset in phase 1 and a URL in
  phase 2), instructions for the parent,
  „Na co si dát pozor" (safety notes), and duration.
- **Exercise record:** date (can be in the past), series, exercise, and status
  (completed or skipped).
- **Note:** id, date (the day it was written), text, label (an exercise of the current
  series, or none for „Obecně") and ticked („probráno") yes/no. A day can have several.
  All notes are deleted when the series changes.
- **Derived values:** day exercised and how many days the current series has been running.

## 7. Exercise videos

Rules for filming and preparing the real exercise videos. The files in `assets/videos/`
are placeholders from Pexels (author Ivan S) and will be replaced.

**Filming**

- **Portrait, 9:16** (phone held upright). The player fills the whole portrait screen
  (`contentFit="cover"`), so phones with a taller screen crop a little at the sides.
- The child (and the parent, if they help) is fully in frame for the whole exercise.
  Keep a little space around them, nothing important at the edges: the progress segments
  and the back arrow sit over the top of the video and the controls over the bottom.
- The same calm background, light and camera position for all exercises, so the videos
  look consistent.
- The phone stands on a tripod, not hand-held.
- One exercise per video, 20–40 s. It starts directly with the movement: no intro, logo
  or outro.
- No text in the video. The name and instructions are shown in the app.
- Record in 1080p or 4K and keep the originals outside the repository. The app only gets
  compressed copies.

**Export for the app**

- MP4, H.264, 720×1280 (portrait), 24–30 fps, no sound track. Sound is not decided yet; if voice
  instructions are added, use AAC mono at 96 kbit/s.
- Target size is about **2–3 MB per 30 s** of video.
- File names in English, lowercase, kebab-case, named after the exercise
  (`starfish.mp4`).
- ffmpeg command used for the placeholders:

  ```bash
  ffmpeg -i original.mp4 -an -vf scale=720:1280 -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart starfish.mp4
  ```

**App size**

- Keep all bundled videos together **under about 100 MB**. App stores get stricter above
  about 200 MB for the whole download.
- Estimate: 30 different exercises × 2.5 MB ≈ 75 MB.
- If the total grows past 100 MB, don't lower the quality further. Load the videos from the
  backend instead (planned for phase 2).
- Videos make the git repository grow. Commit only the final compressed files, never the
  originals.

## 8. Open questions and known inconsistencies

- **Profiles and „Co budeme potřebovat" (planned 2026-11-30), still open:**
  - The list of things needed for each program, and whether the pictures are drawn or
    photographed.
  - The doll videos (greeting, „Co budeme potřebovat" for each program, „Pojďme
    cvičit") are made by the user; until then a still picture of the doll.
  - Miuška's 8 vestibular videos are already portrait 720×1280 (the user cropped
    them), but together about 78 MB, about twice the 2–3 MB per 30 s target (section 7).
    Compress them at the end, with the other videos.
  - The vestibular videos show the child's face: fine for testing at home, consent is
    needed before anyone else gets the app. The GitHub repository is public, so
    the videos in `assets/videos/vestibular/` are in `.gitignore` (2026-12-19; the empty
    folder stays in git with a `.gitkeep`). They stay only on the user's disk and play in
    Expo Go. `data/profiles.js` finds them with `require.context`, so a copy from GitHub
    (e.g. for mentors) still starts: there Miuška plays Tester's videos instead. An EAS
    build gets only what git keeps, so an APK has no Miuška videos either; before an APK
    with her program, decide how (e.g. an `.easignore` that lets the videos into the
    private build).
  - Miuška has 8 exercises, so the notes panel in „Kalendář" has 9 label chips. On a
    small phone with the keyboard open they wrap into about 5 rows and hide the notes.
    Options: the chips in one row that scrolls sideways, or no keyboard until the parent
    taps the field. To decide together with the notes keyboard fix.

- **Colors are not final.** See [DESIGN.md](DESIGN.md).
- Exercise detail, reflex guide chapters and „Na co si dát pozor" contain placeholder or
  garbage text in Stitch. The guide shows 4 chapters in the overview but 5 in the body.
- Stitch has several duplicate variants of the player and rest screens (the rest screen
  is not built: the breaks are in the videos). One screen,
  „Cvičení a deník reflexů", is just a copy of the welcome screen.
- Some Stitch screens have leftover English or unaccented labels („Auth Login",
  „Exercise Calendar", „Zaznam Cviceni").
- Where the parent moves to the next series is still to design (not on „Vaše cesta"). The
  separate series detail screen was dropped.
- „Vaše cesta", still open: which stages a series longer or shorter than about 30
  exercises shows (proposal for a longer one: the shrub blooms more each week), and what
  the path shows when the family goes on after the set length (proposal: more circles
  after the tree).
- Colors on Home: green means „today" there, while in „Kalendář" the same soft green
  means „exercised". Chosen on purpose; revisit if parents find it confusing.
- Bundled videos increase the app size. See the limits in section 7 and check them once
  the real videos exist.
- Sound in exercise videos (none, music or voice instructions) is not decided.
- Notes (concept agreed 2026-11-08, see „Notes"): the exercise names for the labels are
  placeholders until the real program exists; the final tab title („Na konzultaci"?) and
  texts; a marker for days with notes in the month grid (needs a custom day component).
- **Notes, open after the UX review (2026-11-15):**
  - 🟡 **Own task:** the writing field must always stay above the keyboard. In the notes
    panel on a small phone (360×640) only the chips fit; `RESERVED_HEIGHT` in
    `NotesSheet.jsx` ignores `insets.bottom`. Also still to try in the next APK build:
    `"softwareKeyboardLayoutMode": "pan"` (see DESIGN.md „Notes list").
  - 🟢 Small items: pressed state on the card titles, the title row height jumps, long
    label names need `flexShrink`, accessibility labels, functional `setNotes`, stale
    comments, an unused `title` style in the calendar. And a question: the edit field
    border (`textAlt`) vs the new-note field's soft border.
  - Decided to keep: the ticked text in `secondary` (3.3 : 1 contrast).
- **Next tasks** (agreed 2026-11-07, each one on its own):
  - **Lock today after „Hotovo".** Once today is exercised, Home shouldn't offer
    „Cvičíme dnes" again. Open: a calm message instead of the button (suggested, for
    example „Dnes máte odcvičeno. Další cvičení vás čeká zítra.") or a disabled button;
    whether single videos in the exercise library stay playable; an unfinished workout
    (back arrow in the player) doesn't lock the day.
  - **No way back to the welcome screen.** `app/index.jsx` pushes `/home`, so the welcome
    screen stays at the bottom of the history and Android's back button returns to it.
    Leave it with `dismissTo` or `replace`, like „Hotovo" does.
  - **Build the new Home** from the design in section 5 and [DESIGN.md](DESIGN.md).
- **Avatar from a photo (idea, phase 2).** It would be nice if the parent could also take a
  photo for the profile instead of picking an animal. Open: this goes against the „No data
  about children" rule in section 1 (no photo). If it is ever allowed, it needs a decision
  on whose photo it is, keeping it only on the device (never uploaded) and the parent's
  consent.
- Phase 2: backend, auth provider, video hosting, and what gamification will look like. It has to fit the
  calm tone of the app.
- Phase 2, data sync (noted 2026-11-14): instead of hand-written sync, consider a
  ready-made local-first library that keeps the data on the phone and syncs it with the
  backend: TinyBase, Legend-State, or Expo SQLite with Drizzle. Only `storage/records.js`
  should change; the screens stay as they are.
