import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { imageUrl } from '@/lib/cloud'
import { REF, type DocNode } from '@/lib/doc'

// O texto publicado pode ter sido escrito por outra pessoa: só passam estes nós, e link só se for da web.
const safe = (href: unknown) => (/^(https?:|mailto:)/i.test(String(href)) ? String(href) : undefined)

function Picture({ src, alt }: { src: string; alt: string }) {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    let here = true
    void imageUrl(src).then((u) => here && u && setUrl(u))
    return () => void (here = false)
  }, [src])
  return url && /^https?:/i.test(url) ? <img src={url} alt={alt} /> : null
}

function Words({ node }: { node: DocNode }) {
  return (node.marks ?? []).reduce<ReactNode>((inside, m) => {
    if (m.type === 'bold') return <strong>{inside}</strong>
    if (m.type === 'italic') return <em>{inside}</em>
    if (m.type === 'strike') return <s>{inside}</s>
    if (m.type === 'underline') return <u>{inside}</u>
    if (m.type === 'code') return <code>{inside}</code>
    if (m.type === 'highlight') return <mark>{inside}</mark>
    if (m.type === 'link') return <a href={safe(m.attrs?.href)} target="_blank" rel="noreferrer nofollow">{inside}</a>
    return inside
  }, node.text)
}

function Ref({ to, label }: { to: string; label: string }) {
  if (to.startsWith('n/')) return <Link to={`/${to}`} className="ref">{label}</Link>
  const [key, topic] = to.split('#')
  if (topic) return <Link to={`/${key}/resumo?assunto=${topic}`} className="ref">{label}</Link>
  return label
}

function Node({ node }: { node: DocNode }): ReactNode {
  const inside = node.content?.map((c, i) => <Node key={i} node={c} />)
  switch (node.type) {
    case 'text': return <Words node={node} />
    case 'hardBreak': return <br />
    case REF: return <Ref to={String(node.attrs?.to ?? '')} label={String(node.attrs?.label ?? '')} />
    case 'paragraph': return <p>{inside ?? <br />}</p>
    case 'heading': return node.attrs?.level === 3 ? <h3>{inside}</h3> : <h2>{inside}</h2>
    case 'bulletList': return <ul>{inside}</ul>
    case 'orderedList': return <ol start={Number(node.attrs?.start ?? 1)}>{inside}</ol>
    case 'listItem': return <li>{inside}</li>
    case 'taskList': return <ul data-type="taskList">{inside}</ul>
    case 'taskItem': return (
      <li data-checked={!!node.attrs?.checked}>
        <label><input type="checkbox" checked={!!node.attrs?.checked} disabled aria-label={node.attrs?.checked ? 'Feito' : 'A fazer'} /></label>
        <div>{inside}</div>
      </li>
    )
    case 'blockquote': return <blockquote>{inside}</blockquote>
    case 'codeBlock': return <pre><code>{inside}</code></pre>
    case 'horizontalRule': return <hr />
    case 'image': return <Picture src={String(node.attrs?.src ?? '')} alt={String(node.attrs?.alt ?? '')} />
    default: return inside
  }
}

/** Uma nota só para leitura. */
export const DocView = ({ doc }: { doc: DocNode }) => <div className="doc">{doc.content?.map((n, i) => <Node key={i} node={n} />)}</div>
