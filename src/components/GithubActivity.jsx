import { Component, Suspense, lazy, useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from '../context/theme-context'
import { SITE } from '../data/site'
import { useGithubActivity } from '../hooks/useGithubActivity'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { webglAvailable } from '../lib/webgl'
import { ContributionHeatmap } from './ContributionHeatmap'
import { Section, SectionHeader } from './Section'
import { Tag } from './Tag'

const ContributionScene = lazy(() => import('./three/ContributionScene'))

export function GithubActivity() {
  const { isDark } = useTheme()
  const isWide = useMediaQuery('(min-width: 720px)')
  const reducedMotion = useReducedMotion()
  const { data, status } = useGithubActivity()
  const days = data.days ?? []
  const version = isWide && webglAvailable() ? '3d' : '2d'

  useEffect(() => {
    const width = typeof window === 'undefined' ? 0 : window.innerWidth
    console.info('[activity]', JSON.stringify({ width, isWide, version }))
  }, [isWide, version])

  return (
    <Section id="activity" className="pb-12 md:pb-16">
      <SectionHeader
        index="04"
        label="Activity"
        accent="text-jade"
        stacked
        title="This year’s commits"
        lead="Live GitHub calendar — cubes on a wide screen, a swipeable grid on a phone."
      />

      <div className="relative mt-2 w-full min-w-0" data-activity-version={version}>
        {version === '3d' ? (
          <div className="h-[500px] w-full overflow-hidden">
            <CalendarErrorBoundary fallback={<ContributionHeatmap days={days} isDark={isDark} />}>
              <Suspense fallback={<ContributionHeatmap days={days} isDark={isDark} />}>
                <ContributionScene
                  days={days}
                  isDark={isDark}
                  reducedMotion={Boolean(reducedMotion)}
                />
              </Suspense>
            </CalendarErrorBoundary>
          </div>
        ) : (
          <ContributionHeatmap days={days} isDark={isDark} />
        )}
      </div>
      <div className="rule mt-5 flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <p className="micro text-ink/55 dark:text-bone/55">
          {status === 'loading' && `Excavating @${SITE.handle}…`}
          {status === 'ready' && (
            <>
              {data.total.toLocaleString()} contributions in {data.year}
              {data.source === 'public' && ' · public feed'}
              {data.source === 'graphql' && ' · live from GitHub'}
            </>
          )}
          {status === 'fallback' && 'Stand-in grid — GitHub was unreachable.'}
          {status === 'rate-limited' && 'Rate limited — try again later.'}
        </p>
        {data.languages.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {data.languages.map((lang) => (
              <li key={lang.name}>
                <Tag label={lang.name} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

class CalendarErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('[activity] 3d calendar failed, using 2d', error)
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}
