import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/cn'

const buttonVariants = cva(
  'inline-flex shrink-0 pressable items-center justify-center gap-2 font-medium whitespace-nowrap disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground',
        secondary: 'bg-glass text-foreground hover:bg-glass-hover',
        link: 'text-[13px] text-muted-foreground underline underline-offset-4',
      },
      size: {
        md: 'h-11 rounded-xl px-[18px]',
        sm: 'h-10 rounded-lg px-4',
        inline: 'h-10 px-2',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

type ButtonProps = ButtonPrimitive.Props & VariantProps<typeof buttonVariants>

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ variant, size }), className as string)}
      {...props}
    />
  )
}
