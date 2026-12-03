# Settings — „Nastavení"

Agreed 2026-11-23. Mockups were made in the chat (not in Stitch).

## What we decided

- The screen `app/settings/index.jsx` (opens from the three dots in the tab header) is a plain
  list of **four rows**, in this order:

  | Icon (Lucide)  | Title          | Grey subtitle            | Tap opens                 |
  | -------------- | -------------- | ------------------------ | ------------------------- |
  | `Mail`         | Zpětná vazba   | Napište nám e-mail       | a new screen `app/settings/feedback.jsx` |
  | `Moon`         | Vzhled         | the current choice       | a new screen `app/settings/appearance.jsx` |
  | `Trash2`       | Smazat data    | Záznamy i poznámky       | a new screen `app/settings/delete.jsx` |
  | `Info`         | O aplikaci     | Verze 1.0.0              | a new screen `app/settings/about.jsx` |

- **Look of a row** (like a well-known photo app's settings): outline icon, title in
  `fonts.semiBold`, grey subtitle below it, a light chevron on the right. **No card
  around the rows** and no colored circles behind the icons. Icons and text are all in
  the text color, also „Smazat data" (variant C). Rows are split by a 1 px `hairline`
  that runs **the full width, under the icons too**. A tapped row dims to 70 %.
- **Not in Settings** (decided): sounds and vibrations, rating on Google Play, sharing,
  exercise settings (tempo, length), export, bigger font. Reminders and „What's new"
  come later.

### Zpětná vazba

- Since 2026-12-03 its own screen (variant Z1, look in `docs/DESIGN.md` „Settings
  screens"): a short text, „Napsat e-mail" and the address, which a tap copies
  (`expo-clipboard`, added for this).
- Address: **nvs-platform@seznam.cz**.
- No backend: `Linking.openURL('mailto:…?subject=…&body=…')` from
  `react-native`. The parent sends the e-mail from their own account.
- Subject „Zpětná vazba – Hravé reflexy"; the body starts empty and ends with the app
  version (`Constants.expoConfig.version` from `expo-constants`, already installed).
  Subject and body go through `encodeURIComponent` (spaces, diacritics).
- If no e-mail app opens (`openURL` fails), show an `Alert` with the address so the
  parent can copy it.
- Bug reports use the same row; there is no separate „Nahlásit chybu".

### Vzhled and Smazat data — their own screens

- Both open a screen that slides in from the right, like O aplikaci (changed
  2026-12-03 from bottom sheets: settings usually work this way). The look is in
  `docs/DESIGN.md` „Settings screens".
- **Vzhled:** three rows with an icon and a radio, „Světlý", „Tmavý", „Podle systému"
  in one grey group (variant V1, 2026-12-03; preview tiles before). A tap changes the look at once; the
  screen stays open; no button. The choice is saved through
  `storage/records.js` and set with `Appearance.setColorScheme` on start. `app.json`
  needs `userInterfaceStyle: "automatic"`, otherwise dark never turns on. All screens
  must then be checked in the dark palette (it is still a first draft: avatar, the
  „Hotovo" SVGs, the logo).
- **Smazat data:** title „Smazat všechna data?", text „Záznamy cvičení a poznámky se
  smažou.", a safety switch „Rozumím, že to nejde vrátit" (variant S3, 2026-12-03),
  and at the bottom a soft red „Smazat" (left, works only with the switch on) and an
  outlined „Zrušit" (right) side by side (changed 2026-12-03 from a full red button
  with „Zrušit" under it, look in `docs/DESIGN.md`).
  - During development it does what the skull `DevButton` does (brings back the test
    data). Before release it really deletes, and `DevButton.jsx` goes away.
  - This also solves filming mockup videos: with the reset in Settings, the skull can be
    removed from the header earlier.

### O aplikaci (`app/settings/about.jsx`)

A detail screen with a back arrow and the title „O aplikaci". From top to bottom
(variant O2, changed 2026-12-03):

1. the logo (`components/ui/ThemedLogo.jsx`, it switches light / dark itself) and
   „Hravé reflexy na doma"
2. rows like in Nastavení: „Web projektu" with an external-link icon →
   https://nvs-platform.github.io/nvs-web/ (if the browser doesn't open, an `Alert`
   shows the address) and „Verze" with the number
3. „Aplikace nenahrazuje odbornou terapii." (same as the Guide disclaimer) as a quiet
   footer at the bottom

Built 2026-12-02. Dropped the same day: the sentence on what the app is („Pár minut
společného pohybu s dítětem každý den."), „Vaše data zůstávají jen v tomto telefonu." and
the ReactGirls line.

No terms of use and no privacy policy for now — there are none. Google Play will ask for
a privacy-policy link before release; a simple page on the web is enough then.

## Build order

1. `components/settings/SettingsRow.jsx` — dumb row: `icon`, `title`, `subtitle`,
   `onPress`.
2. `app/settings/index.jsx` — the four rows with hairlines between them.
3. Zpětná vazba — `mailto:` with the version, `Alert` fallback.
4. `app/settings/about.jsx` — logo, texts, the web link.
5. Smazat data — `app/settings/delete.jsx` (a sheet until 2026-12-03); in development it
   calls the same reset as `DevButton`.
6. Vzhled — `app/settings/appearance.jsx` (a sheet until 2026-12-03), saving the choice, `Appearance.setColorScheme`, `app.json` to
   `"automatic"`, then a pass over all screens in dark.

After each screen: run the `mobile-ux-reviewer` agent and fix its 🔴 findings.

## Open

- Who writes it: she herself, piece by piece with explanations (steps 1–3 done so).
