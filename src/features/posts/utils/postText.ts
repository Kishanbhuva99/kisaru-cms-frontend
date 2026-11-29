// Posts are plain text now but will be HTML once Tiptap arrives, so strip tags for previews
const stripHtml = (content: string) =>
  content.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()

export function getExcerpt(content: string, maxLength = 160): string {
  const text = stripHtml(content)
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text
}

export function getReadingTime(content: string): number {
  const words = stripHtml(content).split(' ').filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200)) // ~200 words per minute
}