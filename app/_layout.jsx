import { useEffect } from 'react'
import { router, Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Appearance, Pressable, StyleSheet, View } from 'react-native'
import { Ellipsis } from 'lucide-react-native'
import { Image } from 'expo-image'
import DevButton from '../components/DevButton'
import { useColors, fonts } from '../constants/theme'
import { getAppearance } from '../storage/records'
import '../constants/calendarLocale'

import {
  useFonts,
  NunitoSans_400Regular,
  NunitoSans_500Medium,
  NunitoSans_600SemiBold,
  NunitoSans_700Bold,
  NunitoSans_800ExtraBold,
  NunitoSans_400Regular_Italic,
} from '@expo-google-fonts/nunito-sans'

const RootLayout = () => {
  const palette = useColors()
  const styles = getStyles(palette)
  const [loaded, error] = useFonts({
    NunitoSans_400Regular,
    NunitoSans_500Medium,
    NunitoSans_600SemiBold,
    NunitoSans_700Bold,
    // Only for the big title on the „Hotovo" screen
    NunitoSans_800ExtraBold,
    // Only for quiet hints, e.g. „Zatím tu nic není" in an empty notes card
    NunitoSans_400Regular_Italic,
  })

  // Switches the app to the look chosen in Nastavení, once when it starts
  useEffect(() => {
    const loadAppearance = async () => {
      Appearance.setColorScheme(await getAppearance())
    }
    loadAppearance()
  }, [])

  // Wait until the fonts are loaded, so the text doesn't start in the system font
  if (!loaded && !error) {
    return null
  }

  return (
    <>
      {/* Status bar icons follow the light/dark mode */}
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: palette.background },
          headerStyle: { backgroundColor: palette.background },
          // Soft system shadow under the header, so it stands out from the white page
          headerShadowVisible: true,
          headerTintColor: palette.text,
          headerTitleStyle: { fontFamily: fonts.bold },
        }}
      >
        {/* The welcome screen has no header */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        {/* One header shared by all tabs (Domů, Kalendář, Poznámky, Průvodce) */}
        <Stack.Screen
          name="(tabs)"
          options={{
            title: 'Miuška',
            // Cat avatar in the left corner of the header
            headerLeft: () => (
              <Image
                source={require('../assets/img/avatar-cat.svg')}
                style={styles.avatar}
              />
            ),

            // Icon in the right corner opens the settings,
            // during development the dev button sits next to it
            headerRight: () => (
              <View style={styles.headerRight}>
                {__DEV__ && <DevButton />}
                <Pressable
                  onPress={() => router.push('/settings')}
                  accessibilityLabel="Nastavení"
                  accessibilityRole="button"
                  // The icon is 24 px; this makes the touch area 48 px
                  hitSlop={12}
                  style={({ pressed }) => [pressed && styles.pressed]}
                >
                  <Ellipsis size={24} color={palette.text} strokeWidth={2} />
                </Pressable>
              </View>
            ),
          }}
        />

        <Stack.Screen
          name="workout"
          options={{ headerShown: false, gestureEnabled: false }}
        />
        {/* The big title on the page is enough; the way on is the „Hotovo" button */}
        <Stack.Screen name="done" options={{ headerShown: false }} />
        <Stack.Screen
          name="library/index"
          options={{ title: 'Knihovna cviků' }}
        />
        <Stack.Screen name="library/starfish" options={{ title: 'Hvězdice' }} />
        <Stack.Screen name="guide/reflexes" options={{ title: 'Průvodce' }} />
        <Stack.Screen name="guide/nvs" options={{ title: 'Průvodce' }} />
        <Stack.Screen name="guide/therapies" options={{ title: 'Průvodce' }} />
        <Stack.Screen name="settings/index" options={{ title: 'Nastavení' }} />
        {/* The Nastavení rows open their screens from the right, as settings
            usually do (only here; the rest of the app keeps the system default) */}
        <Stack.Screen
          name="settings/feedback"
          options={{ title: 'Zpětná vazba', animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="settings/appearance"
          options={{ title: 'Vzhled', animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="settings/delete"
          options={{ title: 'Smazat data', animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="settings/about"
          options={{ title: 'O aplikaci', animation: 'slide_from_right' }}
        />
        <Stack.Screen name="journey" options={{ title: 'Vaše cesta' }} />
      </Stack>
    </>
  )
}

export default RootLayout

const getStyles = (palette) =>
  StyleSheet.create({
    avatar: {
      width: 36,
      height: 36,
      marginRight: 12,
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    pressed: {
      opacity: 0.7,
    },
  })
