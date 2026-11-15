import { useEffect, useRef, useState } from 'react'
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native'
import { Plus } from 'lucide-react-native'
import { useColors, spacing, typography, radius } from '../constants/theme'

// The pill field with a plus for a new note (DESIGN.md „Notes panel"). Used in the
// notes panel and in the cards of the „Poznámky" tab. Plus or Enter calls onAdd and
// the keyboard stays open for the next note.
const NoteField = ({
  value,
  onChangeText,
  onAdd,
  // What the plus does, if it should differ from Enter (the cards close the field)
  onPlus,
  onBlur,
  autoFocus,
  accessibilityLabel,
  // true = the field grows to the left out of the plus circle when it appears
  grow = false,
  // Growing fields only: false = shrink back into the circle, then call onClosed
  open = true,
  onClosed,
  // true = the circle was in the row above (an empty card's title row): the field's
  // row opens from 0 height first, so the small field slides down from the circle
  // and the content under the card moves smoothly, then it grows
  dropIn = false,
}) => {
  const palette = useColors()
  // The border is darker while the field has the cursor
  const [focused, setFocused] = useState(false)

  // The growing: 0 = as small as the circle, 1 = the full width
  const [fullWidth, setFullWidth] = useState(0)
  const progress = useRef(new Animated.Value(grow ? 0 : 1)).current
  // The drop: 0 = the row is low (field up at the circle), 1 = full height
  const drop = useRef(new Animated.Value(grow && dropIn ? 0 : 1)).current

  // Without animation for people who turned motion off in the phone settings.
  // Asked once at the start, so the growing can begin right after the first layout
  const reduceMotion = useRef(false)
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      reduceMotion.current = enabled
    })
  }, [])

  const inputRef = useRef(null)

  // One step of the animation; 0 ms for people who turned motion off
  const animate = (value, toValue, duration) =>
    Animated.timing(value, {
      toValue,
      duration: reduceMotion.current ? 0 : duration,
      easing: Easing.out(Easing.cubic),
      // width can't run on the native driver
      useNativeDriver: false,
    })

  // Opening: drop (if the circle was higher), grow, then the cursor. The keyboard
  // comes last, otherwise the list jumps and the growing isn't seen.
  // Closing: shrink into the circle, rise back (if it came from higher), then tell
  // the screen it can remove the field
  useEffect(() => {
    if (!grow || fullWidth === 0) {
      return
    }
    if (open) {
      Animated.sequence([
        animate(drop, 1, 200),
        animate(progress, 1, 600),
      ]).start(() => {
        if (autoFocus) {
          inputRef.current?.focus()
        }
      })
    } else {
      Animated.sequence([
        animate(progress, 0, 400),
        animate(drop, dropIn ? 0 : 1, 200),
      ]).start(({ finished }) => {
        // Only a closing that really ended removes the field
        if (finished) {
          onClosed?.()
        }
      })
    }
  }, [grow, fullWidth, open])

  // Without grow (the notes panel) the field simply fills the row
  const growStyle = grow
    ? {
        width:
          fullWidth === 0
            ? START_WIDTH
            : progress.interpolate({
                inputRange: [0, 1],
                outputRange: [START_WIDTH, fullWidth],
              }),
        // No left padding at the start, so the plus fits in the small field
        paddingLeft: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, spacing.md],
        }),
      }
    : { alignSelf: 'stretch' }

  // The row's height for the drop: the field sits at its bottom, so while the row
  // opens the field slides down from the row above
  const dropStyle = grow &&
    dropIn && {
      height: drop.interpolate({
        inputRange: [0, 1],
        outputRange: [DROP_START_HEIGHT, DROP_ROW_HEIGHT],
      }),
      justifyContent: 'flex-end',
    }

  return (
    // The outer row measures the full width; the field is pinned to the right, so
    // it grows to the left and the plus stays in place
    <Animated.View
      style={[styles.outer, dropStyle]}
      onLayout={(event) => setFullWidth(event.nativeEvent.layout.width)}
    >
      <Animated.View
        style={[
          styles.field,
          {
            // Light grey, a bit darker (sage) while it has the cursor
            borderColor: focused ? palette.secondary : palette.fieldBorder,
            backgroundColor: palette.background,
          },
          growStyle,
        ]}
      >
        <TextInput
          ref={inputRef}
          // A closing field can't be typed into
          editable={open}
          value={value}
          onChangeText={onChangeText}
          // Enter adds the note too, and the keyboard stays open for the next one
          onSubmitEditing={onAdd}
          submitBehavior="submit"
          returnKeyType="done"
          // A growing field gets the cursor after the growing (see above)
          autoFocus={autoFocus && !grow}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false)
            // Only if the screen wants to know (the cards do, the panel doesn't)
            onBlur?.()
          }}
          placeholder="Napište poznámku…"
          placeholderTextColor={palette.textAlt}
          accessibilityLabel={accessibilityLabel}
          style={[styles.input, { color: palette.text }]}
        />
        <Pressable
          onPress={onPlus || onAdd}
          disabled={!open}
          accessibilityRole="button"
          accessibilityLabel="Přidat poznámku"
          hitSlop={6}
          style={({ pressed }) => [
            styles.addButton,
            {
              backgroundColor: palette.pinkSurface,
              borderColor: palette.tertiary,
            },
            pressed && styles.pressed,
          ]}
        >
          <Plus size={20} color={palette.tertiaryStrong} />
        </Pressable>
      </Animated.View>
    </Animated.View>
  )
}

export default NoteField

// Where the growing starts: the plus circle (36) with the field's right padding and
// border around it
const START_WIDTH = 46

// The drop row in an empty card: the 48 px field and an 8 px gap above it
const DROP_ROW_HEIGHT = 56
// At the start the small field is centred on the circle in the 36 px title row
// above: its 48 px bottom edge 6 px under that row (18 + 24 = 36 + 6)
const DROP_START_HEIGHT = 6

const styles = StyleSheet.create({
  outer: {
    alignItems: 'flex-end',
  },
  field: {
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingLeft: spacing.md,
    paddingRight: spacing['2xs'],
  },
  input: {
    ...typography.bodyMd,
    flex: 1,
    paddingVertical: spacing.xs,
    // Android adds its own side padding; the field's paddingLeft already does it
    paddingHorizontal: 0,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
})
