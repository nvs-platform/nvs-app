import { useEffect, useRef, useState } from 'react'
import {
  AccessibilityInfo,
  Alert,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
} from 'react-native'
import Constants from 'expo-constants'
import * as Clipboard from 'expo-clipboard'
import { Check, Copy, Mail } from 'lucide-react-native'
import { useColors, fonts, spacing, typography } from '../../constants/theme'

//themed components
import ThemedView from '../../components/ui/ThemedView'
import ThemedText from '../../components/ui/ThemedText'
import ThemedButton from '../../components/ui/ThemedButton'

const FEEDBACK_EMAIL = 'nvs-platform@seznam.cz'

// „Zpětná vazba" (variant Z1, 2026-12-03): one line of text, a button that opens the
// e-mail app, and the address, which a tap copies.
const FeedbackScreen = () => {
  const palette = useColors()
  // The version from app.json, so it never has to be changed here by hand
  const version = Constants.expoConfig.version
  // true for a moment after copying, so the row says „Zkopírováno"
  const [isCopied, setIsCopied] = useState(false)
  const copiedTimer = useRef(null)

  // Don't leave the timer running after the screen closes
  useEffect(() => () => clearTimeout(copiedTimer.current), [])

  // Opens the phone's e-mail app with the address, subject and app version filled in
  const sendEmail = async () => {
    const subject = 'Zpětná vazba – Hravé reflexy'
    // Empty lines first, so the parent writes above the version
    const body = `\n\n\nVerze aplikace: ${version}`
    const url =
      `mailto:${FEEDBACK_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`

    try {
      await Linking.openURL(url)
    } catch {
      Alert.alert(
        'E-mail se nepodařilo otevřít',
        `Napište nám prosím na ${FEEDBACK_EMAIL}`,
      )
    }
  }

  const copyAddress = async () => {
    await Clipboard.setStringAsync(FEEDBACK_EMAIL)
    setIsCopied(true)
    // Android reads the live region on the text; iOS needs to be told
    if (Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility('Adresa zkopírována')
    }
    clearTimeout(copiedTimer.current)
    copiedTimer.current = setTimeout(() => setIsCopied(false), 2000)
  }

  const CopyIcon = isCopied ? Check : Copy

  return (
    <ThemedView style={styles.screen}>
      <ThemedText title={true} accessibilityRole="header" style={styles.title}>
        Máte nápad nebo něco nefunguje?
      </ThemedText>
      <ThemedText style={styles.text}>
        Napište nám, každou zprávu čteme.
      </ThemedText>

      <ThemedButton
        title="Napsat e-mail"
        icon={Mail}
        onPress={sendEmail}
        style={styles.button}
      />

      <Pressable
        onPress={copyAddress}
        accessibilityRole="button"
        accessibilityLabel={
          isCopied
            ? 'Adresa zkopírována'
            : `Zkopírovat adresu ${FEEDBACK_EMAIL}`
        }
        style={({ pressed }) => [styles.copy, pressed && styles.pressed]}
      >
        <ThemedText
          accessibilityLiveRegion="polite"
          style={[styles.copyText, { color: palette.primary }]}
        >
          {isCopied ? 'Zkopírováno' : FEEDBACK_EMAIL}
        </ThemedText>
        <CopyIcon size={20} color={palette.primary} strokeWidth={2} />
      </Pressable>
    </ThemedView>
  )
}

export default FeedbackScreen

const styles = StyleSheet.create({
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
  button: {
    marginTop: spacing.lg,
  },
  // At least 48 px tall, so the address is easy to tap
  copy: {
    minHeight: 48,
    marginTop: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  // Shrinks and wraps with a big system font instead of running off the screen
  copyText: {
    flexShrink: 1,
    textAlign: 'center',
    fontFamily: fonts.semiBold,
  },
  pressed: {
    opacity: 0.7,
  },
})
