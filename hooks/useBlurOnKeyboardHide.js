import { useEffect } from 'react'
import { Keyboard, Platform } from 'react-native'

// When the keyboard hides, the field loses the cursor too, so its onBlur runs (that is
// where the notes save an edit or a new note). Needed for the Android back button: it
// hides the keyboard but leaves the cursor in the field, and the text would be lost.
// Android only: iPhone has no back button, and iOS also reports a hidden keyboard
// right after a field gets the cursor (e.g. with a hardware keyboard), which closed
// the new field at once.
const useBlurOnKeyboardHide = () => {
  useEffect(() => {
    if (Platform.OS !== 'android') {
      return
    }
    const hide = Keyboard.addListener('keyboardDidHide', () =>
      Keyboard.dismiss(),
    )
    return () => hide.remove()
  }, [])
}

export default useBlurOnKeyboardHide
