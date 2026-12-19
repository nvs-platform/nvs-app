// Design tokens from docs/DESIGN.md. The palette is not final — change colors here only.

import { useColorScheme } from 'react-native'

// Both palettes have the same keys. `dark` is a first draft.
export const colors = {
  light: {
    // Darker than the first #35AFCB, so white button text has enough contrast (4.6 : 1)
    primary: '#1E7F96',
    secondary: '#788A6D',
    // Lighter sage for soft borders, e.g. today's row on Home
    secondarySoft: '#B4C0AC',
    tertiary: '#E9B69A',
    // Darker apricot for icons on pinkSurface (tertiary is too pale there: 1.5 : 1, this 3.3 : 1)
    tertiaryStrong: '#B5714F',
    background: '#FFFFFF',
    card: '#FFFDF8',
    mutedSurface: '#E8EDE3',
    // Big faint icons behind the text of the calendar day card, a step darker than their card
    cardWatermark: '#E8E1D5',
    mutedWatermark: '#D3DCC9',
    beige: '#E8E1D5',
    greySurface: '#F1F2F3',
    pinkSurface: '#F8E8E4',
    text: '#303F49',
    textAlt: '#42483E',
    onPrimary: '#FFFFFF',
    onPrimarySoft: 'rgba(255,255,255,0.22)',
    error: '#BA1A1A',
    // The soft danger button („Smazat"): a pale red fill and border, the text in error
    errorSurface: '#FCEBEA',
    // Dark enough to see the pill on white (about 3.3 : 1)
    errorBorder: '#C9706A',
    hairline: 'rgba(120,138,109,0.15)',
    // Light grey border of the note field, softer than a dark outline
    fieldBorder: '#D3D7DB',
    // Soft shadow under floating cards, e.g. the note menu
    shadow: 'rgba(48,63,73,0.2)',
    overlay: 'rgba(255,255,255,0.7)',
    // Slightly dims the screen behind a floating card, e.g. the profile switcher
    scrim: 'rgba(48,63,73,0.18)',
    // The floating tab bar: white like the screen, set apart by its border and shadow
    tabBar: '#FFFFFF',
    tabBarBorder: 'rgba(120,138,109,0.15)',
    glass: 'rgba(255,255,255,0.7)',
    glassBorder: 'rgba(48,63,73,0.12)',
    track: 'rgba(48,63,73,0.18)',
    // Celebration on the „Hotovo" screen only (components/celebration/).
    // Light circles as in the mockup; the big icon with a thick outline keeps its shape
    // readable, though white on yellow/apricot is under 3 : 1 (it is only decoration).
    celebrationSun: '#F2B84B',
    celebrationSunRays: '#FCEFD2',
    celebrationStar: '#E9B69A',
    celebrationStarRays: '#FBEDE4',
    celebrationBalloon: '#E58D63',
    celebrationBalloonRays: '#FBE6DA',
    celebrationRocket: '#1E7F96',
    celebrationRocketRays: '#DDF0F4',
    celebrationPaw: '#E9B69A',
    celebrationPawRays: '#FBEDE4',
    celebrationIcon: '#FFFFFF',
  },
  dark: {
    primary: '#5BC3DB',
    secondary: '#9BAD8F',
    secondarySoft: '#5F6E57',
    tertiary: '#D9A488',
    tertiaryStrong: '#D9A488',
    background: '#1C1F1D',
    card: '#262A27',
    mutedSurface: '#2F3530',
    cardWatermark: '#3A3630',
    mutedWatermark: '#3F4840',
    beige: '#3A3630',
    greySurface: '#2A2D2E',
    pinkSurface: '#3A2F2D',
    text: '#EDEAE3',
    textAlt: '#C9CCC2',
    onPrimary: '#0F2B33',
    onPrimarySoft: 'rgba(15,43,51,0.22)',
    error: '#FFB4AB',
    errorSurface: 'rgba(255,180,171,0.12)',
    errorBorder: 'rgba(255,180,171,0.5)',
    hairline: 'rgba(155,173,143,0.2)',
    fieldBorder: 'rgba(237,234,227,0.25)',
    shadow: 'rgba(0,0,0,0.5)',
    overlay: 'rgba(28,31,29,0.7)',
    scrim: 'rgba(0,0,0,0.45)',
    // A step lighter than the screen (the card color) with a clearer border: a black
    // shadow can't be seen on a dark screen, so these set the bar apart
    tabBar: '#262A27',
    tabBarBorder: 'rgba(255,255,255,0.15)',
    glass: 'rgba(28,31,29,0.85)',
    glassBorder: 'rgba(255,255,255,0.15)',
    track: 'rgba(237,234,227,0.18)',
    celebrationSun: '#F2B84B',
    celebrationSunRays: 'rgba(242,184,75,0.18)',
    celebrationStar: '#E9B69A',
    celebrationStarRays: 'rgba(217,164,136,0.18)',
    celebrationBalloon: '#E58D63',
    celebrationBalloonRays: 'rgba(229,141,99,0.18)',
    celebrationRocket: '#1E7F96',
    celebrationRocketRays: 'rgba(91,195,219,0.18)',
    celebrationPaw: '#E9B69A',
    celebrationPawRays: 'rgba(217,164,136,0.18)',
    celebrationIcon: '#FFFFFF',
  },
}

