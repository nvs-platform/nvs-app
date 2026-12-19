import { createContext, useContext } from 'react'

// The "notice board" with the chosen profile. app/_layout.jsx puts on it
// { profile, switchProfile }; every screen inside the app can read it.
export const ProfileContext = createContext(null)

// Reads the chosen profile, for example:
// const { profile, switchProfile } = useProfile()
export const useProfile = () => useContext(ProfileContext)
