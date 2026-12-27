import { Button as ButtonPrimitive } from '@base-ui/react/button'

import { cn } from '@/lib/cn'

interface IconButtonProps extends ButtonPrimitive.Props {
  label: string
}

export function IconButton({ label, className, ...props }: IconButtonProps) {
  return (
    <ButtonPrimitive
      aria-label={label}
      title={label}
      className={cn(
        'grid size-11 shrink-0 pressable place-items-center rounded-full hover:bg-glass disabled:opacity-40 [&_svg]:size-5',
        className as string,
      )}
      {...props}
    />
  )
}
