import { Field } from '@base-ui/react/field'

interface TextFieldProps {
  label: string
  name: string
  type?: 'text' | 'url'
  value: string
  error?: string
  onChange: (value: string) => void
}

export function TextField({
  label,
  name,
  type = 'text',
  value,
  error,
  onChange,
}: TextFieldProps) {
  return (
    <Field.Root name={name} invalid={Boolean(error)} className='grid gap-1.5'>
      <Field.Label className='text-[13px]/[18px] text-muted-foreground'>
        {label}
      </Field.Label>
      <Field.Control
        type={type}
        value={value}
        onValueChange={onChange}
        autoComplete='off'
        spellCheck={false}
        className='h-11 w-full rounded-xl bg-muted px-3 inset-ring-2 inset-ring-transparent transition-colors duration-150 outline-none focus:bg-muted-hover data-invalid:inset-ring-danger'
      />
      <Field.Error match={Boolean(error)} className='text-[13px]/[18px] text-danger'>
        {error}
      </Field.Error>
    </Field.Root>
  )
}