// Returns the light or dark palette, depending on the phone's setting.
// app.json has "userInterfaceStyle": "automatic"; the parent can also force light or
// dark in Nastavení → Vzhled (Appearance.setColorScheme in app/_layout.jsx).
export const useColors = () => {
  const scheme = useColorScheme()
  return scheme === 'dark' ? colors.dark : colors.light
}

// On Android a custom font ignores fontWeight, so each weight is its own family.
export const fonts = {
  regular: 'NunitoSans_400Regular',
  medium: 'NunitoSans_500Medium',
  semiBold: 'NunitoSans_600SemiBold',
  bold: 'NunitoSans_700Bold',
  extraBold: 'NunitoSans_800ExtraBold',
  // Quiet hints only (an empty notes card)
  italic: 'NunitoSans_400Regular_Italic',
}

export const typography = {
  displayLg: {
    fontFamily: fonts.extraBold,
    fontSize: 34,
    lineHeight: 42,
    letterSpacing: -0.68,
  },
  headlineLg: { fontFamily: fonts.bold, fontSize: 26, lineHeight: 34 },
  headlineMd: { fontFamily: fonts.bold, fontSize: 22, lineHeight: 28 },
  headlineSm: { fontFamily: fonts.semiBold, fontSize: 19, lineHeight: 26 },
  bodyLg: { fontFamily: fonts.regular, fontSize: 17, lineHeight: 26 },
  bodyMd: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22 },
  bodySm: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18 },
  labelLg: { fontFamily: fonts.bold, fontSize: 15, lineHeight: 20 },
  labelMd: { fontFamily: fonts.semiBold, fontSize: 13, lineHeight: 16 },
  labelSm: { fontFamily: fonts.semiBold, fontSize: 11, lineHeight: 14 },
  // The name under the active tab in the tab bar
  labelTab: { fontFamily: fonts.semiBold, fontSize: 12, lineHeight: 16 },
}

export const spacing = {
  '2xs': 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  screen: 20,
}

export const radius = {
  sm: 8,
  default: 16,
  card: 32,
  cardLg: 48,
  pill: 9999,
}

// Height of the floating tab bar
const TAB_BAR_HEIGHT = 64

// The tab bar lies over the screen, so the content scrolls under it. It has two parts:
// 1. a see-through strip over the whole width, from the bar's top edge down to the
//    bottom of the screen; it dims whatever scrolls under it (getTabBarStyle)
// 2. the white rounded bar with the icons, inside the strip (getTabBarShapeStyle)
// getTabBarStyle is used in app/(tabs)/_layout.jsx and by a tab that changes the tab bar
// for a while (Poznámky hides it while the parent writes), so that tab can give it back.
// bottomInset = height of the system bar.
export const getTabBarStyle = (palette, bottomInset) => ({
  position: 'absolute',
  height: getTabBarSpace(bottomInset),
  // The icons sit in the bar: 8 above the system bar, 20 + 8 from the screen sides
  paddingBottom: bottomInset + spacing.xs,
  paddingHorizontal: spacing.screen + spacing.xs,
  backgroundColor: palette.overlay,
  borderTopWidth: 0,
  elevation: 0,
})

// The white rounded bar with the icons (the tab bar's background, see above)
export const getTabBarShapeStyle = (palette) => ({
  position: 'absolute',
  top: 0,
  left: spacing.screen,
  right: spacing.screen,
  height: TAB_BAR_HEIGHT,
  // The same corners as the series card on Home
  borderRadius: radius.default + spacing.xs,
  backgroundColor: palette.tabBar,
  borderWidth: 1,
  borderColor: palette.tabBarBorder,
  // Soft shadow, as for other floating things (docs/DESIGN.md, „Depth")
  shadowColor: palette.shadow,
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 1,
  shadowRadius: 12,
  elevation: 4,
})

// How much of the screen bottom the tab bar covers (bar + gap + system bar).
// A tab screen adds it to its bottom padding, so its last row isn't hidden under the bar.
export const getTabBarSpace = (bottomInset) =>
  TAB_BAR_HEIGHT + spacing.xs + bottomInset
