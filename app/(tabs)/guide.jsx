import { ScrollView, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { Lightbulb, Play, Sprout, Users } from 'lucide-react-native'
import {
  useColors,
  spacing,
  typography,
  getTabBarSpace,
} from '../../constants/theme'

//themed components
import ThemedView from '../../components/ui/ThemedView'
import ThemedText from '../../components/ui/ThemedText'

import GuideTile from '../../components/guide/GuideTile'

const GuideScreen = () => {
  const insets = useSafeAreaInsets()
  const palette = useColors()

  return (
    <ThemedView style={styles.screen}>
      {/* Scrolls, so with a big system font or more links the last one can still come
          out from under the floating tab bar */}
      <ScrollView
        contentContainerStyle={[
          styles.container,
          // Room for the floating tab bar, which lies over the screen
          { paddingBottom: getTabBarSpace(insets.bottom) + spacing.lg },
        ]}
        alwaysBounceVertical={false}
      >
        <ThemedText style={styles.title} title={true}>
          Průvodce
        </ThemedText>

        <ThemedText style={styles.intro}>
          Když si chcete něco ověřit nebo se dozvědět víc.
        </ThemedText>

        <View style={styles.grid}>
          <View style={styles.row}>
            <GuideTile
              title="NVS"
              subtitle="Neurovývojová stimulace, co to vlastně je"
              Icon={Sprout}
              iconColor={palette.secondary}
              fill={palette.mutedSurface}
              onPress={() => router.push('/guide/nvs')}
            />
            <GuideTile
              title="Primární reflexy"
              subtitle="Co reflexy dělají a proč je cvičíme"
              Icon={Lightbulb}
              iconColor={palette.textAlt}
              fill={palette.beige}
              onPress={() => router.push('/guide/reflexes')}
            />
          </View>

          <View style={styles.row}>
            <GuideTile
              title="Knihovna cviků"
              subtitle="Cviky Série 1 s vysvětlením"
              Icon={Play}
              iconColor={palette.tertiaryStrong}
              fill={palette.pinkSurface}
              onPress={() => router.push('/library')}
            />
            <GuideTile
              title="Další terapie"
              subtitle="Jiné metody, se kterými se setkáte"
              Icon={Users}
              iconColor={palette.primary}
              fill={palette.greySurface}
              onPress={() => router.push('/guide/therapies')}
            />
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  )
}

export default GuideScreen

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.xl,
  },
  title: {
    ...typography.headlineLg,
    alignSelf: 'flex-start',
  },
  intro: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  grid: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
})
