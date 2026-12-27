import { Toast } from '@base-ui/react/toast'

import { toastManager } from '@/lib/toast'

import { ToastList } from './toast-list'

export function Toaster() {
  return (
    <Toast.Provider toastManager={toastManager} timeout={2500} limit={1}>
      <Toast.Portal>
        <Toast.Viewport className='pointer-events-none fixed inset-x-0 bottom-[calc(var(--dock)+20px)] z-50 grid place-items-center px-4'>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
