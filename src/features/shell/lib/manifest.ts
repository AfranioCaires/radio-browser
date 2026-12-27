import type { Theme } from '@/features/settings/lib/settings'

// Chrome paints the Android navigation bar of the installed app with this colour, and the
// page cannot change it later. Without one the bar follows the phone.
const NAVIGATION_BAR_COLORS: Record<Theme, string | undefined> = {
  auto: undefined,
  light: '#ffffff',
  dark: '#1a1a1a',
}

const MANIFEST = {
  name: 'Radio Browser',
  short_name: 'Radio Browser',
  description: 'Rádios do mundo todo, ao vivo',
  id: '/',
  start_url: '/',
  display: 'standalone',
  background_color: '#0a0a0a',
  categories: ['music', 'entertainment'],
  icons: [
    {
      src: '/icons/icon-192.png',
      sizes: '192x192',
      type: 'image/png',
    },
    {
      src: '/icons/icon-512.png',
      sizes: '512x512',
      type: 'image/png',
    },
    {
      src: '/icons/maskable-512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'maskable',
    },
  ],
  launch_handler: {
    client_mode: 'focus-existing',
  },
  shortcuts: [
    {
      name: 'Favoritas',
      url: '/favorites',
      icons: [
        {
          src: '/icons/shortcut-favorites.png',
          sizes: '192x192',
          type: 'image/png',
        },
      ],
    },
    {
      name: 'Buscar rádio',
      url: '/#search',
      icons: [
        {
          src: '/icons/shortcut-search.png',
          sizes: '192x192',
          type: 'image/png',
        },
      ],
    },
  ],
  screenshots: [
    {
      src: '/screenshots/phone-discover.png',
      sizes: '780x1688',
      type: 'image/png',
      form_factor: 'narrow',
      label: 'Descobrir rádios',
    },
    {
      src: '/screenshots/phone-player.png',
      sizes: '780x1688',
      type: 'image/png',
      form_factor: 'narrow',
      label: 'Tocando agora',
    },
    {
      src: '/screenshots/desktop-discover.png',
      sizes: '1440x900',
      type: 'image/png',
      form_factor: 'wide',
      label: 'Descobrir rádios',
    },
  ],
}

export function getManifestUrl(theme: Theme) {
  return `/manifest.webmanifest?theme=${theme}`
}

export function createManifest(theme: Theme) {
  return { ...MANIFEST, theme_color: NAVIGATION_BAR_COLORS[theme] }
}
