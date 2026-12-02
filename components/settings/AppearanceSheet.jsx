import { Pressable, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import BottomSheet, { BottomSheetView } from '@expo/ui/community/bottom-sheet'
import {
  colors,
  useColors,
  fonts,
  radius,
  spacing,
  typography,
} from '../../constants/theme'

//themed components
import ThemedText from '../ui/ThemedText'
// The three looks; Nastavení uses the labels for the row subtitle too
export const APPEARANCE_OPTIONS = [
  { value: 'light', label: 'Světlý' },
  { value: 'dark', label: 'Tmavý' },
  { value: 'auto', label: 'Podle systému' },
]

// A tiny drawing of an app screen in one palette: a title line, a card and two buttons.
// `side` cuts it in half for „Podle systému" (left half light, right half dark).
const MiniScreen = ({ palette, side }) => {
  const halfRadius =
    side === 'left'
      ? { borderTopRightRadius: 0, borderBottomRightRadius: 0 }
      : side === 'right'
        ? { borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }
        : null
  const halfPadding =
    side === 'left'
      ? { paddingRight: 0 }
      : side === 'right'
        ? { paddingLeft: 0 }
        : null

  return (
    <View
      style={[
        styles.miniScreen,
        halfPadding,
        { backgroundColor: palette.background },
      ]}
    >
      {side !== 'right' && (
        <View style={[styles.miniTitle, { backgroundColor: palette.text }]} />
      )}
      {side === 'right' && <View style={styles.miniTitleSpace} />}
      <View
        style={[
          styles.miniCard,
          halfRadius,
          // beige, not greySurface: greySurface almost vanishes on the white preview
          { backgroundColor: palette.beige },
        ]}
      />
      <View
        style={[
          styles.miniButton,
          halfRadius,
          { backgroundColor: palette.primary },
        ]}
      />
      <View
        style={[
          styles.miniButton,
          styles.miniButtonSecond,
          halfRadius,
          { backgroundColor: palette.mutedSurface },
        ]}
      />
    </View>
  )
}

// The preview of one option: light, dark, or both halves side by side
const Preview = ({ value }) => {
  if (value === 'auto') {
    return (
      <View style={styles.previewRow}>
        <MiniScreen palette={colors.light} side="left" />
        <MiniScreen palette={colors.dark} side="right" />
      </View>
    )
  }

  return <MiniScreen palette={colors[value]} />
}

// The window „Vzhled": three previews of the app, a tap picks one.
// Only the look: Nastavení gives the chosen value and saves a new one in onChange.
const AppearanceSheet = ({ ref, value, onChange }) => {
  const palette = useColors()
  const insets = useSafeAreaInsets()

  return (
    <BottomSheet
      ref={ref}
      index={-1}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: palette.background }}
    >
      <BottomSheetView
        style={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}
      >
        <ThemedText title={true} style={styles.title}>
          Vzhled
        </ThemedText>
        <ThemedText style={styles.hint}>Jak má aplikace vypadat?</ThemedText>

        <View accessibilityRole="radiogroup" style={styles.options}>
          {APPEARANCE_OPTIONS.map((option) => {
            const isSelected = option.value === value

            return (
              <Pressable
                key={option.value}
                accessibilityRole="radio"
                accessibilityLabel={option.label}
                accessibilityState={{ checked: isSelected }}
                onPress={() => onChange(option.value)}
                style={({ pressed }) => [
                  styles.option,
                  pressed && styles.pressed,
                ]}
              >
                {/* Decoration only: the screen reader reads the label */}
                <View
                  importantForAccessibility="no-hide-descendants"
                  accessibilityElementsHidden
                  style={[
                    styles.preview,
                    {
                      borderColor: isSelected
                        ? palette.primary
                        : palette.fieldBorder,
                    },
                  ]}
                >
                  <Preview value={option.value} />
                </View>

                {/* Takes the free height, so the radios stay in one line
                    when „Podle systému" wraps onto two lines */}
                <View style={styles.labelBox}>
                  {/* Capped, so „systému" never breaks mid-word in a narrow tile */}
                  <ThemedText
                    title={true}
                    maxFontSizeMultiplier={1.6}
                    style={styles.label}
                  >
                    {option.label}
                  </ThemedText>
                </View>

                <View
                  style={[
                    styles.radio,
                    {
                      borderColor: isSelected
                        ? palette.primary
                        : palette.textAlt,
                    },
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
      </BottomSheetView>
    </BottomSheet>
  )
}

export default AppearanceSheet

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.screen,
  },
  title: {
    ...typography.headlineMd,
  },
  hint: {
    ...typography.bodySm,
    marginTop: spacing['2xs'],
    // More room before the previews, so the heading stands apart (asked 2026-12-02)
    marginBottom: spacing.lg,
  },
  options: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  option: {
    flex: 1,
    alignItems: 'center',
  },
  // Always a 2 px border, only its color changes, so picking doesn't shift anything
  preview: {
    alignSelf: 'stretch',
    height: 112,
    borderRadius: radius.default,
    borderWidth: 2,
    overflow: 'hidden',
  },
  previewRow: {
    flex: 1,
    flexDirection: 'row',
  },
  miniScreen: {
    flex: 1,
    padding: spacing.xs,
  },
  miniTitle: {
    width: '55%',
    height: 6,
    borderRadius: radius.pill,
    opacity: 0.6,
  },
  // Keeps the right half's blocks level with the left half's
  miniTitleSpace: {
    height: 6,
  },
  miniCard: {
    height: 30,
    marginTop: spacing.xs,
    borderRadius: radius.sm,
  },
  miniButton: {
    height: 12,
    marginTop: spacing.xs,
    borderRadius: radius.pill,
  },
  miniButtonSecond: {
    marginTop: spacing['2xs'],
  },
  labelBox: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  label: {
    ...typography.bodySm,
    fontFamily: fonts.semiBold,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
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
