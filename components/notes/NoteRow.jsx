import { useState } from 'react'
import { Pressable, StyleSheet, TextInput, View } from 'react-native'
import { Check, Trash2 } from 'lucide-react-native'
import ThemedText from '../ui/ThemedText'
import { useColors, typography, spacing } from '../../constants/theme'

// One note in the notes list: the „probráno" checkbox, the text and a bin.
// A tap on the text edits it in place; the screen decides which row is being edited.
const NoteRow = ({
  note,
  onToggle,
  isEditing,
  onStartEditing,
  onFinishEditing,
  onDelete,
}) => {
  const palette = useColors()
  const [draft, setDraft] = useState(note.text)

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        hitSlop={12}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: note.discussed }}
        accessibilityLabel="Probráno"
        // A discussed note is the quietest thing in the card: an empty circle with a
        // light sage border and a sage check, never the blue of the main buttons
        style={[
          styles.checkbox,
          {
            borderColor: note.discussed
              ? palette.secondarySoft
              : palette.primary,
          },
        ]}
      >
        {note.discussed && (
          <Check size={14} color={palette.secondary} strokeWidth={3} />
        )}
      </Pressable>

      {isEditing ? (
        // The row being edited: a field with the full text, no bin
        <TextInput
          value={draft}
          onChangeText={setDraft}
          // Leaving the field (any tap elsewhere closes the keyboard) saves it
          onBlur={() => onFinishEditing(draft)}
          autoFocus={true}
          multiline={true}
          accessibilityLabel="Upravit poznámku"
          style={[
            styles.input,
            {
              color: palette.text,
              backgroundColor: palette.background,
              borderColor: palette.textAlt,
            },
          ]}
        />
      ) : (
        <>
          {/* A tap on the text edits it; a ticked note is done, so it can't be edited */}
          <Pressable
            onPress={() => {
              setDraft(note.text)
              onStartEditing()
            }}
            disabled={note.discussed}
            accessibilityRole="button"
            accessibilityHint={note.discussed ? undefined : 'Upravit poznámku'}
            style={styles.textButton}
          >
            <ThemedText
              // A new key when the state changes draws the text again: Android
              // sometimes doesn't redraw the line-through on an existing text
              key={note.discussed ? 'discussed' : 'open'}
              style={[
                styles.text,
                note.discussed && styles.discussedText,
                note.discussed && { color: palette.secondary },
              ]}
            >
              {note.text}
            </ThemedText>
          </Pressable>

          {/* Deletes just this one note, ticked or not; no confirmation */}
          <Pressable
            onPress={onDelete}
            hitSlop={13}
            accessibilityRole="button"
            accessibilityLabel={`Smazat poznámku: ${note.text}`}
            style={({ pressed }) => [styles.bin, pressed && { opacity: 0.7 }]}
          >
            <Trash2 size={18} color={palette.textAlt} />
          </Pressable>
        </>
      )}
    </View>
  )
}

export default NoteRow

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    // 10 + 10: a one-line row is 42 px, so the 44 px touch areas of the checkbox and
    // the bin barely reach the next row
    paddingVertical: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },

  text: {
    ...typography.bodyMd,
  },
  discussedText: {
    textDecorationLine: 'line-through',
  },
  // The note text is the tap area for editing; flex: 1 keeps the bin on the right edge
  textButton: {
    flex: 1,
  },
  bin: {
    marginTop: 2,
  },
  // The row being edited: a field with the full text (DESIGN.md „Notes list")
  input: {
    ...typography.bodyMd,
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
})
