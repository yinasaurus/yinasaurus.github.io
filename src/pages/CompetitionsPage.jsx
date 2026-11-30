import { useSearchParams } from 'react-router-dom'
import { CompetitionCard, TechRow } from '../components/CompetitionCard'
import { Section, SectionHeader } from '../components/Section'
import { CTFS } from '../data/ctfs'
import { HACKATHONS } from '../data/hackathons'

const TABS = [
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'ctfs', label: 'CTFs' },
]

function tabFromQuery(value) {
  return TABS.some((tab) => tab.id === value) ? value : 'hackathons'
}

export function CompetitionsPage() {
  const [params, setParams] = useSearchParams()
  const active = tabFromQuery(params.get('tab'))

  const select = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'hackathons') next.delete('tab')
    else next.set('tab', id)
    setParams(next, { replace: true })
  }

  return (
    <div className="min-w-0 pt-16 md:pt-20">
      <Section id="competitions" className="pb-20 md:pb-28">
        <SectionHeader
          index="01"
          label="Competitions"
          accent="text-punch"
          title="Hackathons and CTFs."
          lead="What I built under a clock, and the flags I actually wrote down."
        />

        <div role="tablist" aria-label="Competition types" className="grid grid-cols-2 gap-3">
          {TABS.map((tab) => {
            const selected = active === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => select(tab.id)}
                className={`micro min-h-11 min-w-0 border-2 px-3 focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:outline-none ${
                  selected
                    ? 'border-ink bg-ink text-paper shadow-hard-sm dark:border-jade dark:bg-jade dark:text-void'
                    : 'border-ink bg-transparent text-ink hover:bg-ink hover:text-paper dark:border-bone dark:text-bone dark:hover:bg-bone dark:hover:text-void'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          className="mt-10"
        >
          {active === 'hackathons' ? (
            <ul className="grid min-w-0 items-stretch gap-7 md:grid-cols-2">
              {HACKATHONS.map((entry, index) => (
                <li key={`${entry.name}-${entry.month}-${entry.year}`} className="min-w-0">
                  <CompetitionCard
                    index={index}
                    title={entry.name}
                    year={entry.year}
                    month={entry.month}
                    links={entry.links}
                  >
                    <p>{entry.built}</p>
                    {entry.role && <p className="text-ink dark:text-bone">{entry.role}</p>}
                    {entry.learned && <p>{entry.learned}</p>}
                    <TechRow tags={entry.tech} />
                  </CompetitionCard>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid min-w-0 items-stretch gap-7 md:grid-cols-2">
              {CTFS.map((entry, index) => (
                <li key={`${entry.name}-${entry.year}`} className="min-w-0">
                  <CompetitionCard
                    index={index}
                    title={entry.name}
                    year={entry.year}
                    writeupHref={entry.writeup ? `/competitions/ctf/${entry.writeup}` : ''}
                  >
                    <p>{entry.summary}</p>
                    <TechRow tags={entry.categories} />
                  </CompetitionCard>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Section>
    </div>
  )
}
