import { Toast } from '@base-ui/react/toast'

export const toastManager = Toast.createToastManager()

export function toast(title: string) {
  toastManager.add({ title })
}
