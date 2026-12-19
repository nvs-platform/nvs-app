import { seriesExercises } from './seriesExercises'
import { workoutVideos } from './workoutVideos'

// Miuška's exercise videos are only on the author's disk: they show her face and the
// repository is public, so .gitignore keeps them out of git. require.context takes every
// .mp4 in the folder, sorted by name (01-…, 02-…), so a copy from GitHub, where the folder
// is empty, still starts.
const vestibularFolder = require.context(
  '../assets/videos/vestibular',
  false,
  /\.mp4$/,
)
const vestibularVideos = vestibularFolder
  .keys()
  .sort()
  .map((file) => vestibularFolder(file))

// The two fixed profiles of phase 1 (no screen for creating them yet).
// The first one is chosen when the app starts for the first time.
export const profiles = [
  {
    id: 'tester',
    nickname: 'Tester',
    avatar: require('../assets/img/avatar-owl.svg'),
    // Note labels, in program order
    exercises: seriesExercises,
    // Today's exercise videos, played in this order
    videos: workoutVideos,
  },
  {
    id: 'miuska',
    nickname: 'Miuška',
    avatar: require('../assets/img/avatar-cat.svg'),
    exercises: [
      'Poskoky',
      'Točení na židli',
      'Na zádech',
      'Na bříšku',
      'Netopýr',
      'Kotouly vpřed',
      'Válení sudů',
      'Překlápění',
    ],
    // Her own videos between the doll's greeting and goodbye. Without them (a copy
    // from GitHub) she plays Tester's videos instead.
    videos:
      vestibularVideos.length > 0
        ? [
            require('../assets/videos/nvs/greeting-01.mp4'),
            ...vestibularVideos,
            require('../assets/videos/nvs/goodbye-01.mp4'),
          ]
        : workoutVideos,
  },
]
