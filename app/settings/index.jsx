import { useRef } from 'react'
import { Alert, Linking, StyleSheet, View } from 'react-native'
import Constants from 'expo-constants'
import { router } from 'expo-router'
import { Info, Mail, Moon, Trash2 } from 'lucide-react-native'
import { spacing } from '../../constants/theme'
import { clearExerciseRecords, clearNotes } from '../../storage/records'

//themed components
import ThemedView from '../../components/ui/ThemedView'

import SettingsRow from '../../components/settings/SettingsRow'
import DeleteDataSheet from '../../components/settings/DeleteDataSheet'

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

  // The window „Smazat data", opened by its row
  const deleteSheetRef = useRef(null)

  // Deletes the exercise records and all notes. Returns true when it worked, so the
  // window can show „Data jsou smazaná"; on an error it says so and returns false.
  // During development the test data come back on the next read (data/testData.js).
  const deleteData = async () => {
    try {
      await clearExerciseRecords()
      await clearNotes()
      return true
    } catch {
      Alert.alert('Data se nepodařilo smazat', 'Zkuste to prosím znovu.')
      return false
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
          onPress={() => deleteSheetRef.current?.present()}
        />
        <SettingsRow
          Icon={Info}
          title="O aplikaci"
          subtitle={`Verze ${version}`}
          onPress={() => router.push('/settings/about')}
        />
      </View>

      <DeleteDataSheet ref={deleteSheetRef} onDelete={deleteData} />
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
