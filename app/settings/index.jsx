import { Alert, Linking, StyleSheet, View } from 'react-native'
import Constants from 'expo-constants'
import { router } from 'expo-router'
import { Info, Mail, Moon, Trash2 } from 'lucide-react-native'
import { spacing } from '../../constants/theme'

//themed components
import ThemedView from '../../components/ui/ThemedView'

import SettingsRow from '../../components/settings/SettingsRow'

const FEEDBACK_EMAIL = 'nvs-platform@seznam.cz'

const SettingsScreen = () => {
  // The version from app.json, so it never has to be changed here by hand
  const version = Constants.expoConfig.version

  // Opens the phone's e-mail app with the address, subject and app version filled in
  const sendFeedback = async () => {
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

  return (
    <ThemedView style={styles.screen}>
      <View style={styles.list}>
        <SettingsRow
          Icon={Mail}
          title="Zpětná vazba"
          subtitle="Napište nám e-mail"
          onPress={sendFeedback}
        />
        <SettingsRow Icon={Moon} title="Vzhled" subtitle="Světlý" />
        <SettingsRow
          Icon={Trash2}
          title="Smazat data"
          subtitle="Záznamy i poznámky"
        />
        <SettingsRow
          Icon={Info}
          title="O aplikaci"
          subtitle={`Verze ${version}`}
          onPress={() => router.push('/settings/about')}
        />
      </View>
    </ThemedView>
  )
}

export default SettingsScreen

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  list: {
    paddingTop: spacing.xs,
  },
})
