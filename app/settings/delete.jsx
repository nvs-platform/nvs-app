import { useState } from 'react'
import {
  AccessibilityInfo,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { Check } from 'lucide-react-native'
import {
  useColors,
  fonts,
  radius,
  spacing,
  typography,
} from '../../constants/theme'
import { clearExerciseRecords, clearNotes } from '../../storage/records'
import { useProfile } from '../../hooks/useProfile'

//themed components
import ThemedView from '../../components/ui/ThemedView'
import ThemedText from '../../components/ui/ThemedText'
import ThemedButton from '../../components/ui/ThemedButton'

// „Smazat data": asks first, then deletes the exercise records and all notes of the
// chosen profile (the other profiles stay) and says
// „Data jsou smazaná". During development the test data come back on the next read
// (data/testData.js).
const DeleteDataScreen = () => {
  const palette = useColors()
  // Only the chosen profile's data are deleted
  const { profile } = useProfile()
  // false = the question, true = „Data jsou smazaná"
  const [isDeleted, setIsDeleted] = useState(false)
  // true while deleting, so a double tap can't start it twice
  const [isDeleting, setIsDeleting] = useState(false)
  // The safety switch „Rozumím, že to nejde vrátit": „Smazat" works only when it is on
  const [isConfirmed, setIsConfirmed] = useState(false)
  const insets = useSafeAreaInsets()

  const deleteData = async () => {
    setIsDeleting(true)
    try {
      await clearExerciseRecords(profile.id)
      await clearNotes(profile.id)
      setIsDeleted(true)
      // iOS has no live regions, so say it there; Android reads the live region
      if (Platform.OS === 'ios') {
        AccessibilityInfo.announceForAccessibility(
          `Data profilu ${profile.nickname} jsou smazaná`,
        )
      }
    } catch {
      Alert.alert('Data se nepodařilo smazat', 'Zkuste to prosím znovu.')
    }
    setIsDeleting(false)
  }

  if (isDeleted) {
    return (
      <ThemedView style={[styles.screen, styles.done]}>
        <View
          style={[styles.doneIcon, { backgroundColor: palette.mutedSurface }]}
        >
          <Check size={32} color={palette.secondary} strokeWidth={2} />
        </View>
        {/* Live region: the screen reader says it as soon as it appears */}
        <ThemedText
          title={true}
          accessibilityRole="header"
          accessibilityLiveRegion="polite"
          style={[styles.title, styles.centered]}
        >
          Data profilu {profile.nickname} jsou smazaná
        </ThemedText>
        <ThemedButton
          title="Hotovo"
          onPress={() => router.back()}
          style={styles.doneButton}
        />
      </ThemedView>
    )
  }

  return (
    <ThemedView style={styles.fill}>
      {/* Scrolls with a big system font, so the buttons never get cut off */}
      <ScrollView contentContainerStyle={styles.scroll}>
        <ThemedText
          title={true}
          accessibilityRole="header"
          style={styles.title}
        >
          Smazat data profilu {profile.nickname}?
        </ThemedText>
        <ThemedText style={styles.text}>
          Záznamy cvičení a poznámky tohoto profilu se trvale smažou. Data
          ostatních profilů zůstanou beze změny.
        </ThemedText>

        {/* Safety switch (variant S3, 2026-12-03); the whole row toggles it */}
        <Pressable
          onPress={() => setIsConfirmed(!isConfirmed)}
          accessibilityRole="switch"
          accessibilityState={{ checked: isConfirmed }}
          style={({ pressed }) => [
            styles.confirm,
            { backgroundColor: palette.greySurface },
            pressed && styles.pressed,
          ]}
        >
          <ThemedText title={true} style={styles.confirmText}>
            Rozumím, že to nejde vrátit
          </ThemedText>
          <Switch
            value={isConfirmed}
            onValueChange={setIsConfirmed}
            // secondary when off: fieldBorder vanished on the grey row
            trackColor={{ false: palette.secondary, true: palette.primary }}
            thumbColor={palette.card}
            importantForAccessibility="no"
            accessibilityElementsHidden
          />
        </Pressable>

        {/* At the bottom, under the thumb, side by side; „Smazat" on the left, away
          from the thumb, so nobody taps it by mistake (the user's wish, 2026-12-03) */}
        <View
          style={[
            styles.buttons,
            { paddingBottom: insets.bottom + spacing.lg },
          ]}
        >
          <ThemedButton
            title="Smazat"
            variant="danger"
            onPress={deleteData}
            disabled={!isConfirmed || isDeleting}
            style={styles.button}
          />
          <ThemedButton
            title="Zrušit"
            variant="outline"
            onPress={() => router.back()}
            style={styles.button}
          />
        </View>
      </ScrollView>
    </ThemedView>
  )
}

export default DeleteDataScreen

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.lg,
  },
  screen: {
    flex: 1,
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.lg,
  },
  title: {
    ...typography.headlineMd,
  },
  text: {
    marginTop: spacing.xs,
  },
  confirm: {
    minHeight: 56,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: radius.default + spacing['2xs'],
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  confirmText: {
    flex: 1,
    fontFamily: fonts.semiBold,
  },
  buttons: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: 'auto',
  },
  pressed: {
    opacity: 0.7,
  },
  button: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  // The done state sits in the middle of the screen
  done: {
    justifyContent: 'center',
    gap: spacing.md,
    paddingBottom: spacing['2xl'],
  },
  doneIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  centered: {
    textAlign: 'center',
  },
  doneButton: {
    marginTop: spacing.xs,
  },
})
