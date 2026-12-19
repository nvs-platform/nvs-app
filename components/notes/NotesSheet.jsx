import {
  Keyboard,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import BottomSheet, {
  BottomSheetView,
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@expo/ui/community/bottom-sheet'
import { NotebookPen, X, Trash2 } from 'lucide-react-native'
import { useColors, spacing, typography, radius } from '../../constants/theme'
import ThemedText from '../ui/ThemedText'
import NoteField from './NoteField'
import { useEffect, useState } from 'react'
import useBlurOnKeyboardHide from '../../hooks/useBlurOnKeyboardHide'

// Room for the grab handle, header, a one-line field (48) and gaps when the keyboard
// is open
const RESERVED_HEIGHT = 200
const ONE_LINE_FIELD = 48

// exercises: the chosen profile's exercises, used as note labels
const NotesSheet = ({
  ref,
  dateLabel,
  notes,
  exercises,
  onAdd,
  onDelete,
  onUpdate,
}) => {
  const palette = useColors()
  const insets = useSafeAreaInsets()
  // The back button hides the keyboard: end an edit (it saves) too
  useBlurOnKeyboardHide()
  const labels = ['Obecně', ...exercises]
  const [selectedLabel, setSelectedLabel] = useState('Obecně')
  const [texts, setTexts] = useState({})
  const notesOf = (label) =>
    notes.filter((note) => (note.label || 'Obecně') === label)
  const hasNotes = (label) => notesOf(label).length > 0
  const selectedNotes = notesOf(selectedLabel)

  // Plus or Enter: hands the text up to the calendar and empties the field
  const addNote = () => {
    const text = (texts[selectedLabel] || '').trim()
    // Nothing written (or only spaces): nothing to add
    if (text === '') {
      return
    }
    onAdd([{ label: selectedLabel, text: text }])
    setTexts({ ...texts, [selectedLabel]: '' })
  }

  // Editing in place: the id of the note being edited (null = none) and its text
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')

  const startEditing = (note) => {
    // While editing, a tap on another note only ends the edit; it doesn't open the next one
    if (editingId !== null) {
      endEditing()
      return
    }
    setEditingId(note.id)
    setEditingText(note.text)
  }

  // Ends the edit from a tap somewhere else: saves it and hides the keyboard
  const endEditing = () => {
    finishEditing()
    Keyboard.dismiss()
  }

  // Leaving the field: empty text deletes the note, a changed text is saved
  const finishEditing = () => {
    // Nothing is being edited (e.g. onBlur and closing the panel both call this)
    if (editingId === null) {
      return
    }
    const text = editingText.trim()
    const note = notes.find((item) => item.id === editingId)
    if (text === '') {
      onDelete(editingId)
    } else if (note && text !== note.text) {
      onUpdate(editingId, text, note.label)
    }
    setEditingId(null)
  }

  // On Android the sheet is as tall as its content and ignores the keyboard, so on a
  // small phone the keyboard would cover the field. While the keyboard is open, the
  // chips and the list get a max height and scroll; the field stays visible.
  const { height: windowHeight } = useWindowDimensions()
  const [keyboardHeight, setKeyboardHeight] = useState(0)
  // How tall the field at the bottom is now (it grows with a long note)
  const [fieldHeight, setFieldHeight] = useState(ONE_LINE_FIELD)
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', (event) =>
      setKeyboardHeight(event.endCoordinates.height),
    )
    const hide = Keyboard.addListener('keyboardDidHide', () =>
      setKeyboardHeight(0),
    )
    return () => {
      show.remove()
      hide.remove()
    }
  }, [])
  const scrollMaxHeight =
    windowHeight -
    keyboardHeight -
    insets.top -
    RESERVED_HEIGHT -
    // A longer note makes the field taller (up to 5 lines): the list gets less room
    (fieldHeight - ONE_LINE_FIELD)

  return (
    <BottomSheet
      ref={ref}
      index={-1}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: palette.background }}
      onClose={() => {
        finishEditing()
        const leftovers = labels
          .filter((label) => texts[label]?.trim())
          .map((label) => ({ label: label, text: texts[label].trim() }))
        if (leftovers.length > 0) {
          onAdd(leftovers)
        }
        setSelectedLabel('Obecně')
        setTexts({})
      }}
    >
      {/* The bottom inset keeps the field clear of the phone's navigation bar */}
      <BottomSheetView
        style={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}
      >
        {/* Header: the same apricot icon as the calendar invitation, title, date, close */}
        <View style={styles.header}>
          <View
            style={[
              styles.headerIcon,
              { backgroundColor: palette.pinkSurface },
            ]}
          >
            <NotebookPen size={16} color={palette.tertiaryStrong} />
          </View>
          <View style={styles.headerText}>
            <ThemedText style={styles.title} title={true}>
              Přidat poznámku
            </ThemedText>
            <ThemedText style={[styles.hint, { color: palette.textAlt }]}>
              {dateLabel}
            </ThemedText>
          </View>
          {/* No „Uložit" / „Zrušit": everything saves itself, the cross only closes */}
          <Pressable
            onPress={() => ref.current?.dismiss()}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Zavřít"
            style={({ pressed }) => pressed && styles.pressed}
          >
            <X size={24} color={palette.text} />
          </Pressable>
        </View>

        {/* Chips and (later) the list scroll; the field below stays put, so the
            keyboard never covers it */}
        <BottomSheetScrollView
          style={{ maxHeight: scrollMaxHeight }}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Label chips: „Obecně" first, then the exercises; one is selected */}
          <View style={styles.chips}>
            {labels.map((label) => (
              <Pressable
                key={label}
                onPress={() => {
                  if (editingId !== null) {
                    endEditing()
                  }
                  setSelectedLabel(label)
                }}
                hitSlop={4}
                accessibilityRole="radio"
                accessibilityState={{ selected: selectedLabel === label }}
                accessibilityLabel={
                  hasNotes(label) ? `${label}, má poznámky` : label
                }
                style={({ pressed }) => [
                  styles.chip,
                  // Selected = soft apricot, not blue, so the panel stays calm
                  selectedLabel === label
                    ? {
                        backgroundColor: palette.pinkSurface,
                        borderColor: palette.tertiaryStrong,
                      }
                    : {
                        backgroundColor: palette.background,
                        borderColor: palette.beige,
                      },
                  pressed && styles.pressed,
                ]}
              >
                <ThemedText style={[styles.chipText, { color: palette.text }]}>
                  {label}
                </ThemedText>
                {hasNotes(label) && (
                  <View
                    style={[
                      styles.dot,
                      { backgroundColor: palette.tertiaryStrong },
                    ]}
                  />
                )}
              </Pressable>
            ))}
          </View>

          {/* The notes of the selected label, or a short example while it has none */}
          {selectedNotes.length > 0 ? (
            <View style={styles.list}>
              {selectedNotes.map((note) =>
                note.id === editingId ? (
                  // The row being edited: a field in place of the text, no bin
                  <View
                    key={note.id}
                    style={[
                      styles.noteRow,
                      styles.noteRowEditing,
                      {
                        backgroundColor: palette.background,
                        borderColor: palette.textAlt,
                      },
                    ]}
                  >
                    <BottomSheetTextInput
                      value={editingText}
                      onChangeText={setEditingText}
                      // Leaving the field saves the change
                      onBlur={finishEditing}
                      autoFocus={true}
                      multiline={true}
                      accessibilityLabel="Upravit poznámku"
                      style={[
                        styles.noteText,
                        styles.noteInput,
                        { color: palette.text },
                      ]}
                    />
                  </View>
                ) : (
                  // A normal row: a tap on the text edits it, the bin deletes it
                  <View
                    key={note.id}
                    style={[
                      styles.noteRow,
                      { backgroundColor: palette.greySurface },
                    ]}
                  >
                    <Pressable
                      onPress={() => startEditing(note)}
                      accessibilityRole="button"
                      accessibilityHint="Upravit poznámku"
                      style={styles.noteTextButton}
                    >
                      <ThemedText
                        style={[styles.noteText, { color: palette.text }]}
                      >
                        {note.text}
                      </ThemedText>
                    </Pressable>
                    {/* Deletes just this one note; no confirmation, the parent sees it */}
                    <Pressable
                      onPress={() =>
                        editingId !== null ? endEditing() : onDelete(note.id)
                      }
                      hitSlop={13}
                      accessibilityRole="button"
                      accessibilityLabel={`Smazat poznámku: ${note.text}`}
                      style={({ pressed }) => [
                        styles.bin,
                        pressed && styles.pressed,
                      ]}
                    >
                      <Trash2 size={18} color={palette.textAlt} />
                    </Pressable>
                  </View>
                ),
              )}
            </View>
          ) : (
            <ThemedText style={[styles.example, { color: palette.textAlt }]}>
              Třeba: Po cvičení bolí lýtko.
            </ThemedText>
          )}
        </BottomSheetScrollView>

        {/* The field at the bottom (the same one as in the cards of the „Poznámky" tab);
            the cursor is in it as soon as the panel opens */}
        <View
          onLayout={(event) => setFieldHeight(event.nativeEvent.layout.height)}
        >
          <NoteField
            value={texts[selectedLabel] || ''}
            onChangeText={(text) =>
              setTexts({ ...texts, [selectedLabel]: text })
            }
            onAdd={addNote}
            autoFocus={true}
            accessibilityLabel={`Nová poznámka: ${selectedLabel}`}
          />
        </View>
      </BottomSheetView>
    </BottomSheet>
  )
}

export default NotesSheet

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.screen,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // flex: 1 pushes the cross to the right edge
  headerText: {
    flex: 1,
  },
  title: {
    ...typography.headlineMd,
  },
  hint: {
    ...typography.bodySm,
  },

  scrollContent: {
    gap: spacing.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  // The same border width on every chip, so selecting one doesn't move the others
  chip: {
    minHeight: 40,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  chipText: {
    ...typography.bodyMd,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
  },

  example: {
    ...typography.bodySm,
  },

  pressed: {
    opacity: 0.7,
  },
  // The notes of the selected label: calm grey rows, 6 px apart (DESIGN.md „Notes panel")
  list: {
    gap: 6,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
  },
  noteText: {
    ...typography.bodyMd,
    flex: 1,
  },
  bin: {
    marginTop: 2,
  },
  // The note text is the tap area for editing; flex: 1 keeps the bin on the right
  noteTextButton: {
    flex: 1,
  },
  // The row being edited: the page color with a thin border (DESIGN.md)
  noteRowEditing: {
    borderWidth: 1,
  },
  // Android adds its own padding to a TextInput; the row already has padding
  noteInput: {
    padding: 0,
  },
})
