import { Switch as SwitchPrimitive } from '@base-ui/react/switch'

export function Switch(props: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      className='group relative h-[26px] w-11 shrink-0 cursor-pointer rounded-full bg-rail transition-colors duration-200 after:absolute after:-inset-x-1.5 after:-inset-y-[9px] data-checked:bg-switch'
      {...props}
    >
      <SwitchPrimitive.Thumb className='absolute top-[3px] left-[3px] h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_hsl(0_0%_0%/0.35)] transition-[translate,width] duration-200 ease-out group-active:w-6 data-checked:translate-x-[18px] group-active:data-checked:translate-x-3.5' />
    </SwitchPrimitive.Root>
  )
}
