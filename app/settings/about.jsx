import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Constants from 'expo-constants'
import { ExternalLink } from 'lucide-react-native'
import { useColors, fonts, spacing, typography } from '../../constants/theme'

//themed components
import ThemedView from '../../components/ui/ThemedView'
import ThemedText from '../../components/ui/ThemedText'
import ThemedLogo from '../../components/ui/ThemedLogo'

const WEB_URL = 'https://nvs-platform.github.io/nvs-web/'

// „O aplikaci" (variant O2, 2026-12-03): the logo and the name, then rows like in
// Nastavení (Web projektu, Verze), and the disclaimer as a quiet footer.
const AboutScreen = () => {
  const palette = useColors()
  const insets = useSafeAreaInsets()
  const version = Constants.expoConfig.version

  // Opens the project website in the browser; if that fails, shows the address
  const openWeb = async () => {
    try {
      await Linking.openURL(WEB_URL)
    } catch {
      Alert.alert(
        'Web se nepodařilo otevřít',
        `Najdete ho na adrese ${WEB_URL}`,
      )
    }
  }

  const rowLine = { borderBottomColor: palette.hairline }

  return (
    <ThemedView style={styles.screen}>
      {/* flexGrow, so the footer sits at the bottom but still scrolls with a big font */}
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing.lg },
        ]}
      >
        <View style={styles.header}>
          <ThemedLogo style={styles.logo} />
          <ThemedText title={true} style={styles.name}>
            Hravé reflexy na doma
          </ThemedText>
        </View>

        <View style={[styles.list, { borderTopColor: palette.hairline }]}>
          <Pressable
            onPress={openWeb}
            accessibilityRole="link"
            accessibilityLabel="Web projektu, otevře se v prohlížeči"
            style={({ pressed }) => [
              styles.row,
              rowLine,
              pressed && styles.pressed,
            ]}
          >
            <ThemedText title={true} style={styles.rowTitle}>
              Web projektu
            </ThemedText>
            <ExternalLink size={20} color={palette.secondary} strokeWidth={2} />
          </Pressable>

          {/* One item for the screen reader: „Verze 1.0.0" */}
          <View
            accessible
            accessibilityLabel={`Verze ${version}`}
            style={[styles.row, rowLine]}
          >
            <ThemedText title={true} style={styles.rowTitle}>
              Verze
            </ThemedText>
            <ThemedText>{version}</ThemedText>
          </View>
        </View>

        <ThemedText style={styles.footer}>
          Aplikace nenahrazuje odbornou terapii.
        </ThemedText>
      </ScrollView>
    </ThemedView>
  )
}

export default AboutScreen

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  logo: {
    width: 112,
    height: 112,
    resizeMode: 'contain',
  },
  name: {
    ...typography.headlineMd,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  // Rows like in Nastavení: full width, hairlines above and between
  list: {
    borderTopWidth: 1,
  },
  row: {
    minHeight: 56,
    paddingHorizontal: spacing.screen,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderBottomWidth: 1,
  },
  rowTitle: {
    flex: 1,
    fontFamily: fonts.semiBold,
  },
  footer: {
    ...typography.bodySm,
    textAlign: 'center',
    marginTop: 'auto',
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.screen,
  },
  pressed: {
    opacity: 0.7,
  },
})
