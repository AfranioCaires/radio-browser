import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'

import { useShareStation } from '../hooks/use-share-station'
import { CopyLinkButton } from './copy-link-button'
import { ShareCardPreview } from './share-card-preview'

export function SharePanel({ station }: { station: Station }) {
  const { t } = useTranslation()
  const share = useShareStation(station)

  return (
    <>
      <ShareCardPreview url={share.previewUrl} />
      <div className='my-3 flex items-center gap-2 rounded-xl bg-muted py-1 pr-1 pl-3.5'>
        <span className='min-w-0 flex-1 truncate text-muted-foreground'>
          {share.url.replace(/^https?:\/\//, '')}
        </span>
        <CopyLinkButton isCopied={share.isCopied} onCopy={share.copy} />
      </div>
      <div className='grid auto-cols-fr grid-flow-col gap-2'>
        <Button
          variant='secondary'
          nativeButton={false}
          render={<a href={share.whatsAppUrl} target='_blank' rel='noreferrer' />}
        >
          WhatsApp
        </Button>
        <Button
          variant='secondary'
          nativeButton={false}
          render={<a href={share.emailUrl} />}
        >
          {t('email')}
        </Button>
        {share.canShareNatively && (
          <Button variant='secondary' onClick={share.shareNatively}>
            {t('more')}
          </Button>
        )}
      </div>
    </>
  )
}
