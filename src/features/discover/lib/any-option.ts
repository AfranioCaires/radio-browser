export const ANY_OPTION = 'any'

export function getChoice(value: string, defaultValue = ANY_OPTION) {
  return value === defaultValue ? undefined : value
}
