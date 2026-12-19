import { useEffect, useState } from 'react'
import { router, Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Appearance, Pressable, StyleSheet, View } from 'react-native'
import { Ellipsis } from 'lucide-react-native'
import DevButton from '../components/DevButton'
import ProfileSwitcher from '../components/profile/ProfileSwitcher'
import { useColors, fonts } from '../constants/theme'
import { getAppearance, getProfileId, saveProfileId } from '../storage/records'
import { profiles } from '../data/profiles'
import { ProfileContext } from '../hooks/useProfile'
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

  // The id of the chosen profile; null until it is loaded
  const [profileId, setProfileId] = useState(null)

  // Opens the app with the profile chosen last time, once when it starts
  useEffect(() => {
    const loadProfile = async () => {
      setProfileId(await getProfileId())
    }
    loadProfile()
  }, [])

  // The whole profile (nickname, avatar, program) for the chosen id
  const profile = profiles.find((item) => item.id === profileId) ?? profiles[0]

  // Switches to another profile and remembers it for the next start
  const switchProfile = async (newProfileId) => {
    setProfileId(newProfileId)
    await saveProfileId(newProfileId)
  }

  // Wait until the fonts and the chosen profile are loaded,
  // so the text doesn't start in the system font
  if ((!loaded && !error) || profileId === null) {
    return null
  }

  return (
    <>
      {/* Status bar icons follow the light/dark mode */}
      <StatusBar style="auto" />
      {/* Every screen inside can read the chosen profile with useProfile() */}
      <ProfileContext.Provider value={{ profile, switchProfile }}>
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
              title: profile.nickname,
              // Avatar of the chosen profile in the left corner of the header;
              // a tap on it lets the parent switch to another profile
              headerLeft: () => (
                <ProfileSwitcher
                  profile={profile}
                  profiles={profiles}
                  onSwitch={switchProfile}
                />
              ),

              // Icon in the right corner opens the settings,
              // during development the dev button sits next to it (only for Tester,
              // who has the test data)
              headerRight: () => (
                <View style={styles.headerRight}>
                  {__DEV__ && profile.id === 'tester' && <DevButton />}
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
          <Stack.Screen
            name="library/starfish"
            options={{ title: 'Hvězdice' }}
          />
          <Stack.Screen name="guide/reflexes" options={{ title: 'Průvodce' }} />
          <Stack.Screen name="guide/nvs" options={{ title: 'Průvodce' }} />
          <Stack.Screen
            name="guide/therapies"
            options={{ title: 'Průvodce' }}
          />
          <Stack.Screen
            name="settings/index"
            options={{ title: 'Nastavení' }}
          />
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
      </ProfileContext.Provider>
    </>
  )
}

export default RootLayout

const getStyles = (palette) =>
  StyleSheet.create({
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    pressed: {
      opacity: 0.7,
    },
  })
