export function formatAmountInput(raw: string): string {
  const cleaned = raw.replace(/[^0-9.]/g, '')
  const firstDot = cleaned.indexOf('.')
  const intPart = firstDot === -1 ? cleaned : cleaned.slice(0, firstDot)
  const decPart =
    firstDot === -1 ? '' : cleaned.slice(firstDot + 1, firstDot + 3)
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return firstDot === -1 ? withCommas : `${withCommas}.${decPart}`
}

export function toEditableAmount(value: string | undefined): string {
  return (value ?? '').replace(/^[^\d]+/, '')
}
