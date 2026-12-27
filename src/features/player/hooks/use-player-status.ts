import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { MessageKey } from '@/features/i18n/messages/pt-br'

import type { ConnectionStatus } from '../lib/stream-connection'
import { isActive, isConnecting, usePlayerStore } from '../stores/player-store'

const STATUS_MESSAGES: Record<ConnectionStatus, MessageKey> = {
  playing: 'live',
  paused: 'paused',
  connecting: 'connecting',
  slow: 'connectionSlow',
  reconnecting: 'reconnecting',
  failed: 'offAir',
}

export function usePlayerStatus() {
  const status = usePlayerStore((state) => state.status)
  const { t } = useTranslation()

  return {
    status,
    label: t(STATUS_MESSAGES[status]),
    isActive: isActive(status),
    isConnecting: isConnecting(status),
    hasFailed: status === 'failed',
    needsAlternative: status === 'failed' || status === 'slow',
    isSettled: status === 'playing' || status === 'paused',
  }
}
