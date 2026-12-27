import { Toast } from '@base-ui/react/toast'

export function ToastList() {
  const { toasts } = Toast.useToastManager()

  return toasts.map((toast) => (
    <Toast.Root
      key={toast.id}
      toast={toast}
      className='pointer-events-auto col-start-1 row-start-1 flex items-center gap-4 rounded-xl bg-primary px-4 py-2.5 font-medium text-primary-foreground transition-[translate,opacity] duration-400 data-ending-style:translate-y-full data-ending-style:opacity-0 data-limited:opacity-0 data-starting-style:translate-y-full data-starting-style:opacity-0'
    >
      <Toast.Title render={<p />} />
      <Toast.Action className='-my-2.5 -mr-4 pressable py-2.5 pr-4 font-semibold underline underline-offset-4' />
    </Toast.Root>
  ))
}
