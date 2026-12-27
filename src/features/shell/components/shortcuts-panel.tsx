import { Kbd } from '@/components/ui/kbd'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useNavigation } from '../hooks/use-navigation'

export function ShortcutsPanel() {
  const { t } = useTranslation()
  const { isFloating } = useNavigation()
  const shortcuts = [
    { label: t('shortcutToggle'), keys: [t('keySpace')] },
    { label: t('shortcutStep'), keys: ['←', '→'] },
    { label: t('shortcutFavorite'), keys: ['F'] },
    { label: t('shortcutShare'), keys: ['C'] },
    { label: t('whatSong'), keys: ['M'] },
    { label: t('shortcutSearch'), keys: ['/'] },
    ...(isFloating ? [] : [{ label: t('sidebar'), keys: ['['] }]),
    { label: t('settings'), keys: [','] },
    { label: t('shortcutHelp'), keys: ['?'] },
  ]

  return (
    <dl className='grid gap-0.5'>
      {shortcuts.map(({ label, keys }) => (
        <div key={label} className='flex h-9 items-center justify-between'>
          <dt>{label}</dt>
          <dd className='flex gap-1'>
            {keys.map((key) => (
              <Kbd key={key}>{key}</Kbd>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}
