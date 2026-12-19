import {
  Dimensions,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native'
import {
  useColors,
  fonts,
  spacing,
  typography,
  radius,
  getTabBarStyle,
} from '../../constants/theme'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useFocusEffect, useNavigation } from 'expo-router'
import { format } from 'date-fns'
import { ChevronDown, ChevronUp, Plus } from 'lucide-react-native'

//themed components
import ThemedView from '../../components/ui/ThemedView'
import ThemedText from '../../components/ui/ThemedText'
import Spacer from '../../components/ui/Spacer'
import NoteRow from '../../components/notes/NoteRow'
import NoteField from '../../components/notes/NoteField'

//storage and data
import {
  getNotes,
  toggleNoteDiscussed,
  updateNote,
  deleteNoteById,
  addNotes,
} from '../../storage/records'
import { useProfile } from '../../hooks/useProfile'
import useBlurOnKeyboardHide from '../../hooks/useBlurOnKeyboardHide'

const NotesScreen = () => {
  // The chosen profile (switched with the avatar in the header)
  const { profile } = useProfile()
  const [collapsedLabels, setCollapsedLabels] = useState([])
  const [notes, setNotes] = useState([])
  const palette = useColors()
  // The back button hides the keyboard: end the edit or the writing (it saves) too
  useBlurOnKeyboardHide()

  // Loads the saved notes: unticked first, ticked („probráno") under them, newest
  // first in both. Only here the order changes: when the tab is opened and after
  // adding a note, never right after ticking or editing
  const loadNotes = async () => {
    const savedNotes = await getNotes(profile.id)
    savedNotes.sort((a, b) => b.date.localeCompare(a.date))
    const openNotes = savedNotes.filter((note) => !note.discussed)
    const doneNotes = savedNotes.filter((note) => note.discussed)
    setNotes([...openNotes, ...doneNotes])
  }

  // Tab screens stay mounted, so load again every time the tab is opened,
  // and also when the parent switches the profile while it is open
  useFocusEffect(
    useCallback(() => {
      loadNotes()
    }, [profile.id]),
  )

  // Ticks a note off as discussed („probráno"), or unticks it again. Only that one
  // note changes in the state, so it stays under the finger (no reload, no re-sort)
  const toggleDiscussed = async (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, discussed: !note.discussed } : note,
      ),
    )
    await toggleNoteDiscussed(profile.id, id)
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
      await updateNote(profile.id, note.id, newText, note.label)
    }
  }

  // The bin: deletes one note, no confirmation. Only that note leaves the state,
  // so the others stay where they are
  const deleteNote = async (id) => {
    setNotes(notes.filter((note) => note.id !== id))
    await deleteNoteById(profile.id, id)
  }

  // Writing in a card: the label of the card whose field is open (null = none)
  const [writingLabel, setWritingLabel] = useState(null)
  const [newText, setNewText] = useState('')
  // Notes added in the tab are dated today
  const today = format(new Date(), 'yyyy-MM-dd')

  // Keeping the writing card above the keyboard. Android changes the visible height
  // (the keyboard), and on some phones the window doesn't shrink at all,
  // so the screen moves the list itself, smoothly.
  const scrollRef = useRef(null)
  // Where each card is in the list: { y, height } by label
  const cardLayouts = useRef({})
  const scrollY = useRef(0)
  const viewHeight = useRef(0)
  // The card to keep in view (from the tap on its circle or note until the parent
  // scrolls by hand)
  const activeLabel = useRef(null)
  // How much of the list the keyboard covers when the window doesn't shrink
  const [keyboardOverlap, setKeyboardOverlap] = useState(0)
  const listTop = useRef(0)
  // The keyboard's top edge on the screen (null = no keyboard)
  const keyboardTop = useRef(null)
  // Where the keyboard's top edge was last time (a guess before the first time: a
  // keyboard takes about 40 % of the screen)
  const lastKeyboardTop = useRef(Dimensions.get('window').height * 0.6)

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
    const cardBottom = card.y + card.height + KEYBOARD_GAP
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
      lastKeyboardTop.current = event.endCoordinates.screenY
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

  // Moving the list before the keyboard comes, to where the card will be above it.
  // Then the keyboard doesn't push the list late and nothing jerks
  const scrollAboveKeyboard = (label) => {
    const card = cardLayouts.current[label]
    if (!card) {
      return
    }
    const visibleHeight = lastKeyboardTop.current - listTop.current
    const cardBottom = card.y + card.height + KEYBOARD_GAP
    if (cardBottom > scrollY.current + visibleHeight) {
      scrollRef.current?.scrollTo({
        y: cardBottom - visibleHeight,
        animated: true,
      })
    }
  }

  // The plus circle: opens the field in this card, empty
  const startWriting = (label) => {
    setNewText('')
    activeLabel.current = label
    scrollAboveKeyboard(label)
    setWritingLabel(label)
  }

  // Saves one new note in a card („Obecně" is saved as no label)
  const saveNewNote = async (label, text) => {
    await addNotes(profile.id, today, [
      { label: label === 'Obecně' ? null : label, text: text },
    ])
    loadNotes()
  }

  // Enter: saves the note, the field stays open for the next one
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

  // The tab bar hides while the parent writes or edits, already before the keyboard
  // comes. Otherwise it rides up on the keyboard and only then hides (tabBarHideOnKeyboard
  // waits for the keyboard), and the screen jumps. It comes back when the field closed.
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()
  const isTyping =
    writingLabel !== null || closingLabel !== null || editingId !== null
  useEffect(() => {
    navigation.setOptions({
      // Back to the floating bar when done (undefined would wipe its style, not restore it)
      tabBarStyle: isTyping
        ? { display: 'none' }
        : getTabBarStyle(palette, insets.bottom),
    })
  }, [isTyping, palette, insets.bottom])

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

  const labels = ['Obecně', ...profile.exercises]
  const sections = labels.map((label) => ({
    title: label,
    data: notes.filter((note) => (note.label || 'Obecně') === label),
  }))

  const isCollapsed = (label) => collapsedLabels.includes(label)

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
        // Room under the last card, always there (about the keyboard's height): the
        // last cards can then move up before the keyboard comes, like the others.
        // It never changes at a tap, so nothing jumps
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: Math.max(
              keyboardOverlap,
              Dimensions.get('window').height * 0.4,
            ),
          },
        ]}
        scrollEventThrottle={16}
        // The card stays „active" after its field closed, so it stays in view when the
        // tab bar comes back. Once the parent scrolls by hand, the screen lets go
        onScrollBeginDrag={() => {
          if (writingLabel === null && editingId === null) {
            activeLabel.current = null
          }
        }}
        onScroll={(event) => {
          scrollY.current = event.nativeEvent.contentOffset.y
        }}
        // The visible height changes with the keyboard (the tab bar lies over the list,
        // so it doesn't change it). While opening, the list already moved at the tap, so
        // it doesn't move again; after closing keep the card in view. The card then sits
        // where the keyboard's top edge was, well above the tab bar
        onLayout={(event) => {
          viewHeight.current = event.nativeEvent.layout.height
          scrollRef.current?.measureInWindow((x, y) => {
            listTop.current = y
            const overlap = measureOverlap()
            setKeyboardOverlap(overlap)
            if (writingLabel === null && editingId === null) {
              keepCardInView(overlap)
            }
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
                // A longer note makes the field (and the card) taller: keep it
                // above the keyboard
                if (isWriting && keyboardTop.current !== null) {
                  keepCardInView()
                }
              }}
            >
              {isEmpty ? (
                // Empty card: only the title, no chevron (nothing to collapse)
                <View style={styles.labelHeader}>
                  <ThemedText style={styles.labelTitle} title={true}>
                    {section.title}
                  </ThemedText>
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
                    onStartEditing={() => {
                      // Editing a note: keep its card above the keyboard too
                      activeLabel.current = section.title
                      scrollAboveKeyboard(section.title)
                      setEditingId(note.id)
                    }}
                    onFinishEditing={(text) => finishEditing(note, text)}
                    onDelete={() => deleteNote(note.id)}
                  />
                ))}

              {/* Add where the note will end up: the card is the label. In every card
                  (empty ones too) the circle sits in its own row under the title or
                  the notes, and the field grows out of it in the same row */}
              {!collapsed && (
                <View style={styles.addCircleRow}>
                  {/* An empty card says so quietly; the text lies under the row, so
                      the growing field slides over it */}
                  {isEmpty && (
                    <ThemedText
                      style={[styles.emptyText, { color: palette.textAlt }]}
                      // One line, so a big system font doesn't push it out of the row
                      numberOfLines={1}
                      // Under the open field the screen reader doesn't read it
                      accessibilityElementsHidden={showField}
                      importantForAccessibility={
                        showField ? 'no-hide-descendants' : 'auto'
                      }
                    >
                      Zatím tu nic není
                    </ThemedText>
                  )}
                  {showField ? (
                    // Fills the row; a long note makes the row and the card taller
                    <View style={styles.fieldInRow}>
                      <NoteField
                        value={isWriting ? newText : ''}
                        onChangeText={setNewText}
                        // Enter: saves, the field stays open for the next note
                        onAdd={addNoteHere}
                        // The plus: hides the keyboard, so the field loses the
                        // cursor and onBlur saves and closes it
                        onPlus={Keyboard.dismiss}
                        onBlur={stopWriting}
                        autoFocus={true}
                        grow={true}
                        open={isWriting}
                        // Clears only this card, in case another one is closing now
                        onClosed={() =>
                          setClosingLabel((label) =>
                            label === section.title ? null : label,
                          )
                        }
                        accessibilityLabel={`Nová poznámka: ${section.title}`}
                      />
                    </View>
                  ) : (
                    <Pressable
                      onPress={() => startWriting(section.title)}
                      hitSlop={6}
                      accessibilityRole="button"
                      accessibilityLabel={`Přidat poznámku: ${section.title}`}
                      style={({ pressed }) => [
                        styles.addCircle,
                        {
                          backgroundColor: palette.pinkSurface,
                          borderColor: palette.tertiary,
                        },
                        pressed && { opacity: 0.7 },
                      ]}
                    >
                      <Plus size={20} color={palette.tertiaryStrong} />
                    </Pressable>
                  )}
                </View>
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

// Room between the bottom of the writing card and the keyboard. The keyboard's and
// the list's positions on the screen differ by about the status bar, so a small gap
// let the bottom fields touch the keyboard (seen on the phone and in the emulator)
const KEYBOARD_GAP = spacing.xl + spacing.md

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
  // The circle's row is as tall as the field (48), so the card doesn't change height
  // when the field grows out of the circle
  addCircleRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  // Lies on the left of the row, vertically centered by the row; the plus and the
  // growing field go over it
  emptyText: {
    ...typography.bodySm,
    fontFamily: fonts.italic,
    position: 'absolute',
    left: 0,
  },
  // The field takes the whole row and grows to the left
  fieldInRow: {
    flex: 1,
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
