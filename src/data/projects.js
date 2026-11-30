import generated from './github-projects.json'
import { EXTRA_PROJECTS, FEATURED_BLURBS, MEDIA_OVERRIDES, PINNED, TECH_OVERRIDES } from './project-config.js'

export {
  ACCENTS,
  EXCLUDE_REPOS,
  FEATURED_BLURBS,
  GITHUB_LOGIN,
  LANGUAGE_ACCENT,
  LANGUAGE_COLORS,
  MEDIA_OVERRIDES,
  PINNED,
  TECH_OVERRIDES,
} from './project-config.js'

function withConfig(project) {
  const media = MEDIA_OVERRIDES[project.name]
  const tech = TECH_OVERRIDES[project.name]
  const videoId = media?.type === 'youtube' ? media.src : ''
  if (!media && !tech) return project
  return {
    ...project,
    ...(media ? { media } : {}),
    ...(tech ? { tech } : {}),
    ...(videoId ? { live: `https://www.youtube.com/watch?v=${videoId}` } : {}),
  }
}

const extraIds = new Set(EXTRA_PROJECTS.map((project) => project.id))
export const PROJECTS = [
  ...EXTRA_PROJECTS,
  ...(generated.projects ?? []).filter((project) => !extraIds.has(project.id)),
].map(withConfig)
export const PROJECTS_FETCHED_AT = generated.fetchedAt ?? null

/** Homepage featured row: pin order from `PINNED`, at most three, skip missing. */
export function featuredProjects(projects = PROJECTS) {
  const byId = new Map(projects.map((project) => [project.id, project]))
  return PINNED.map((id) => {
    const project = byId.get(id)
    if (!project) return null
    return {
      ...project,
      impact: FEATURED_BLURBS[id] || project.blurb,
    }
  }).filter(Boolean).slice(0, 3)
}
