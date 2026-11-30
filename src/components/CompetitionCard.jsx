import { Link } from 'react-router-dom'
import { ACCENTS } from '../data/project-config'
import { Tag } from './Tag'

const BAR = ['punch', 'volt', 'jade', 'solar']

function filledLinks(links) {
  if (!links) return []
  return [
    ['Repo', links.repo],
    ['Devpost', links.devpost],
    ['Demo', links.demo],
  ].filter(([, href]) => typeof href === 'string' && href.trim())
}

export function CompetitionCard({ index, eyebrow, title, year, month, children, links, writeupHref }) {
  const accent = ACCENTS[BAR[index % BAR.length]]
  const outbound = filledLinks(links)

  return (
    <article className="panel flex h-full min-w-0 flex-col shadow-hard">
      <div className={`h-2 w-full ${accent.bar}`} />
      <div className="flex h-full min-w-0 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className={`font-mono text-xs font-bold ${accent.text}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          {(month || year) && (
            <span className="font-mono text-[0.65rem] tracking-wider text-ink/50 dark:text-bone/50">
              {[month, year].filter(Boolean).join(' ')}
            </span>
          )}
        </div>
        {eyebrow && (
          <p className="mt-5 font-mono text-[0.7rem] tracking-wider break-words text-ink/55 dark:text-bone/55">
            {eyebrow}
          </p>
        )}
        <h3 className="mt-2 min-w-0 text-2xl leading-tight font-bold break-words">{title}</h3>
        <div className="mt-4 min-w-0 space-y-3 leading-relaxed break-words text-ink/70 dark:text-bone/70">
          {children}
        </div>
        {outbound.length > 0 || writeupHref ? (
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            {writeupHref && (
              <Link
                to={writeupHref}
                className="micro inline-flex min-h-11 items-center border-b-2 border-ink pb-0.5 hover:border-punch hover:text-punch focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:outline-none dark:border-bone"
              >
                Writeup
              </Link>
            )}
            {outbound.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="micro inline-flex min-h-11 items-center border-b-2 border-ink pb-0.5 hover:border-punch hover:text-punch focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:outline-none dark:border-bone"
              >
                {label} ↗
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  )
}

export function TechRow({ tags = [] }) {
  if (!tags.length) return null
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag label={tag} />
        </li>
      ))}
    </ul>
  )
}
