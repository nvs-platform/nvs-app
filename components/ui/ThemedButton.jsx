import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useColors, typography, spacing, radius } from '../../constants/theme'

// Pill button. variant: 'primary' | 'secondary' | 'encouragement' | 'danger' | 'outline';
// icon: a Lucide icon before the title; count: a number in a circle on the right
const ThemedButton = ({
  title,
  icon: Icon,
  count,
  variant = 'primary',
  disabled = false,
  style,
  ...props
}) => {
  const palette = useColors()
  const hasCount = count > 0

  let backgroundColor = palette.primary
  let textColor = palette.onPrimary
  if (variant === 'secondary') {
    backgroundColor = palette.mutedSurface
    textColor = palette.text
  }
  if (variant === 'encouragement') {
    backgroundColor = palette.tertiary
    textColor = palette.text
  }
  // Soft on purpose: a full red fill was the loudest thing in Nastavení (2026-12-03)
  if (variant === 'danger') {
    backgroundColor = palette.errorSurface
    textColor = palette.error
  }
  if (variant === 'outline') {
    backgroundColor = 'transparent'
    textColor = palette.text
  }

  return (
    <Pressable
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor },
        hasCount && styles.withCount,
        variant === 'primary' && styles.shadow,
        variant === 'secondary' && {
          borderWidth: 1,
          borderColor: palette.hairline,
        },
        variant === 'danger' && {
          borderWidth: 1.5,
          borderColor: palette.errorBorder,
        },
        variant === 'outline' && {
          borderWidth: 1.5,
          borderColor: palette.fieldBorder,
        },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
      {...props}
      role="button"
    >
      {Icon && <Icon size={20} color={textColor} strokeWidth={2} />}
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      {/* The count right after the title; the whole row stays centred */}
      {hasCount && (
        <View
          style={[
            styles.countCircle,
            { backgroundColor: palette.onPrimarySoft },
          ]}
        >
          <Text style={[styles.countText, { color: textColor }]}>{count}</Text>
        </View>
      )}
    </Pressable>
  )
}

export default ThemedButton

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    flexDirection: 'row',
    gap: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadow: {
    boxShadow: '0 6px 16px -4px rgba(30, 127, 150, 0.35)',
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    ...typography.labelLg,
  },
  withCount: {
    paddingRight: 80,
  },
  countCircle: {
    position: 'absolute',
    right: 20,
    minWidth: 26,
    height: 26,
    paddingHorizontal: 6,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    ...typography.labelMd,
  },
})
