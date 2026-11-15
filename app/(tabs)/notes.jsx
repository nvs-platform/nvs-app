import { Keyboard, Pressable, ScrollView, StyleSheet, View } from 'react-native'
import { useColors, spacing, typography, radius } from '../../constants/theme'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useFocusEffect } from 'expo-router'
import { format } from 'date-fns'
import { ChevronDown, ChevronUp, Plus } from 'lucide-react-native'

//themed components
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import NoteRow from '../../components/NoteRow'
import NoteField from '../../components/NoteField'

//storage and data
import {
  getNotes,
  toggleNoteDiscussed,
  updateNote,
  deleteNoteById,
  addNotes,
} from '../../storage/records'
import { seriesExercises } from '../../data/seriesExercises'
import useBlurOnKeyboardHide from '../../hooks/useBlurOnKeyboardHide'

const NotesScreen = () => {
  const [collapsedLabels, setCollapsedLabels] = useState([])
  const [notes, setNotes] = useState([])
  const palette = useColors()
  // The back button hides the keyboard: end the edit or the writing (it saves) too
  useBlurOnKeyboardHide()

  // Loads the saved notes: unticked first, ticked („probráno") under them, newest
  // first in both. Only here the order changes: when the tab is opened and after
  // adding a note, never right after ticking or editing
  const loadNotes = async () => {
    const savedNotes = await getNotes()
    savedNotes.sort((a, b) => b.date.localeCompare(a.date))
    const openNotes = savedNotes.filter((note) => !note.discussed)
    const doneNotes = savedNotes.filter((note) => note.discussed)
    setNotes([...openNotes, ...doneNotes])
  }

  // Tab screens stay mounted, so load again every time the tab is opened
  useFocusEffect(
    useCallback(() => {
      loadNotes()
    }, []),
  )

  // Ticks a note off as discussed („probráno"), or unticks it again. Only that one
  // note changes in the state, so it stays under the finger (no reload, no re-sort)
  const toggleDiscussed = async (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, discussed: !note.discussed } : note,
      ),
    )
    await toggleNoteDiscussed(id)
  }

  // Editing in place, like in the notes panel: the id of the note being edited
  const [editingId, setEditingId] = useState(null)

  // Leaving the field: empty text deletes the note, a changed text is saved
  const finishEditing = async (note, text) => {
    setEditingId(null)
    const newText = text.trim()
    if (newText === '') {
      // Empty text deletes the note, the same as the bin
      deleteNote(note.id)
    } else if (newText !== note.text) {
      // Only this note's text changes in the state; it stays in its place
      setNotes(
        notes.map((item) =>
          item.id === note.id ? { ...item, text: newText } : item,
        ),
      )
      await updateNote(note.id, newText, note.label)
    }
  }

  // The bin: deletes one note, no confirmation. Only that note leaves the state,
  // so the others stay where they are
  const deleteNote = async (id) => {
    setNotes(notes.filter((note) => note.id !== id))
    await deleteNoteById(id)
  }

  // Writing in a card: the label of the card whose field is open (null = none)
  const [writingLabel, setWritingLabel] = useState(null)
  const [newText, setNewText] = useState('')
  // Notes added in the tab are dated today
  const today = format(new Date(), 'yyyy-MM-dd')

  // Keeping the writing card above the keyboard. Android changes the visible height
  // twice (the keyboard, then the hidden tab bar), and on some phones the window
  // doesn't shrink at all, so the screen moves the list itself, smoothly.
  const scrollRef = useRef(null)
  // Where each card is in the list: { y, height } by label
  const cardLayouts = useRef({})
  const scrollY = useRef(0)
  const viewHeight = useRef(0)
  // The card to keep in view (from the tap on its circle until its field closed)
  const activeLabel = useRef(null)
  // How much of the list the keyboard covers when the window doesn't shrink
  const [keyboardOverlap, setKeyboardOverlap] = useState(0)
  const listTop = useRef(0)
  // The keyboard's top edge on the screen (null = no keyboard)
  const keyboardTop = useRef(null)

  // The list's bottom edge against the keyboard's top edge. 0 when the window shrank
  // for the keyboard (then the keyboard covers nothing)
  const measureOverlap = () =>
    keyboardTop.current === null
      ? 0
      : Math.max(0, listTop.current + viewHeight.current - keyboardTop.current)

  const keepCardInView = (overlap = keyboardOverlap) => {
    const card = cardLayouts.current[activeLabel.current]
    if (!card) {
      return
    }
    const visibleHeight = viewHeight.current - overlap
    const cardBottom = card.y + card.height + spacing.sm
    if (cardBottom > scrollY.current + visibleHeight) {
      scrollRef.current?.scrollTo({
        y: cardBottom - visibleHeight,
        animated: true,
      })
    } else if (card.y < scrollY.current) {
      scrollRef.current?.scrollTo({ y: card.y - spacing.sm, animated: true })
    }
  }

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', (event) => {
      keyboardTop.current = event.endCoordinates.screenY
      const overlap = measureOverlap()
      setKeyboardOverlap(overlap)
      keepCardInView(overlap)
    })
    const hide = Keyboard.addListener('keyboardDidHide', () => {
      keyboardTop.current = null
      setKeyboardOverlap(0)
    })
    return () => {
      show.remove()
      hide.remove()
    }
  })

  // The plus circle: opens the field in this card, empty
  const startWriting = (label) => {
    setNewText('')
    activeLabel.current = label
    setWritingLabel(label)
  }

  // Saves one new note in a card („Obecně" is saved as no label)
  const saveNewNote = async (label, text) => {
    await addNotes(today, [
      { label: label === 'Obecně' ? null : label, text: text },
    ])
    loadNotes()
  }

  // Plus or Enter: saves the note, the field stays open for the next one
  const addNoteHere = () => {
    const text = newText.trim()
    if (text === '') {
      return
    }
    setNewText('')
    saveNewNote(writingLabel, text)
  }

  // A field that is shrinking back into the circle (it stays until it's small)
  const [closingLabel, setClosingLabel] = useState(null)

  // Leaving the field: text left in it is saved too, then the field shrinks back
  // into the plus circle
  const stopWriting = () => {
    const text = newText.trim()
    if (text !== '') {
      saveNewNote(writingLabel, text)
    }
    setClosingLabel(writingLabel)
    setWritingLabel(null)
    setNewText('')
  }

  const labels = ['Obecně', ...seriesExercises]
  const sections = labels.map((label) => ({
    title: label,
    data: notes.filter((note) => (note.label || 'Obecně') === label),
  }))

  const isCollapsed = (label) => collapsedLabels.includes(label)

  // The apricot plus circle that opens the field in a card
  const renderAddCircle = (label) => (
    <Pressable
      onPress={() => startWriting(label)}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={`Přidat poznámku: ${label}`}
      style={({ pressed }) => [
        styles.addCircle,
        { backgroundColor: palette.pinkSurface, borderColor: palette.tertiary },
        pressed && { opacity: 0.7 },
      ]}
    >
      <Plus size={20} color={palette.tertiaryStrong} />
    </Pressable>
  )

  const toggleCard = (label) => {
    if (isCollapsed(label)) {
      setCollapsedLabels(collapsedLabels.filter((item) => item !== label))
    } else {
      setCollapsedLabels([...collapsedLabels, label])
    }
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        ref={scrollRef}
        // Room to scroll the last card above a keyboard that covers the list
        contentContainerStyle={[
          styles.content,
          { paddingBottom: keyboardOverlap },
        ]}
        scrollEventThrottle={16}
        onScroll={(event) => {
          scrollY.current = event.nativeEvent.contentOffset.y
        }}
        // The visible height changes with the keyboard and the tab bar: keep the
        // writing card in view every time
        onLayout={(event) => {
          viewHeight.current = event.nativeEvent.layout.height
          scrollRef.current?.measureInWindow((x, y) => {
            listTop.current = y
            const overlap = measureOverlap()
            setKeyboardOverlap(overlap)
            keepCardInView(overlap)
          })
        }}
      >
        <ThemedText style={styles.title} title={true}>
          Na konzultaci
        </ThemedText>
        <ThemedText>Poznámky vidíte jen vy.</ThemedText>
        <Spacer height={16} />
        {sections.map((section) => {
          const isEmpty = section.data.length === 0
          const isWriting = writingLabel === section.title
          const isClosing = closingLabel === section.title
          // While the field is open or shrinking, the circle is hidden
          const showField = isWriting || isClosing
          // An empty card has nothing to collapse
          const collapsed = !isEmpty && isCollapsed(section.title)

          return (
            <View
              key={section.title}
              style={[
                styles.labelCard,
                { backgroundColor: palette.greySurface },
              ]}
              onLayout={(event) => {
                const { y, height } = event.nativeEvent.layout
                cardLayouts.current[section.title] = { y, height }
                // The writing card grows (the field opens): keep it in view
                if (activeLabel.current === section.title) {
                  keepCardInView()
                }
              }}
            >
              {isEmpty ? (
                // Empty card: one row, the title and the plus circle, no chevron
                <View style={[styles.labelHeader, styles.emptyHeader]}>
                  <ThemedText style={styles.labelTitle} title={true}>
                    {section.title}
                  </ThemedText>
                  {!showField && renderAddCircle(section.title)}
                </View>
              ) : (
                <Pressable
                  onPress={() => toggleCard(section.title)}
                  style={styles.labelHeader}
                  hitSlop={12}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: !collapsed }}
                >
                  <ThemedText style={styles.labelTitle} title={true}>
                    {section.title}
                  </ThemedText>
                  {collapsed ? (
                    <ChevronDown size={22} color={palette.text} />
                  ) : (
                    <ChevronUp size={22} color={palette.text} />
                  )}
                </Pressable>
              )}

              {!collapsed &&
                section.data.map((note) => (
                  <NoteRow
                    key={note.id}
                    note={note}
                    onToggle={() => toggleDiscussed(note.id)}
                    isEditing={note.id === editingId}
                    onStartEditing={() => setEditingId(note.id)}
                    onFinishEditing={(text) => finishEditing(note, text)}
                    onDelete={() => deleteNote(note.id)}
                  />
                ))}

              {/* Add where the note will end up: the card is the label. The field
                grows out of the circle, its plus is in the same spot */}
              {showField ? (
                <View>
                  <NoteField
                    value={isWriting ? newText : ''}
                    onChangeText={setNewText}
                    // Enter: saves, the field stays open for the next note
                    onAdd={addNoteHere}
                    // The plus: hides the keyboard, so the field loses the cursor and
                    // onBlur saves and closes it
                    onPlus={Keyboard.dismiss}
                    onBlur={stopWriting}
                    autoFocus={true}
                    grow={true}
                    open={isWriting}
                    // Clears only this card, in case another one is closing now
                    onClosed={() => {
                      setClosingLabel((label) =>
                        label === section.title ? null : label,
                      )
                      if (activeLabel.current === section.title) {
                        activeLabel.current = null
                      }
                    }}
                    // In an empty card the circle is in the title row: the small
                    // field slides down from there first
                    dropIn={isEmpty}
                    accessibilityLabel={`Nová poznámka: ${section.title}`}
                  />
                </View>
              ) : (
                !isEmpty &&
                !collapsed && (
                  <View style={styles.addCircleRow}>
                    {renderAddCircle(section.title)}
                  </View>
                )
              )}
            </View>
          )
        })}

        <Spacer height={32} />
      </ScrollView>
    </ThemedView>
  )
}

export default NotesScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.screen,
  },
  // The title scrolls with the cards, so with the keyboard open there is room for them
  content: {
    paddingTop: spacing.xl,
  },
  title: {
    ...typography.headlineLg,
    alignSelf: 'flex-start',
  },

  labelCard: {
    borderRadius: 20,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  labelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  labelTitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  // Keeps the empty card's row as tall as the circle, so it doesn't jump when the
  // circle hides
  emptyHeader: {
    minHeight: 36,
  },
  // The plus circle sits where the field's plus will be: 48 px row
  addCircleRow: {
    minHeight: 48,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  // The same right edge in every card, and the same as the plus inside the field
  addCircle: {
    width: 36,
    height: 36,
    marginRight: spacing['2xs'],
    borderRadius: radius.pill,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
