import { Pressable, StyleSheet, View } from 'react-native'
import { ChevronRight } from 'lucide-react-native'
import { useColors, fonts, spacing, typography } from '../../constants/theme'

//themed components
import ThemedText from '../ui/ThemedText'

const SettingsRow = ({ Icon, title, subtitle, onPress }) => {
  const palette = useColors()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.row,
        { borderBottomColor: palette.hairline },
        pressed && styles.pressed,
      ]}
    >
      <Icon size={24} color={palette.text} strokeWidth={2} />

      <View style={styles.texts}>
        <ThemedText title={true} style={styles.title}>
          {title}
        </ThemedText>
        <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>
      </View>

      <ChevronRight size={20} color={palette.secondary} strokeWidth={2} />
    </Pressable>
  )
}

export default SettingsRow

const styles = StyleSheet.create({
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.screen,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
  texts: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.semiBold,
  },
  subtitle: {
    ...typography.bodySm,
  },
  pressed: {
    opacity: 0.7,
  },
})
