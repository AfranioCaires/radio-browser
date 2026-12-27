import { Toast } from '@base-ui/react/toast'

export const toastManager = Toast.createToastManager()

export function toast(title: string) {
  toastManager.add({ title })
}

export function toastAction(title: string, label: string, onClick: () => void) {
  toastManager.add({ title, timeout: 0, actionProps: { children: label, onClick } })
}
