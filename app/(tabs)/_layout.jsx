import { View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Tabs } from 'expo-router'
import {
  House,
  CalendarDays,
  NotebookPen,
  LibraryBig,
} from 'lucide-react-native'
import {
  useColors,
  getTabBarStyle,
  getTabBarShapeStyle,
} from '../../constants/theme'
import TabBarButton from '../../components/ui/TabBarButton'

// The tab's button with its icon and name (the icon hops when the tab becomes active).
// The tab bar tells the button whether its tab is active through aria-selected.
const tabButton = (Icon, label) => (props) => (
  <TabBarButton
    {...props}
    icon={Icon}
    label={label}
    focused={props['aria-selected']}
  />
)

const TabsLayout = () => {
  const palette = useColors()
  // Height of the system navigation bar / home indicator at the bottom
  const insets = useSafeAreaInsets()

  return (
    <Tabs
      // getTabBarStyle adds the system bar's height itself (paddingBottom),
      // so the tab bar doesn't add it a second time
      safeAreaInsets={{ bottom: 0 }}
      screenOptions={{
        // The header comes from the Stack in app/_layout.jsx
        headerShown: false,
        tabBarHideOnKeyboard: true,
        sceneStyle: { backgroundColor: palette.background },
        // A see-through strip at the bottom with a white rounded bar in it
        tabBarStyle: getTabBarStyle(palette, insets.bottom),
        tabBarBackground: () => <View style={getTabBarShapeStyle(palette)} />,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Domů',
          tabBarAccessibilityLabel: 'Domů',
          tabBarButton: tabButton(House, 'Domů'),
        }}
      />

      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Kalendář',
          tabBarAccessibilityLabel: 'Kalendář',
          tabBarButton: tabButton(CalendarDays, 'Kalendář'),
        }}
      />

      <Tabs.Screen
        name="notes"
        options={{
          title: 'Poznámky',
          tabBarAccessibilityLabel: 'Poznámky',
          tabBarButton: tabButton(NotebookPen, 'Poznámky'),
        }}
      />

      <Tabs.Screen
        name="guide"
        options={{
          title: 'Průvodce',
          tabBarAccessibilityLabel: 'Průvodce',
          tabBarButton: tabButton(LibraryBig, 'Průvodce'),
        }}
      />
    </Tabs>
  )
}

export default TabsLayout
