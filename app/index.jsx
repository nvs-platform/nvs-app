import { StyleSheet } from 'react-native'
import { spacing, typography } from '../constants/theme'
import { Link } from 'expo-router'

//themed components
import ThemedView from '../components/ui/ThemedView'
import ThemedLogo from '../components/ui/ThemedLogo'
import Spacer from '../components/ui/Spacer'
import ThemedText from '../components/ui/ThemedText'
import ThemedButton from '../components/ui/ThemedButton'

const WelcomeScreen = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedLogo style={styles.logo} />
      <Spacer height={24} />

      <ThemedText style={styles.title} title={true}>
        Hravé reflexy
      </ThemedText>
      <Spacer height={8} />

      <ThemedText style={styles.subtitle}>
        Neurovývojová stimulace s úsměvem
      </ThemedText>
      <Spacer height={32} />

      <Link href="/home" replace asChild>
        <ThemedButton title="Pokračovat" style={styles.button} />
      </Link>
    </ThemedView>
  )
}

export default WelcomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.screen,
  },
  logo: {
    width: 280,
    height: 280,
    resizeMode: 'contain',
  },
  title: {
    ...typography.headlineLg,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.bodyLg,
    textAlign: 'center',
  },
  button: {
    alignSelf: 'stretch',
  },
})
