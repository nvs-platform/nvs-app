import { useEffect, useState } from 'react'
import { Alert, Appearance, StyleSheet } from 'react-native'
import { spacing } from '../../constants/theme'
import { getAppearance, saveAppearance } from '../../storage/records'

//themed components
import ThemedView from '../../components/ui/ThemedView'
import ThemedText from '../../components/ui/ThemedText'

import AppearancePicker from '../../components/settings/AppearancePicker'

// „Vzhled": the parent picks Světlý / Tmavý / Podle systému. A tap changes the look at
// once and saves it; the screen stays open, so the parent sees the result.
const AppearanceScreen = () => {
  // The chosen look: 'light', 'dark' or 'auto'; loaded from the phone on open
  const [appearance, setAppearance] = useState(null)

  useEffect(() => {
    const loadAppearance = async () => {
      setAppearance(await getAppearance())
    }
    loadAppearance()
  }, [])

  const changeAppearance = async (newAppearance) => {
    setAppearance(newAppearance)
    Appearance.setColorScheme(newAppearance)
    try {
      await saveAppearance(newAppearance)
    } catch {
      Alert.alert(
        'Vzhled se nepodařilo uložit',
        'Po dalším spuštění se může vrátit ten předchozí.',
      )
    }
  }

  return (
    <ThemedView style={styles.screen}>
      <ThemedText style={styles.hint}>Jak má aplikace vypadat?</ThemedText>
      <AppearancePicker value={appearance} onChange={changeAppearance} />
    </ThemedView>
  )
}

export default AppearanceScreen

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.lg,
  },
  hint: {
    marginBottom: spacing.lg,
  },
})
