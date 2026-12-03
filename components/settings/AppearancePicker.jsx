import { Pressable, StyleSheet, View } from 'react-native'
import { Moon, Smartphone, Sun } from 'lucide-react-native'
import { useColors, fonts, radius, spacing } from '../../constants/theme'

//themed components
import ThemedText from '../ui/ThemedText'

// The three looks; Nastavení uses the labels for the row subtitle too
export const APPEARANCE_OPTIONS = [
  { value: 'light', label: 'Světlý', Icon: Sun },
  { value: 'dark', label: 'Tmavý', Icon: Moon },
  { value: 'auto', label: 'Podle systému', Icon: Smartphone },
]

// The three looks on the „Vzhled" screen as rows in one grey group (variant V1,
// 2026-12-03): icon, label, radio. A tap picks one.
// Only the look: the screen gives the chosen value and saves a new one in onChange.
const AppearancePicker = ({ value, onChange }) => {
  const palette = useColors()

  return (
    <View
      accessibilityRole="radiogroup"
      style={[styles.group, { backgroundColor: palette.greySurface }]}
    >
      {APPEARANCE_OPTIONS.map((option, index) => {
        const isSelected = option.value === value
        const isLast = index === APPEARANCE_OPTIONS.length - 1

        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ checked: isSelected }}
            onPress={() => onChange(option.value)}
            style={({ pressed }) => [
              styles.row,
              !isLast && {
                borderBottomWidth: 1,
                borderBottomColor: palette.hairline,
              },
              pressed && styles.pressed,
            ]}
          >
            <option.Icon size={22} color={palette.text} strokeWidth={2} />
            <ThemedText title={true} style={styles.label}>
              {option.label}
            </ThemedText>
            <View
              style={[
                styles.radio,
                { borderColor: isSelected ? palette.primary : palette.textAlt },
              ]}
            >
              {isSelected && (
                <View
                  style={[
                    styles.radioDot,
                    { backgroundColor: palette.primary },
                  ]}
                />
              )}
            </View>
          </Pressable>
        )
      })}
    </View>
  )
}

export default AppearancePicker

const styles = StyleSheet.create({
  group: {
    borderRadius: radius.default + spacing['2xs'],
    paddingHorizontal: spacing.md,
  },
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    flex: 1,
    fontFamily: fonts.semiBold,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: radius.pill,
  },
  pressed: {
    opacity: 0.7,
  },
})
