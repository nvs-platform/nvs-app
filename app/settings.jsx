import { StyleSheet, View } from 'react-native'
import Constants from 'expo-constants'
import { Info, Mail, Moon, Trash2 } from 'lucide-react-native'
import { spacing } from '../constants/theme'

//themed components
import ThemedView from '../components/ui/ThemedView'

import SettingsRow from '../components/settings/SettingsRow'

const SettingsScreen = () => {
  // The version from app.json, so it never has to be changed here by hand
  const version = Constants.expoConfig.version

  return (
    <ThemedView style={styles.screen}>
      <View style={styles.list}>
        <SettingsRow
          Icon={Mail}
          title="Zpětná vazba"
          subtitle="Napište nám e-mail"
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
