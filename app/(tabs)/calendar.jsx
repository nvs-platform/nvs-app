import { View, ScrollView, StyleSheet } from 'react-native'
import { useRef, useCallback, useState } from 'react'
import { Calendar } from 'react-native-calendars'
import { format, parseISO } from 'date-fns'
import { cs } from 'date-fns/locale'
import { useFocusEffect } from 'expo-router'

//themed components
import ThemedView from '../../components/ui/ThemedView'
import Spacer from '../../components/ui/Spacer'
import {
  useColors,
  fonts,
  spacing,
  typography,
  radius,
  getTabBarSpace,
} from '../../constants/theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import ThemedText from '../../components/ui/ThemedText'
import ThemedCard from '../../components/ui/ThemedCard'
import ThemedButton from '../../components/ui/ThemedButton'
import NotesSheet from '../../components/notes/NotesSheet'
import { useProfile } from '../../hooks/useProfile'

//storage
import {
  getExercisedDates,
  getNotes,
  addNotes,
  deleteNoteById,
  updateNote,
} from '../../storage/records'
import { Plus, NotebookPen, Check, Sunrise } from 'lucide-react-native'

const CalendarScreen = () => {
  const palette = useColors()
  const insets = useSafeAreaInsets()
  // The chosen profile (switched with the avatar in the header)
  const { profile } = useProfile()
  // Remote control for the notes panel: present() opens it, dismiss() closes it
  const notesSheetRef = useRef(null)
  const openNotesSheet = () => notesSheetRef.current?.present()

  const [selectedDate, setSelectedDate] = useState('')

  const [exercisedDates, setExercisedDates] = useState([])
  const [notes, setNotes] = useState([])

  const loadRecords = async () => {
    const dates = await getExercisedDates(profile.id)
    setExercisedDates(dates)
    const savedNotes = await getNotes(profile.id)
    setNotes(savedNotes)
  }

  // Which month the calendar shows: the arrows change it, opening the tab sets it back to today
  const [shownMonth, setShownMonth] = useState('')

  // The tab stays mounted, so every time it opens (or the parent switches the
  // profile while it is open): today selected and shown
  useFocusEffect(
    useCallback(() => {
      loadRecords()
      const today = format(new Date(), 'yyyy-MM-dd')
      setSelectedDate(today)
      setShownMonth(today)
    }, [profile.id]),
  )

  const selectedLabel =
    selectedDate !== ''
      ? format(parseISO(selectedDate), 'd. MMMM', { locale: cs })
      : ''

  const isExercised = exercisedDates.includes(selectedDate)
  // 'yyyy-MM-dd' texts compare like dates, so < and > tell past and future
  const today = format(new Date(), 'yyyy-MM-dd')
  const isFuture = selectedDate > today

  let dayStatus = ''
  if (isExercised) {
    dayStatus = 'Odcvičeno'
  } else if (selectedDate < today) {
    dayStatus = 'Bez záznamu'
  } else if (selectedDate === today) {
    dayStatus = 'Zatím bez záznamu'
  }

  const dayNotes = notes.filter((note) => note.date === selectedDate)
  const saveNotes = async (newNotes) => {
    await addNotes(
      profile.id,
      selectedDate,
      newNotes.map((note) => ({
        label: note.label === 'Obecně' ? null : note.label,
        text: note.text,
      })),
    )
    loadRecords()
  }

  const deleteNote = async (id) => {
    await deleteNoteById(profile.id, id)
    loadRecords()
  }

  const updateNoteText = async (id, text, label) => {
    await updateNote(profile.id, id, text, label)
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
      <ScrollView
        contentContainerStyle={[
          styles.container,
          // Room for the floating tab bar, which lies over the screen
          { paddingBottom: getTabBarSpace(insets.bottom) + spacing.lg },
        ]}
      >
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
              style={[
                styles.dayCard,
                { borderColor: palette.beige },
                isExercised && {
                  backgroundColor: palette.mutedSurface,
                  borderColor: palette.mutedSurface,
                },
              ]}
            >
              {/* Watermark: first in the JSX, so it lies behind the text.
                  Only decoration, the screen reader reads just the date and the status. */}
              {(isExercised || isFuture) && (
                <View
                  style={styles.watermark}
                  pointerEvents="none"
                  importantForAccessibility="no-hide-descendants"
                  accessibilityElementsHidden={true}
                >
                  {isExercised ? (
                    <Check size={96} color={palette.mutedWatermark} />
                  ) : (
                    <Sunrise size={96} color={palette.cardWatermark} />
                  )}
                </View>
              )}
              <ThemedText style={styles.dayDate}>{selectedLabel}</ThemedText>
              {/* Always rendered, also empty on a future day, so the card has the same
                  height in every state even with a bigger system font */}
              <ThemedText
                style={styles.dayStatus}
                title={true}
                importantForAccessibility={dayStatus === '' ? 'no' : 'auto'}
                accessibilityElementsHidden={dayStatus === ''}
              >
                {dayStatus === '' ? ' ' : dayStatus}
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
        exercises={profile.exercises}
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
  },
  // The same height in every state, so the card doesn't jump when another day is tapped.
  // overflow: 'hidden' cuts the watermark off at the card edge.
  dayCard: {
    minHeight: 100,
    overflow: 'hidden',
    borderWidth: 1,
  },
  // Big icon at the right edge, vertically centred, partly outside the card
  watermark: {
    position: 'absolute',
    right: -spacing.lg,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  dayDate: {
    fontSize: 15,
  },
  dayStatus: {
    ...typography.headlineSm,
    fontFamily: fonts.bold,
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
