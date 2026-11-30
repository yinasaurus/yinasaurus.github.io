import bash from 'highlight.js/lib/languages/bash'
import c from 'highlight.js/lib/languages/c'
import cpp from 'highlight.js/lib/languages/cpp'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import python from 'highlight.js/lib/languages/python'
import typescript from 'highlight.js/lib/languages/typescript'
import hljs from 'highlight.js/lib/core'

hljs.registerLanguage('bash', bash)
hljs.registerLanguage('sh', bash)
hljs.registerLanguage('shell', bash)
hljs.registerLanguage('c', c)
hljs.registerLanguage('cpp', cpp)
hljs.registerLanguage('java', java)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('js', javascript)
hljs.registerLanguage('python', python)
hljs.registerLanguage('py', python)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('ts', typescript)

const files = import.meta.glob('../writeups/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function slugFromPath(path) {
  const file = path.split('/').pop() || ''
  return file.replace(/\.md$/, '')
}

function parseFrontmatter(raw) {
  const text = String(raw).replace(/^\uFEFF/, '')
  if (!text.startsWith('---')) {
    return { meta: {}, body: text }
  }
  const end = text.indexOf('\n---', 3)
  if (end === -1) return { meta: {}, body: text }
  const block = text.slice(3, end).trim()
  const body = text.slice(end + 4).replace(/^\r?\n/, '')
  const meta = {}
  for (const line of block.split(/\r?\n/)) {
    const split = line.indexOf(':')
    if (split === -1) continue
    const key = line.slice(0, split).trim()
    let value = line.slice(split + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    meta[key] = value
  }
  return { meta, body }
}

export function highlightCode(source, language) {
  const lang = language && hljs.getLanguage(language) ? language : ''
  if (!lang) return ''
  return hljs.highlight(source, { language: lang }).value
}

export const WRITEUPS = Object.entries(files)
  .map(([path, raw]) => {
    const { meta, body } = parseFrontmatter(raw)
    return {
      slug: slugFromPath(path),
      title: meta.title || slugFromPath(path),
      date: meta.date || '',
      ctf: meta.ctf || '',
      body,
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))

export function getWriteup(slug) {
  return WRITEUPS.find((writeup) => writeup.slug === slug) ?? null
}
