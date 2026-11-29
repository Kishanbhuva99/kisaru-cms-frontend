import { useMemo } from 'react'
import DOMPurify from 'dompurify'

const looksLikeHtml = (text: string) => /<\/?[a-z][\s\S]*>/i.test(text)

export function PostContent({ content }: { content: string }) {
  // Tiptap saves HTML. Rendering HTML means `dangerouslySetInnerHTML`, so an author could
  // write <img onerror=...> or <script> and run code in every reader's browser (XSS).
  // DOMPurify removes anything dangerous first. Never render author HTML without it.
  const safeHtml = useMemo(() => (looksLikeHtml(content) ? DOMPurify.sanitize(content) : null), [content])

  if (safeHtml === null) {
    // plain text (your seed posts): paragraphs split on blank lines
    return (
      <div className="space-y-4 text-lg leading-relaxed">
        {content.split(/\n{2,}/).map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>
    )
  }

  return (
    <div
      className="prose prose-lg max-w-none dark:prose-invert prose-a:text-primary"
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  )
}