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
import { useColors, spacing, typography, radius } from '../../constants/theme'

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
}) => {
  const palette = useColors()
  // The border is darker while the field has the cursor
  const [focused, setFocused] = useState(false)

  // The growing: 0 = as small as the circle, 1 = the full width
  const [fullWidth, setFullWidth] = useState(0)
  const progress = useRef(new Animated.Value(grow ? 0 : 1)).current
  // The placeholder only in the full-width field: in the narrow growing one it would
  // break after every letter and make the field tall
  const [grown, setGrown] = useState(!grow)

  // Without animation for people who turned motion off in the phone settings.
  // Asked once at the start, so the growing can begin right after the first layout
  const reduceMotion = useRef(false)
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      reduceMotion.current = enabled
    })
  }, [])

  // One step of the animation; 0 ms for people who turned motion off
  const animate = (value, toValue, duration) =>
    Animated.timing(value, {
      toValue,
      duration: reduceMotion.current ? 0 : duration,
      easing: Easing.out(Easing.cubic),
      // width can't run on the native driver
      useNativeDriver: false,
    })

  const inputRef = useRef(null)

  // Opening: wait until the list's scroll has finished (a cursor that comes during
  // the scroll is dropped by Android), then the cursor comes and the field grows.
  // Closing: shrink into the circle, then tell the screen it can remove the field
  useEffect(() => {
    if (!grow || fullWidth === 0) {
      return
    }
    if (open) {
      Animated.delay(250).start(() => {
        if (autoFocus) {
          inputRef.current?.focus()
        }
        animate(progress, 1, 600).start(() => setGrown(true))
      })
    } else {
      setGrown(false)
      animate(progress, 0, 400).start(({ finished }) => {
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

  return (
    // The outer row measures the full width; the field is pinned to the right, so
    // it grows to the left and the plus stays in place
    <View
      style={styles.outer}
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
          // A long note wraps onto more lines (up to 5, then it scrolls), so the text
          // never runs on behind the plus
          multiline={true}
          // Enter adds the note too (no new line), and the keyboard stays open for
          // the next one
          onSubmitEditing={onAdd}
          submitBehavior="submit"
          returnKeyType="done"
          // A growing field gets the cursor later (see above)
          autoFocus={autoFocus && !grow}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false)
            // Only if the screen wants to know (the cards do, the panel doesn't)
            onBlur?.()
          }}
          placeholder={grown ? 'Napište poznámku…' : undefined}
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
    </View>
  )
}

export default NoteField

// Where the growing starts: the plus circle (36) with the field's right padding and
// border around it
const START_WIDTH = 46

const styles = StyleSheet.create({
  outer: {
    alignItems: 'flex-end',
  },
  // One line: 48 high, a pill. More lines: a rounded box (the radius stays 24, half
  // of one line), and the plus stays at the bottom, next to the last line
  field: {
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'flex-end',
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 24,
    paddingLeft: spacing.md,
    paddingRight: spacing['2xs'],
    // 5 + 36 (the plus) + 5, with the border 48
    paddingVertical: 5,
  },
  input: {
    ...typography.bodyMd,
    flex: 1,
    // One line (22) is as high as the plus (36), so the text sits next to it
    paddingTop: 7,
    paddingBottom: 7,
    // At most 5 lines, then the text scrolls inside the field
    maxHeight: 5 * typography.bodyMd.lineHeight + 14,
    // Android adds its own side padding; the field's paddingLeft already does it
    paddingHorizontal: 0,
    // Android centers a multiline text by default
    textAlignVertical: 'top',
    // Android adds extra room above and below the font, then one line is 38, not 36
    includeFontPadding: false,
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
