const TODO_PATTERN = /\[(?:TODO|CONFIRM)[^\]]*\]/gi

export function isFilled(value: string | null | undefined): value is string {
  if (!value) return false
  const cleaned = value.replace(TODO_PATTERN, '').trim()
  return cleaned.length > 0 && cleaned.toUpperCase() !== 'TODO'
}

export function cleanText(value: string | null | undefined): string {
  if (!value) return ''
  return value
    .replace(TODO_PATTERN, '')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

export function filledList(values: readonly string[] | undefined): string[] {
  if (!values) return []
  return values.map(cleanText).filter(isFilled)
}

export function optionalUrl(value: string | null | undefined): string | undefined {
  const cleaned = cleanText(value)
  return isFilled(cleaned) ? cleaned : undefined
}
