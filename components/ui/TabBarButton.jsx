import { useEffect, useRef } from 'react'
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Pressable,
  StyleSheet,
} from 'react-native'
import { useColors, typography, spacing } from '../../constants/theme'

// How far the icon of the active tab sits above the centre of the bar
const ACTIVE_LIFT = 8

// One tab in the tab bar: the icon, and under it the label of the active tab.
// When the tab becomes active, the icon glides up and the label slides in from below.
// The tab bar's own content (children) isn't used; this button draws its own.
const TabBarButton = ({
  icon: Icon, // Lucide icon component, e.g. House
  label, // the tab's name, e.g. „Domů"
  focused, // is this tab active?
  style, // layout from the tab bar (flex, padding…)
  children, // the tab bar's default icon and label, not shown
  ...props // onPress, aria-label and the rest from the tab bar
}) => {
  const colors = useColors()
  // 0 = inactive (icon in the centre, no label), 1 = active
  const progress = useRef(new Animated.Value(focused ? 1 : 0)).current
  // The first render already starts in the right place, so it doesn't animate
  const firstRun = useRef(true)

  // Without animation for people who turned motion off in the phone settings
  // (the same as the note field)
  const reduceMotion = useRef(false)
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      reduceMotion.current = enabled
    })
  }, [])

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }

    // The icon glides to its place and the label slides in or out: quick at the
    // start, slowing down softly at the end, no hop or bounce
    Animated.timing(progress, {
      toValue: focused ? 1 : 0,
      duration: reduceMotion.current ? 0 : 300,
      easing: Easing.bezier(0.2, 0, 0, 1),
      useNativeDriver: true,
    }).start()
  }, [focused])

  const iconMove = {
    transform: [
      {
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -ACTIVE_LIFT],
        }),
      },
    ],
  }

  const labelMove = {
    opacity: progress,
    transform: [
      {
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [6, 0],
        }),
      },
    ],
  }

  const color = focused ? colors.primary : colors.textAlt

  return (
    <Pressable
      {...props}
      // No grey Android ripple, it would spill over the bar
      android_ripple={null}
      style={({ pressed }) => [
        style,
        styles.button,
        // Lighter while the finger is on the tab, like the other buttons
        pressed && styles.pressed,
      ]}
    >
      {/* Lucide has no filled icons, so the active tab gets a thicker line */}
      <Animated.View style={iconMove}>
        <Icon size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
      </Animated.View>

      <Animated.Text
        style={[styles.label, { color }, labelMove]}
        // One line only, even with a big system font, so it fits in the bar
        numberOfLines={1}
        maxFontSizeMultiplier={1.3}
      >
        {label}
      </Animated.Text>
    </Pressable>
  )
}

export default TabBarButton

const styles = StyleSheet.create({
  // The icon in the middle of the bar; the label lies under it on its own,
  // so showing it never pushes the icon
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 0,
  },
  label: {
    ...typography.labelTab,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: spacing['2xs'],
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
})
