import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Check } from 'lucide-react-native'
import BottomSheet, { BottomSheetView } from '@expo/ui/community/bottom-sheet'
import { useColors, radius, spacing, typography } from '../../constants/theme'

//themed components
import ThemedText from '../ui/ThemedText'
import ThemedButton from '../ui/ThemedButton'

// The window „Smazat data": a sheet that slides up over Nastavení and asks first.
// Only the look: Nastavení opens it with ref.current.present() and deletes the data.
const DeleteDataSheet = ({ ref, onDelete }) => {
  const palette = useColors()
  const insets = useSafeAreaInsets()
  // false = the question, true = „Data jsou smazaná"
  const [isDeleted, setIsDeleted] = useState(false)

  // Asks Nastavení to delete the data; when that worked, shows „Data jsou smazaná"
  const handleDelete = async () => {
    const deleted = await onDelete()
    if (deleted) {
      setIsDeleted(true)
    }
  }

  return (
    <BottomSheet
      ref={ref}
      // -1 = closed, the sheet waits until Nastavení calls present()
      index={-1}
      enablePanDownToClose
      // Next time the sheet opens, it asks again
      onClose={() => setIsDeleted(false)}
      backgroundStyle={{ backgroundColor: palette.background }}
    >
      <BottomSheetView
        style={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}
      >
        {isDeleted ? (
          <>
            <View
              style={[
                styles.doneIcon,
                { backgroundColor: palette.mutedSurface },
              ]}
            >
              <Check size={32} color={palette.secondary} strokeWidth={2} />
            </View>
            <ThemedText title={true} style={[styles.title, styles.centered]}>
              Data jsou smazaná
            </ThemedText>
            <ThemedButton
              title="Hotovo"
              onPress={() => ref.current?.dismiss()}
            />
          </>
        ) : (
          <>
            <View>
              <ThemedText title={true} style={styles.title}>
                Smazat všechna data?
              </ThemedText>
              <ThemedText style={styles.text}>
                Záznamy cvičení a poznámky se trvale smažou.
              </ThemedText>
            </View>

            <ThemedButton
              title="Smazat"
              variant="danger"
              onPress={handleDelete}
            />
            <ThemedButton
              title="Zrušit"
              variant="outline"
              onPress={() => ref.current?.dismiss()}
            />
          </>
        )}
      </BottomSheetView>
    </BottomSheet>
  )
}

export default DeleteDataSheet

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.screen,
    gap: spacing.md,
  },
  title: {
    ...typography.headlineMd,
  },
  text: {
    marginTop: spacing.xs,
  },
  doneIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  centered: {
    textAlign: 'center',
  },
})
