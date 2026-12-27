import { EditStationForm } from '@/features/favorites/components/edit-station-form'
import { SettingsPanel } from '@/features/settings/components/settings-panel'
import { SharePanel } from '@/features/sharing/components/share-panel'
import { PastSong } from '@/features/songs/components/past-song'
import { SongPanel } from '@/features/songs/components/song-panel'

import type { SheetContent } from '../stores/overlay-store'
import { ShortcutsPanel } from './shortcuts-panel'

interface SheetBodyProps {
  sheet: SheetContent
  onDone: () => void
}

export function SheetBody({ sheet, onDone }: SheetBodyProps) {
  switch (sheet.type) {
    case 'share':
      return <SharePanel station={sheet.station} />
    case 'edit':
      return <EditStationForm station={sheet.station} onDone={onDone} />
    case 'song':
      return <SongPanel station={sheet.station} />
    case 'found-song':
      return <PastSong song={sheet.song} />
    case 'settings':
      return <SettingsPanel />
    case 'shortcuts':
      return <ShortcutsPanel />
  }
}
