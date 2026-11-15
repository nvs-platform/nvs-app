import { View, ScrollView, StyleSheet } from 'react-native'
import { useRef, useCallback, useState } from 'react'
import { Calendar } from 'react-native-calendars'
import { format, parseISO } from 'date-fns'
import { cs } from 'date-fns/locale'
import { useFocusEffect } from 'expo-router'

//themed components
import ThemedView from '../../components/ThemedView'
import Spacer from '../../components/Spacer'
import {
  useColors,
  fonts,
  spacing,
  typography,
  radius,
} from '../../constants/theme'
import ThemedText from '../../components/ThemedText'
import ThemedCard from '../../components/ThemedCard'
import ThemedButton from '../../components/ThemedButton'
import NotesSheet from '../../components/NotesSheet'

//storage
import {
  getExercisedDates,
  getNotes,
  addNotes,
  deleteNoteById,
  updateNote,
} from '../../storage/records'
import { Plus, NotebookPen } from 'lucide-react-native'

const CalendarScreen = () => {
  const palette = useColors()
  // Remote control for the notes panel: present() opens it, dismiss() closes it
  const notesSheetRef = useRef(null)
  const openNotesSheet = () => notesSheetRef.current?.present()

  const [selectedDate, setSelectedDate] = useState('')

  const [exercisedDates, setExercisedDates] = useState([])
  const [notes, setNotes] = useState([])

  const loadRecords = async () => {
    const dates = await getExercisedDates()
    setExercisedDates(dates)
    const savedNotes = await getNotes()
    setNotes(savedNotes)
  }

  // Which month the calendar shows: the arrows change it, opening the tab sets it back to today
  const [shownMonth, setShownMonth] = useState('')

  // The tab stays mounted, so every time it opens: today selected and shown
  useFocusEffect(
    useCallback(() => {
      loadRecords()
      const today = format(new Date(), 'yyyy-MM-dd')
      setSelectedDate(today)
      setShownMonth(today)
    }, []),
  )

  const selectedLabel =
    selectedDate !== ''
      ? format(parseISO(selectedDate), 'd. MMMM', { locale: cs })
      : ''

  const isExercised = exercisedDates.includes(selectedDate)
  const dayNotes = notes.filter((note) => note.date === selectedDate)
  const saveNotes = async (newNotes) => {
    await addNotes(
      selectedDate,
      newNotes.map((note) => ({
        label: note.label === 'Obecně' ? null : note.label,
        text: note.text,
      })),
    )
    loadRecords()
  }

  const deleteNote = async (id) => {
    await deleteNoteById(id)
    loadRecords()
  }

  const updateNoteText = async (id, text, label) => {
    await updateNote(id, text, label)
    loadRecords()
  }

  const markedDates = {}
  exercisedDates.forEach((date) => {
    markedDates[date] = {
      customStyles: {
        container: { backgroundColor: palette.mutedSurface },
      },
    }
  })
  markedDates[selectedDate] = { selected: true }

  return (
    <ThemedView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Spacer height={24} />
        <Calendar
          initialDate={shownMonth}
          onMonthChange={(month) => setShownMonth(month.dateString)}
          firstDay={1}
          markingType="custom"
          onDayPress={(day) => setSelectedDate(day.dateString)}
          markedDates={markedDates}
          theme={{
            calendarBackground: palette.card,
            monthTextColor: palette.text,
            textSectionTitleColor: palette.textAlt,
            dayTextColor: palette.text,
            todayTextColor: palette.primary,
            arrowColor: palette.primary,
            selectedDayBackgroundColor: palette.primary,
            selectedDayTextColor: palette.onPrimary,
          }}
        />
        <Spacer height={24} />
        {selectedDate !== '' && (
          <>
            {/* Card 1: the date and whether there was an exercise.
                Exercised days get the same soft green as their circle in the calendar. */}
            <ThemedCard
              style={isExercised && { backgroundColor: palette.mutedSurface }}
            >
              <ThemedText style={styles.dayDate}>{selectedLabel}</ThemedText>
              <ThemedText style={styles.dayStatus} title={true}>
                {isExercised ? 'Odcvičeno' : 'Zatím bez záznamu'}
              </ThemedText>
            </ThemedCard>
            <Spacer height={12} />
            {/* Invitation to notes: only on exercised days, right after exercising */}
            {isExercised && (
              <View
                style={[
                  styles.invite,
                  { backgroundColor: palette.greySurface },
                ]}
              >
                {/* Small apricot icon next to the question, not above it */}
                <View style={styles.inviteRow}>
                  <View
                    style={[
                      styles.inviteIcon,
                      { backgroundColor: palette.pinkSurface },
                    ]}
                  >
                    <NotebookPen size={20} color={palette.tertiaryStrong} />
                  </View>
                  <ThemedText style={styles.inviteText}>
                    Napadlo vás při cvičení něco, na co se chcete zeptat?
                  </ThemedText>
                </View>
                <ThemedButton
                  title="Přidat poznámku"
                  icon={Plus}
                  count={dayNotes.length}
                  onPress={openNotesSheet}
                  accessibilityLabel={
                    dayNotes.length > 0
                      ? `Přidat poznámku, zapsáno: ${dayNotes.length}`
                      : 'Přidat poznámku'
                  }
                />
              </View>
            )}
          </>
        )}
      </ScrollView>

      <NotesSheet
        ref={notesSheetRef}
        dateLabel={selectedLabel}
        notes={dayNotes}
        onAdd={saveNotes}
        onDelete={deleteNote}
        onUpdate={updateNoteText}
      />
    </ThemedView>
  )
}

export default CalendarScreen

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    paddingHorizontal: spacing.screen,
    paddingBottom: 24,
  },
  dayDate: {
    fontSize: 15,
  },
  dayStatus: {
    fontFamily: fonts.bold,
    fontSize: 19,
    lineHeight: 26,
  },
  title: {
    ...typography.headlineLg,
    alignSelf: 'flex-start',
  },
  // Grey card like the label cards in „Poznámky"
  invite: {
    borderRadius: 20,
    padding: spacing.md,
    gap: spacing.md,
  },
  inviteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  inviteIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // flex: 1 lets the text wrap next to the icon instead of running off the card
  inviteText: {
    flex: 1,
    ...typography.bodyMd,
  },
})
