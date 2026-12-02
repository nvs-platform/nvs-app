import AsyncStorage from '@react-native-async-storage/async-storage'
// Development only (see data/testData.js); delete before release
import { testExerciseRecords, testNotes } from '../data/testData'

// The name of the "drawer" where the exercise records are saved
const EXERCISE_RECORDS_KEY = 'exerciseRecords'
// Until the parent can switch series („Vaše cesta"), everybody is in series 1
const CURRENT_SERIES = 1

// Only the records really saved on the device
const getSavedRecords = async () => {
  const json = await AsyncStorage.getItem(EXERCISE_RECORDS_KEY)
  if (json === null) {
    return []
  }
  return JSON.parse(json)
}

// Saved records plus test records,
// for example [{ date: '2026-11-08', series: 1 }]
export const getExerciseRecords = async () => {
  const savedRecords = await getSavedRecords()
  return [...testExerciseRecords, ...savedRecords]
}

// Only the records of the series the family does now (for Home)
export const getCurrentSeriesRecords = async () => {
  const records = await getExerciseRecords()
  return records.filter((record) => record.series === CURRENT_SERIES)
}

// Only the dates, for the calendar
export const getExercisedDates = async () => {
  const records = await getExerciseRecords()
  return records.map((record) => record.date)
}

// Saves one exercised day in the current series (only once per day)
export const addExerciseRecord = async (date) => {
  // Checks the mock records too, so a mock day can't be recorded twice
  const allRecords = await getExerciseRecords()
  const alreadySaved = allRecords.some((record) => record.date === date)
  if (!alreadySaved) {
    // Saves only the real records, the mock ones stay out of the drawer
    const savedRecords = await getSavedRecords()
    savedRecords.push({ date: date, series: CURRENT_SERIES })
    await AsyncStorage.setItem(
      EXERCISE_RECORDS_KEY,
      JSON.stringify(savedRecords),
    )
  }
}

// Development only: deletes the saved exercise records (not the mock ones),
// so the cycle can be tested again
export const clearExerciseRecords = async () => {
  await AsyncStorage.removeItem(EXERCISE_RECORDS_KEY)
}

// The name of the "drawer" where the notes are saved
const NOTES_KEY = 'notes'

// All notes saved on the device
export const getNotes = async () => {
  const json = await AsyncStorage.getItem(NOTES_KEY)
  if (json === null) {
    // Development only: no notes saved yet (first start, or after the dev reset),
    // so start with the test notes from data/testData.js. Before release: return []
    const startNotes = testNotes.map((note, index) => ({
      id: `test-${index}`,
      date: note.date,
      text: note.text,
      label: note.label,
      discussed: false,
    }))
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(startNotes))
    return startNotes
  }
  return JSON.parse(json)
}

// Saves several new notes at once (one for each filled tab in the notes panel)
// newNotes: for example [{ label: null, text: 'Děláme to správně?' }]
// label null means „Obecně"
export const addNotes = async (date, newNotes) => {
  const notes = await getNotes()
  newNotes.forEach((newNote, index) => {
    notes.push({
      // Time + order + a random part, so two saves in the same millisecond
      // still get different ids
      id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 8)}`,
      date: date,
      text: newNote.text,
      label: newNote.label,
      discussed: false,
    })
  })
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes))
}

// Ticks a note off as discussed („probráno"), or unticks it again
export const toggleNoteDiscussed = async (id) => {
  const notes = await getNotes()
  const selectedNote = notes.find((note) => note.id === id)
  if (selectedNote) {
    selectedNote.discussed = !selectedNote.discussed
  }
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes))
}

// Changes the text and the label of one note (from the notes panel)
export const updateNote = async (id, text, label) => {
  const notes = await getNotes()
  const selectedNote = notes.find((note) => note.id === id)
  if (selectedNote) {
    selectedNote.text = text
    selectedNote.label = label
  }
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes))
}

// Deletes one note (from the notes panel, after the parent confirms it)
export const deleteNoteById = async (id) => {
  const notes = await getNotes()
  const remainingNotes = notes.filter((note) => note.id !== id)
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(remainingNotes))
}

// Deletes all notes (when the parent switches to the next series;
// for now also the dev button, to clear old test notes)
export const clearNotes = async () => {
  await AsyncStorage.removeItem(NOTES_KEY)
}
// The name of the "drawer" where the chosen look is saved
const APPEARANCE_KEY = 'appearance'

// The look the parent chose in Nastavení: 'light', 'dark' or 'auto' (like the phone).
// Nothing chosen yet means 'auto'.
export const getAppearance = async () => {
  const appearance = await AsyncStorage.getItem(APPEARANCE_KEY)
  return appearance ?? 'auto'
}

// Saves the chosen look
export const saveAppearance = async (appearance) => {
  await AsyncStorage.setItem(APPEARANCE_KEY, appearance)
}
