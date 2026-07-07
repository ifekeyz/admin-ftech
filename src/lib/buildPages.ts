type PageItem = number | 'ellipsis'

export const buildPages = (
  page: number,
  totalPages: number,
  siblingCount: number
): PageItem[] => {
  const maxButtons = siblingCount * 2 + 5
  if (totalPages <= maxButtons) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const left = Math.max(page - siblingCount, 1)
  const right = Math.min(page + siblingCount, totalPages)

  const showLeftEllipsis = left > 2
  const showRightEllipsis = right < totalPages - 1

  const items: PageItem[] = [1]
  if (showLeftEllipsis) items.push('ellipsis')

  for (let p = Math.max(left, 2); p <= Math.min(right, totalPages - 1); p++) {
    items.push(p)
  }

  if (showRightEllipsis) items.push('ellipsis')

  items.push(totalPages)
  return items
}
