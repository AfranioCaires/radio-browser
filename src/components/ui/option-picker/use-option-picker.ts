import { useState } from 'react'

export function useOptionPicker(onChange: (value: string) => void) {
  const [isOpen, setIsOpen] = useState(false)

  const choose = (value: string) => {
    setIsOpen(false)
    onChange(value)
  }

  return { isOpen, setIsOpen, choose }
}
