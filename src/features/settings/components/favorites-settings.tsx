import { useFavoritesTransfer } from '@/features/favorites/hooks/use-favorites-transfer'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { SettingsAction } from './settings-action'
import { SettingsGroup } from './settings-group'

export function FavoritesSettings() {
  const { t } = useTranslation()
  const { fileInputRef, chooseFile, exportFavorites, importFavorites } =
    useFavoritesTransfer()

  return (
    <>
      <SettingsGroup title={t('yourStations')}>
        <SettingsAction label={t('exportFavorites')} onClick={exportFavorites} />
        <SettingsAction label={t('importFavorites')} onClick={chooseFile} />
      </SettingsGroup>
      <input
        ref={fileInputRef}
        hidden
        type='file'
        accept='application/json,.json'
        aria-label={t('importFavorites')}
        onChange={({ target }) => {
          void importFavorites(target.files?.[0])
          target.value = ''
        }}
      />
    </>
  )
}
