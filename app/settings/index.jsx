import { useCallback, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import Constants from 'expo-constants'
import { router, useFocusEffect } from 'expo-router'
import { Info, Mail, Moon, Trash2 } from 'lucide-react-native'
import { spacing } from '../../constants/theme'
import { getAppearance } from '../../storage/records'

//themed components
import ThemedView from '../../components/ui/ThemedView'

import SettingsRow from '../../components/settings/SettingsRow'
import { APPEARANCE_OPTIONS } from '../../components/settings/AppearancePicker'

const SettingsScreen = () => {
  // The version from app.json, so it never has to be changed here by hand
  const version = Constants.expoConfig.version

  // The chosen look: 'light', 'dark' or 'auto', for the „Vzhled" row subtitle
  // null until loaded, so the row doesn't flash „Podle systému" first
  const [appearance, setAppearance] = useState(null)
  // Its Czech name, e.g. „Podle systému"; empty while loading
  const appearanceLabel =
    APPEARANCE_OPTIONS.find((option) => option.value === appearance)?.label ??
    ''

  // Loads the saved look whenever Nastavení shows, also after coming back from „Vzhled"
  useFocusEffect(
    useCallback(() => {
      const loadAppearance = async () => {
        setAppearance(await getAppearance())
      }
      loadAppearance()
    }, []),
  )

  return (
    <ThemedView style={styles.screen}>
      <View style={styles.list}>
        <SettingsRow
          Icon={Mail}
          title="Zpětná vazba"
          subtitle="Napište nám e-mail"
          onPress={() => router.push('/settings/feedback')}
        />
        <SettingsRow
          Icon={Moon}
          title="Vzhled"
          subtitle={appearanceLabel}
          onPress={() => router.push('/settings/appearance')}
        />
        <SettingsRow
          Icon={Trash2}
          title="Smazat data"
          subtitle="Záznamy i poznámky"
          onPress={() => router.push('/settings/delete')}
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
