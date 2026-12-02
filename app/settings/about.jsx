import { Alert, Linking, ScrollView, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Constants from 'expo-constants'
import { ExternalLink } from 'lucide-react-native'
import { useColors, spacing, typography } from '../../constants/theme'

//themed components
import ThemedView from '../../components/ui/ThemedView'
import ThemedText from '../../components/ui/ThemedText'
import ThemedLogo from '../../components/ui/ThemedLogo'

import SettingsRow from '../../components/settings/SettingsRow'

const WEB_URL = 'https://nvs-platform.github.io/nvs-web/'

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

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
      >
        <View style={styles.header}>
          <ThemedLogo style={styles.logo} />
          <ThemedText title={true} style={styles.name}>
            Hravé reflexy na doma
          </ThemedText>
          <ThemedText style={styles.version}>verze {version}</ThemedText>
        </View>

        <View style={styles.texts}>
          <ThemedText style={styles.text}>
            Aplikace nenahrazuje odbornou terapii.
          </ThemedText>
        </View>

        {/* A line above too, so the only row on the page doesn't float */}
        <View style={[styles.link, { borderTopColor: palette.hairline }]}>
          <SettingsRow
            Icon={ExternalLink}
            title="Web projektu"
            subtitle="nvs-platform.github.io"
            onPress={openWeb}
          />
        </View>
      </ScrollView>
    </ThemedView>
  )
}

export default AboutScreen

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  logo: {
    width: 160,
    height: 160,
    resizeMode: 'contain',
  },
  name: {
    ...typography.headlineMd,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  version: {
    ...typography.bodySm,
    marginTop: spacing['2xs'],
  },
  texts: {
    gap: spacing.sm,
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.lg,
  },
  text: {
    ...typography.bodyLg,
    textAlign: 'center',
  },
  link: {
    marginTop: spacing.md,
    borderTopWidth: 1,
  },
})
