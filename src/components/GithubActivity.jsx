import { Component, Suspense, lazy, useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from '../context/theme-context'
import { SITE } from '../data/site'
import { useGithubActivity } from '../hooks/useGithubActivity'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useWebGLAvailable } from '../lib/webgl'
import { ContributionHeatmap } from './ContributionHeatmap'
import { Tag } from './Tag'

const ContributionScene = lazy(() => import('./three/ContributionScene'))

export function GithubActivity() {
  const { isDark } = useTheme()
  const isWide = useMediaQuery('(min-width: 720px)')
  const reducedMotion = useReducedMotion()
  const { data, status } = useGithubActivity()
  const days = data.days ?? []
  const gl = useWebGLAvailable()
  const version = isWide && gl ? '3d' : '2d'

  useEffect(() => {
    const width = typeof window === 'undefined' ? 0 : window.innerWidth
    console.info('[activity]', JSON.stringify({ width, isWide, version }))
  }, [isWide, version])

  return (
    <div
      id="activity"
      className="relative left-1/2 mt-16 w-screen -translate-x-1/2 border-t-2 border-ink/15 bg-paper pt-10 md:mt-20 dark:border-bone/15 dark:bg-void"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <h3 className="text-2xl font-bold">This year’s commits</h3>

        <div className="relative mt-8 w-full min-w-0" data-activity-version={version}>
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
      </div>
    </div>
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
