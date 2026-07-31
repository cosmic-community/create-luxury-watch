/**
 * Minimal, dependency-free markdown renderer.
 *
 * Cosmic `rich-text` metafields store markdown prose. This converts the
 * common subset used in editorial copy into HTML that can be dropped into
 * a Tailwind Typography (`prose`) container.
 *
 * Security: all input is HTML-escaped BEFORE any markdown parsing, and
 * link hrefs are protocol-checked, so author content cannot inject markup.
 */

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Only allow hrefs we consider safe. Anything else (javascript:, data:, etc.)
 * is neutralised rather than rendered.
 */
function safeHref(href: string): string | null {
  const trimmed = href.trim()
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed
  return null
}

/**
 * Inline-level formatting, applied to already-escaped text.
 */
function renderInline(text: string): string {
  let out = text

  // Inline code first, so its contents are not treated as emphasis.
  out = out.replace(
    /`([^`]+)`/g,
    '<code class="rounded bg-neutral-100 px-1.5 py-0.5 text-[0.85em]">$1</code>'
  )

  // Links: [label](href)
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label: string, href: string) => {
    const url = safeHref(href)
    if (!url) return label
    const external = /^https?:\/\//i.test(url)
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : ''
    return `<a href="${url}"${attrs} class="underline decoration-1 underline-offset-2 transition-colors hover:text-gold">${label}</a>`
  })

  // Bold before italic so ** is not consumed by the single-* rule.
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/__([^_]+)__/g, '<strong>$1</strong>')

  // Italic
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')

  return out
}

/**
 * Convert a markdown string into an HTML string.
 */
export function markdownToHtml(markdown?: string): string {
  if (!markdown) return ''

  const lines = escapeHtml(markdown).replace(/\r\n/g, '\n').split('\n')
  const html: string[] = []

  let paragraph: string[] = []
  let listItems: string[] = []
  let listType: 'ul' | 'ol' | null = null
  let quoteLines: string[] = []

  const flushParagraph = () => {
    if (paragraph.length === 0) return
    html.push(`<p>${renderInline(paragraph.join(' ').trim())}</p>`)
    paragraph = []
  }

  const flushList = () => {
    if (listItems.length === 0 || !listType) return
    const items = listItems.map((item) => `<li>${renderInline(item)}</li>`).join('')
    html.push(`<${listType}>${items}</${listType}>`)
    listItems = []
    listType = null
  }

  const flushQuote = () => {
    if (quoteLines.length === 0) return
    html.push(`<blockquote>${renderInline(quoteLines.join(' ').trim())}</blockquote>`)
    quoteLines = []
  }

  const flushAll = () => {
    flushParagraph()
    flushList()
    flushQuote()
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd()

    // Blank line closes any open block.
    if (line.trim() === '') {
      flushAll()
      continue
    }

    // Horizontal rule
    if (/^\s*([-*_])\s*\1\s*\1[\s*_-]*$/.test(line)) {
      flushAll()
      html.push('<hr />')
      continue
    }

    // ATX heading (# through ######)
    const heading = line.match(/^(#{1,6})\s+(.*)$/)
    if (heading) {
      flushAll()
      // Capture groups are typed `string | undefined` under
      // noUncheckedIndexedAccess, so fall back explicitly.
      const hashes = heading[1] ?? '#'
      const level = Math.min(Math.max(hashes.length, 1), 6)
      const text = renderInline((heading[2] ?? '').trim())
      html.push(`<h${level}>${text}</h${level}>`)
      continue
    }

    // Blockquote
    const quote = line.match(/^\s*&gt;\s?(.*)$/)
    if (quote) {
      flushParagraph()
      flushList()
      quoteLines.push(quote[1] ?? '')
      continue
    }

    // Ordered list item
    const ordered = line.match(/^\s*\d+[.)]\s+(.*)$/)
    if (ordered) {
      flushParagraph()
      flushQuote()
      if (listType !== 'ol') {
        flushList()
        listType = 'ol'
      }
      listItems.push((ordered[1] ?? '').trim())
      continue
    }

    // Unordered list item
    const unordered = line.match(/^\s*[-*+]\s+(.*)$/)
    if (unordered) {
      flushParagraph()
      flushQuote()
      if (listType !== 'ul') {
        flushList()
        listType = 'ul'
      }
      listItems.push((unordered[1] ?? '').trim())
      continue
    }

    // Otherwise: part of a paragraph.
    flushList()
    flushQuote()
    paragraph.push(line.trim())
  }

  flushAll()

  return html.join('\n')
}

/**
 * Strip markdown syntax down to readable plain text. Useful for SEO meta
 * descriptions and social previews, where raw ** and ## would leak through.
 */
export function markdownToPlainText(markdown?: string, maxLength = 160): string {
  if (!markdown) return ''

  let text = markdown
    .replace(/\r\n/g, '\n')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*&gt;\s?/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+[.)]\s+/gm, '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s*([-*_])\s*\1\s*\1[\s*_-]*$/gm, '')
    .replace(/\s+/g, ' ')
    .trim()

  if (text.length > maxLength) {
    text = `${text.slice(0, maxLength - 1).trimEnd()}…`
  }

  return text
}
