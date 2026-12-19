import AsyncStorage from '@react-native-async-storage/async-storage'
// Development only (see data/testData.js); delete before release
import { testExerciseRecords, testNotes } from '../data/testData'

// Each profile has its own drawers: 'notes' becomes 'notes-miuska' or 'notes-tester'
const getProfileKey = (key, profileId) => `${key}-${profileId}`

// The name of the "drawer" where the exercise records are saved
const EXERCISE_RECORDS_KEY = 'exerciseRecords'
// Until the parent can switch series („Vaše cesta"), everybody is in series 1
const CURRENT_SERIES = 1

// Only the records of one profile really saved on the device
const getSavedRecords = async (profileId) => {
  const json = await AsyncStorage.getItem(
    getProfileKey(EXERCISE_RECORDS_KEY, profileId),
  )
  if (json === null) {
    return []
  }
  return JSON.parse(json)
}

// Saved records plus test records (test records only for Tester),
// for example [{ date: '2026-11-08', series: 1 }]
export const getExerciseRecords = async (profileId) => {
  const savedRecords = await getSavedRecords(profileId)
  if (profileId !== 'tester') {
    return savedRecords
  }
  return [...testExerciseRecords, ...savedRecords]
}

// Only the records of the series the family does now (for Home)
export const getCurrentSeriesRecords = async (profileId) => {
  const records = await getExerciseRecords(profileId)
  return records.filter((record) => record.series === CURRENT_SERIES)
}

// Only the dates, for the calendar
export const getExercisedDates = async (profileId) => {
  const records = await getExerciseRecords(profileId)
  return records.map((record) => record.date)
}

// Saves one exercised day in the current series (only once per day)
export const addExerciseRecord = async (profileId, date) => {
  // Checks the mock records too, so a mock day can't be recorded twice
  const allRecords = await getExerciseRecords(profileId)
  const alreadySaved = allRecords.some((record) => record.date === date)
  if (!alreadySaved) {
    // Saves only the real records, the mock ones stay out of the drawer
    const savedRecords = await getSavedRecords(profileId)
    savedRecords.push({ date: date, series: CURRENT_SERIES })
    await AsyncStorage.setItem(
      getProfileKey(EXERCISE_RECORDS_KEY, profileId),
      JSON.stringify(savedRecords),
    )
  }
}

// Development only: deletes the saved exercise records of one profile
// (not the mock ones), so the cycle can be tested again
export const clearExerciseRecords = async (profileId) => {
  await AsyncStorage.removeItem(getProfileKey(EXERCISE_RECORDS_KEY, profileId))
}

// The name of the "drawer" where the notes are saved
const NOTES_KEY = 'notes'

// All notes of one profile
export const getNotes = async (profileId) => {
  const json = await AsyncStorage.getItem(getProfileKey(NOTES_KEY, profileId))
  if (json === null) {
    // Other profiles start without notes
    if (profileId !== 'tester') {
      return []
    }
    // Development only: Tester starts with the test notes from data/testData.js
    // (first start, or after the dev reset). Before release: return []
    const startNotes = testNotes.map((note, index) => ({
      id: `test-${index}`,
      date: note.date,
      text: note.text,
      label: note.label,
      discussed: false,
    }))
    await AsyncStorage.setItem(
      getProfileKey(NOTES_KEY, profileId),
      JSON.stringify(startNotes),
    )
    return startNotes
  }
  return JSON.parse(json)
}

// Saves several new notes at once (one for each filled tab in the notes panel)
// newNotes: for example [{ label: null, text: 'Děláme to správně?' }]
// label null means „Obecně"
export const addNotes = async (profileId, date, newNotes) => {
  const notes = await getNotes(profileId)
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
  await AsyncStorage.setItem(
    getProfileKey(NOTES_KEY, profileId),
    JSON.stringify(notes),
  )
}

// Ticks a note off as discussed („probráno"), or unticks it again
export const toggleNoteDiscussed = async (profileId, id) => {
  const notes = await getNotes(profileId)
  const selectedNote = notes.find((note) => note.id === id)
  if (selectedNote) {
    selectedNote.discussed = !selectedNote.discussed
  }
  await AsyncStorage.setItem(
    getProfileKey(NOTES_KEY, profileId),
    JSON.stringify(notes),
  )
}

// Changes the text and the label of one note (from the notes panel)
export const updateNote = async (profileId, id, text, label) => {
  const notes = await getNotes(profileId)
  const selectedNote = notes.find((note) => note.id === id)
  if (selectedNote) {
    selectedNote.text = text
    selectedNote.label = label
  }
  await AsyncStorage.setItem(
    getProfileKey(NOTES_KEY, profileId),
    JSON.stringify(notes),
  )
}

// Deletes one note (from the notes panel, after the parent confirms it)
export const deleteNoteById = async (profileId, id) => {
  const notes = await getNotes(profileId)
  const remainingNotes = notes.filter((note) => note.id !== id)
  await AsyncStorage.setItem(
    getProfileKey(NOTES_KEY, profileId),
    JSON.stringify(remainingNotes),
  )
}

// Deletes all notes of one profile (when the parent switches to the next series;
// for now also the dev button, to clear old test notes)
export const clearNotes = async (profileId) => {
  await AsyncStorage.removeItem(getProfileKey(NOTES_KEY, profileId))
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

// The name of the "drawer" where the chosen profile is saved
const PROFILE_KEY = 'profileId'

// The id of the profile the parent chose last ('tester' or 'miuska', see data/profiles.js).
// Nothing chosen yet means Tester, the first profile.
export const getProfileId = async () => {
  const profileId = await AsyncStorage.getItem(PROFILE_KEY)
  return profileId ?? 'tester'
}

// Saves the chosen profile, so the app opens with it next time
export const saveProfileId = async (profileId) => {
  await AsyncStorage.setItem(PROFILE_KEY, profileId)
}
