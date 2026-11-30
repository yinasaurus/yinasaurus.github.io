import ReactMarkdown from 'react-markdown'
import { highlightCode } from '../lib/writeups'

function CodeBlock({ className, children }) {
  const text = String(children).replace(/\n$/, '')
  const language = /language-([\w-]+)/.exec(className || '')?.[1] || ''
  const html = highlightCode(text, language)
  if (!html) {
    return <code className={className}>{text}</code>
  }
  return (
    <code
      className={`hljs${language ? ` language-${language}` : ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

export function WriteupBody({ markdown }) {
  return (
    <div className="writeup min-w-0">
      <ReactMarkdown
        components={{
          a: ({ href, children }) => (
            <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              {children}
            </a>
          ),
          img: ({ src, alt }) => (
            <img src={src} alt={alt || ''} className="my-6 max-w-full border-2 border-ink dark:border-bone/70" />
          ),
          pre: ({ children }) => <pre className="max-w-full overflow-x-auto">{children}</pre>,
          code: CodeBlock,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  )
}
