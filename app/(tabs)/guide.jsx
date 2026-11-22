import { ScrollView, StyleSheet } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { spacing, typography, getTabBarSpace } from '../../constants/theme'
import { Link } from 'expo-router'

//themed components
import ThemedView from '../../components/ui/ThemedView'
import ThemedText from '../../components/ui/ThemedText'
import ThemedButton from '../../components/ui/ThemedButton'

const GuideScreen = () => {
  const insets = useSafeAreaInsets()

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

        <Link href="/info-nvs" asChild>
          <ThemedButton title="Neurovývojová stimulace" style={styles.button} />
        </Link>

        <Link href="/reflexes" asChild>
          <ThemedButton title="Primární reflexy" style={styles.button} />
        </Link>

        <Link href="/library" asChild>
          <ThemedButton title="Knihovna cviků" style={styles.button} />
        </Link>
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
    alignItems: 'center',
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.xl,
    gap: 15,
  },
  title: {
    ...typography.headlineLg,
    alignSelf: 'flex-start',
  },
  button: {
    alignSelf: 'stretch',
  },
})
