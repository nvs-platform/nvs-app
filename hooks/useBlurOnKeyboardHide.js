import { useEffect } from 'react'
import { Keyboard } from 'react-native'

// When the keyboard hides, the field loses the cursor too, so its onBlur runs (that is
// where the notes save an edit or a new note). Needed for the Android back button: it
// hides the keyboard but leaves the cursor in the field, and the text would be lost.
const useBlurOnKeyboardHide = () => {
  useEffect(() => {
    const hide = Keyboard.addListener('keyboardDidHide', () =>
      Keyboard.dismiss(),
    )
    return () => hide.remove()
  }, [])
}

export default useBlurOnKeyboardHide
