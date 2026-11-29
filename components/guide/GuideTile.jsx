import { Pressable, StyleSheet, View } from 'react-native'
import { useColors, radius, spacing, typography } from '../../constants/theme'

//themed components
import ThemedText from '../ui/ThemedText'

const GuideTile = ({ title, subtitle, Icon, iconColor, fill, onPress }) => {
  const palette = useColors()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      style={({ pressed }) => [
        styles.tile,
        { backgroundColor: fill },
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[styles.iconCircle, { backgroundColor: palette.background }]}
      >
        <Icon size={20} color={iconColor} strokeWidth={2} />
      </View>

      <ThemedText
        title={true}
        style={styles.title}
        android_hyphenationFrequency="normal"
      >
        {title}
      </ThemedText>
      <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>
    </Pressable>
  )
}

export default GuideTile

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    padding: spacing.screen,
    borderRadius: radius.card,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: spacing['2xs'],
  },
  subtitle: {
    ...typography.bodySm,
  },
  pressed: {
    opacity: 0.7,
  },
})
