import DOMPurify from 'dompurify'

/**
 * Sanitise rich-text editor output before it is stored / sent as an email body.
 * Allows only the formatting tags the editor can produce.
 */
export function sanitizeEmailHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      'p',
      'br',
      'strong',
      'b',
      'em',
      'i',
      'u',
      's',
      'strike',
      'h1',
      'h2',
      'h3',
      'ul',
      'ol',
      'li',
      'blockquote',
      'a',
      'img',
      'hr',
      'span',
    ],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'src', 'alt', 'title', 'style'],
    ALLOWED_URI_REGEXP: /^(https?:|mailto:|tel:|data:image\/)/i,
    ADD_ATTR: ['target'],
  })
}

/** True when the HTML has no visible text and no image. */
export function isEmptyHtml(html: string): boolean {
  if (!html) return true
  if (/<img\b/i.test(html)) return false
  const text = html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .trim()
  return text.length === 0
}
