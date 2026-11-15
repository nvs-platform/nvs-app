// Development only: all test data in one place. Delete this file before release,
// together with the dev button (components/DevButton.jsx) and the test parts of
// storage/records.js (the import, `...testExerciseRecords` and the start notes in
// getNotes, which then returns []).

// Exercise records that are never saved: storage/records.js mixes them in when it
// reads, so Home and the calendar aren't empty and the reset doesn't delete them
export const testExerciseRecords = [
  { date: '2026-11-05', series: 1 },
  { date: '2026-11-06', series: 1 },
]

// Starting notes: storage/records.js saves them the first time it finds no notes
// (first start, or after the dev button deleted them), so they are there from the
// start and can be ticked off, edited and deleted like real ones. They are on the
// test exercised days above, so the calendar shows them too. label null = „Obecně"
export const testNotes = [
  {
    date: '2026-11-05',
    label: null,
    text: 'Děláme tenhle cvik správně? Nevím, jestli má mít ruce nahoře.',
  },
  {
    date: '2026-11-05',
    label: 'Hvězdice',
    text: 'Hvězdice ho nebaví, vydrží jen chvilku.',
  },
  {
    date: '2026-11-06',
    label: null,
    text: 'Stěžoval si na bolest v lýtku.',
  },
]
