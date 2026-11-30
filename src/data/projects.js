import generated from './github-projects.json'
import { BLURB_OVERRIDES, EXTRA_PROJECTS, EXCLUDE_REPOS, FEATURED_BLURBS, MEDIA_OVERRIDES, PINNED, TECH_OVERRIDES, TITLE_OVERRIDES } from './project-config.js'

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
  const title = TITLE_OVERRIDES[project.name]
  const blurb = BLURB_OVERRIDES[project.name]
  const videoId = media?.type === 'youtube' ? media.src : ''
  if (!media && !tech && !title && !blurb) return project
  return {
    ...project,
    ...(media ? { media } : {}),
    ...(tech ? { tech } : {}),
    ...(title ? { title } : {}),
    ...(blurb
      ? { blurb, details: project.details && project.details !== project.blurb ? project.details : blurb }
      : {}),
    ...(videoId ? { live: `https://www.youtube.com/watch?v=${videoId}` } : {}),
  }
}

const extraIds = new Set(EXTRA_PROJECTS.map((project) => project.id))
const excluded = new Set(EXCLUDE_REPOS)
export const PROJECTS = [
  ...EXTRA_PROJECTS,
  ...(generated.projects ?? []).filter(
    (project) => !extraIds.has(project.id) && !excluded.has(project.name),
  ),
].map(withConfig).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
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
