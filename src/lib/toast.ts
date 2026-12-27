import { Toast } from '@base-ui/react/toast'

export const toastManager = Toast.createToastManager()

export function toast(title: string) {
  toastManager.add({ title })
}

export function toastAction(
  title: string,
  label: string,
  onClick: () => void,
  timeout = 0,
) {
  const id = toastManager.add({
    title,
    timeout,
    actionProps: {
      children: label,
      onClick: () => {
        toastManager.close(id)
        onClick()
      },
    },
  })
}
