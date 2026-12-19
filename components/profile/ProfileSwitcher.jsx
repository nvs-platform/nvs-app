import { useEffect, useRef, useState } from 'react'
import {
  AccessibilityInfo,
  Animated,
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { Image } from 'expo-image'
import { useColors, typography, spacing } from '../../constants/theme'

// The avatar in the header. A tap slides a card out from under it with the other
// profiles; picking one switches to it (docs/DESIGN.md, „Profile switching").
const ProfileSwitcher = ({
  profile, // the chosen profile, shown in the header
  profiles, // all profiles (data/profiles.js)
  onSwitch, // called with the id of the picked profile
}) => {
  const palette = useColors()
  const styles = getStyles(palette)
  const [open, setOpen] = useState(false)
  // Where the card starts: the bottom left corner of the avatar on the screen
  const [anchor, setAnchor] = useState({ x: 0, y: 0 })
  const avatarRef = useRef(null)

  // 0 = the card is hidden, 1 = fully out; the rows follow a moment later
  const cardProgress = useRef(new Animated.Value(0)).current
  const rowsProgress = useRef(new Animated.Value(0)).current

  // Without animation for people who turned motion off in the phone settings
  // (the same as the tab bar and the note field)
  const reduceMotion = useRef(false)
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      reduceMotion.current = enabled
    })
  }, [])

  // Only the other profiles; the chosen one is already in the header
  const otherProfiles = profiles.filter((item) => item.id !== profile.id)

  const openCard = () => {
    // A note being written closes first, so it is saved to the profile it was
    // written for, not to the one the parent switches to
    Keyboard.dismiss()
    // Measures where the avatar is on the screen, so the card grows right under it
    avatarRef.current.measureInWindow((x, y, width, height) => {
      setAnchor({ x: x, y: y + height })
      setOpen(true)

      if (reduceMotion.current) {
        cardProgress.setValue(1)
        rowsProgress.setValue(1)
        return
      }
      cardProgress.setValue(0)
      rowsProgress.setValue(0)
      // The card grows with a small springy settle, the rows fade in after it
      Animated.parallel([
        Animated.spring(cardProgress, {
          toValue: 1,
          bounciness: 6,
          speed: 14,
          useNativeDriver: true,
        }),
        Animated.timing(rowsProgress, {
          toValue: 1,
          duration: 200,
          delay: 80,
          useNativeDriver: true,
        }),
      ]).start()
    })
  }

  const closeCard = () => {
    setOpen(false)
  }

  const pickProfile = (id) => {
    setOpen(false)
    onSwitch(id)
  }

  // Grows from the avatar: from 90 % size and a few pixels higher to its place
  const cardMove = {
    opacity: cardProgress.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0, 1, 1],
    }),
    transform: [
      {
        translateY: cardProgress.interpolate({
          inputRange: [0, 1],
          outputRange: [-6, 0],
        }),
      },
      {
        scale: cardProgress.interpolate({
          inputRange: [0, 1],
          outputRange: [0.9, 1],
        }),
      },
    ],
  }

  return (
    <>
      <Pressable
        ref={avatarRef}
        onPress={openCard}
        accessibilityRole="button"
        accessibilityLabel={`Profil ${profile.nickname}`}
        accessibilityHint="Otevře seznam profilů k přepnutí"
        accessibilityState={{ expanded: open }}
        // The avatar is 36 px; this makes the touch area 48 px
        hitSlop={6}
        style={({ pressed }) => [pressed && styles.pressed]}
      >
        <Image source={profile.avatar} style={styles.avatar} />
      </Pressable>

      <Modal
        visible={open}
        transparent
        // The card animates itself (see openCard)
        animationType="none"
        // Android back button closes the card
        onRequestClose={closeCard}
      >
        {/* The dimmed rest of the screen; a tap on it closes the card */}
        <Pressable
          style={styles.scrim}
          onPress={closeCard}
          accessibilityRole="button"
          accessibilityLabel="Zavřít výběr profilu"
        />

        <Animated.View
          style={[
            styles.card,
            { top: anchor.y + spacing.xs, left: anchor.x },
            cardMove,
          ]}
        >
          <Animated.View style={{ opacity: rowsProgress }}>
            {otherProfiles.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => pickProfile(item.id)}
                accessibilityRole="button"
                accessibilityLabel={`Přepnout na profil ${item.nickname}`}
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              >
                <Image source={item.avatar} style={styles.rowAvatar} />
                <Text style={styles.nickname} numberOfLines={1}>
                  {item.nickname}
                </Text>
              </Pressable>
            ))}
          </Animated.View>
        </Animated.View>
      </Modal>
    </>
  )
}

export default ProfileSwitcher

const getStyles = (palette) =>
  StyleSheet.create({
    avatar: {
      width: 36,
      height: 36,
      marginRight: spacing.sm,
    },
    scrim: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: palette.scrim,
    },
    card: {
      position: 'absolute',
      width: 200,
      paddingVertical: spacing.xs,
      backgroundColor: palette.card,
      // 20 as agreed in docs/DESIGN.md („Profile switching")
      borderRadius: 20,
      // The border sets the card apart in dark mode, where a shadow can't be seen
      borderWidth: 1,
      borderColor: palette.hairline,
      // Grows from its top left corner (the avatar), not from its middle
      transformOrigin: 'top left',
      shadowColor: palette.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 12,
      elevation: 6,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: 48,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
    },
    rowAvatar: {
      width: 36,
      height: 36,
    },
    nickname: {
      ...typography.labelLg,
      color: palette.text,
      // A long nickname or a big system font ends with … instead of overflowing
      flexShrink: 1,
    },
    pressed: {
      opacity: 0.7,
    },
  })
