/**
 * ⚠️ Edit this file to control what shows on /projects.
 *
 * Add a GitHub repo name to hide it. Forks and the profile README repo
 * (`yinasaurus`) are always filtered out.
 *
 * Media is usually inferred (YouTube URL in the README, or a PNG at
 * `public/projects/{repo-name}.png`). Override anything here:
 *
 *   MEDIA_OVERRIDES['repo-name'] = { type: 'image', src: '/projects/repo-name.png' }
 *   MEDIA_OVERRIDES['repo-name'] = { type: 'youtube', src: 'dQw4w9WgXcQ' }
 *   MEDIA_OVERRIDES['repo-name'] = { type: 'none', src: '' }
 */
export const GITHUB_LOGIN = 'yinasaurus'

/** Homepage featured row — order is display order. Missing repos are skipped. */
export const PINNED = ['hackathon-hebbian-rua', 'hack-for-humanity', 'splendor']

/** One-line impact copy for the homepage featured cards. */
export const FEATURED_BLURBS = {
  'hackathon-hebbian-rua':
    'A robot arm picks up utensils and bowls and places them in the rack. Show the task once, and it compiles a RUA program.',
  naisc: 'Drift detection so a Singtel churn model stays accurate when the data shifts.',
  'hack-for-humanity': 'Clinic-connected meal companion for anorexia-supportive care.',
  splendor: 'Java Splendor engine with console + web UIs and three AI difficulties.',
}

/**
 * Projects that are not under yinasaurus. Kept here so a GitHub refresh
 * cannot drop them. Listed ahead of the generated repos.
 */
export const EXTRA_PROJECTS = [
  {
    id: 'hackathon-hebbian-rua',
    name: 'hackathon-hebbian-rua',
    title: 'More fun with a robot',
    blurb:
      'A robot arm picks up utensils and bowls and places them in the rack. Show the task once, and it compiles a RUA program.',
    details:
      'SMU team project for the Hebbian × Gemini Robotics hackathon. Washing and racking dishes is constant and tiring, and those jobs are getting harder to staff. The arm picks up utensils and bowls and places them in the rack. Demonstrate each task once and the system compiles a RUA program, so it can be reused instead of reprogrammed.',
    tech: ['Python', 'Gemini', 'RUA'],
    languages: ['Python'],
    frameworks: [],
    language: 'Python',
    accent: 'volt',
    repo: 'https://github.com/voshch/hackathon-hebbian-rua',
    live: 'https://youtu.be/E-mK4S4aPcw',
    updatedAt: '2026-11-30T00:00:00Z',
    media: { type: 'youtube', src: 'E-mK4S4aPcw' },
  },
  {
    id: 'dejavista',
    name: 'dejavista',
    title: 'Dejavista',
    blurb:
      'A Chrome extension that tracks fashion browsing and recommends outfits. Team repo, Gemini 3 Hackathon Singapore.',
    details:
      'Team project. A Chrome extension that remembers clothes from fashion sites and asks Gemini for a matching outfit and a try-on image.',
    tech: ['React', 'Gemini', 'Supabase'],
    languages: ['JavaScript'],
    frameworks: ['React', 'Supabase'],
    language: 'JavaScript',
    accent: 'solar',
    repo: 'https://github.com/hongyime/dejavista',
    live: 'https://dejavista.vercel.app',
    updatedAt: '2026-11-23T21:38:42Z',
    media: { type: 'none', src: '' },
  },
  {
    id: 'stillpoint',
    name: 'stillpoint',
    title: 'Stillpoint',
    blurb:
      'A scroll-through 3D space that gets quieter across five scenes. Four hidden moments of calm unlock a breathing-synced ending.',
    details:
      'Solo project for the 3D Websites Hackathon. A scroll-through 3D space that gets quieter across five scenes. Four hidden moments of calm unlock a breathing-synced ending.',
    tech: ['React', 'Three.js', 'Vite'],
    languages: ['JavaScript'],
    frameworks: ['React', 'Three.js', 'Vite'],
    language: 'JavaScript',
    accent: 'jade',
    repo: 'https://github.com/yinasaurus/stillpoint',
    live: 'https://stillpoint3d.vercel.app',
    updatedAt: '2026-08-21T00:00:00Z',
    media: { type: 'none', src: '' },
  },
]

export const EXCLUDE_REPOS = [
  'vvc-telebot',
  'yinasaurus.github.io',
  'mobile',
  'e-waste',
  'wad-grp-proj',
  'dejavistaa',
  'spm-topic-sharing',
  'ci-demo-SPM',
  'naisc',
  'organicchemgame',
  'medibuddy',
]

export const MEDIA_OVERRIDES = {
  tiktokjam: { type: 'youtube', src: 'D3SosaY-t0o' },
  'hack-for-humanity': { type: 'youtube', src: 'YRm5mxsqZb0' },
  hack4health: { type: 'youtube', src: 'OCYeHmcx5ks' },
  'aura-astronaut-health-twin': { type: 'youtube', src: 'S4u8WEXfdJs' },
}

/** Replace the auto-detected badge list for a repo when Linguist/deps get it wrong. */
export const TECH_OVERRIDES = {
  naisc: ['LightGBM', 'NumPy', 'Pandas', 'Python'],
  'hack-for-humanity': ['Node.js', 'Express', 'Gemini', 'JavaScript', 'TypeScript'],
}

/** Optional display names when kebab-case looks awkward. */
export const TITLE_OVERRIDES = {
  'yinasaurus.github.io': 'This site',
  'wad-grp-proj': 'WAD Group Project',
  'e-waste': 'E-Waste',
  sgtelemahjong: 'SG Tele Mahjong',
  organicchemgame: 'Organic Chem Game',
  tiktokjam: 'Shopping Copilot',
  'hack-for-humanity': 'Buddi',
  'aura-astronaut-health-twin': 'AURA',
  hack4health: 'Hack4Health',
  naisc: 'NAISC',
  splendor: 'Splendor',
}

/** Used when GitHub has no description / README worth showing. */
export const BLURB_OVERRIDES = {
  'e-waste':
    'An e-waste awareness and recycling project — making it easier to figure out where old electronics should go.',
  'wad-grp-proj':
    'A full-stack web application built with my team for SMU’s Web Application Development module.',
  naisc:
    'NAISC Singtel 2026 — detect, quantify, and mitigate data drift so a churn model still holds when the distribution shifts.',
  splendor:
    'A CS102 Java Splendor engine with console and web UIs, plus easy, medium, and hard AI.',
  tiktokjam:
    'An offline agent that tracks what a shopper wants, asks a clarifying question, and ranks a 50,000-item Amazon catalog.',
}

export const ACCENTS = {
  volt: { bar: 'bg-volt', text: 'text-volt', hex: '#6c3bf4' },
  punch: { bar: 'bg-punch', text: 'text-punch', hex: '#ff4d8d' },
  jade: { bar: 'bg-jade', text: 'text-jade', hex: '#17c79a' },
  solar: { bar: 'bg-solar', text: 'text-solar', hex: '#ffb020' },
}

/** GitHub-linguist-ish colours for the generated cover art. */
export const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  PHP: '#4F5D95',
  Java: '#b07219',
  Kotlin: '#A97BFF',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  Vue: '#41b883',
  React: '#61dafb',
  'Next.js': '#000000',
  Express: '#444444',
  Flask: '#000000',
  Django: '#092E20',
  FastAPI: '#009688',
  'Node.js': '#339933',
  MySQL: '#4479A1',
  MongoDB: '#47A248',
  PostgreSQL: '#336791',
  Firebase: '#FFCA28',
  'Tailwind CSS': '#38bdf8',
  'Three.js': '#049ef4',
  Vite: '#646cff',
  Dart: '#00B4AB',
  Swift: '#F05138',
  Markdown: '#083fa1',
}

export const LANGUAGE_ACCENT = {
  JavaScript: 'solar',
  TypeScript: 'volt',
  Python: 'volt',
  HTML: 'punch',
  CSS: 'volt',
  PHP: 'volt',
  Java: 'punch',
  Kotlin: 'volt',
  Go: 'jade',
  Rust: 'punch',
  Vue: 'jade',
  React: 'jade',
  'Next.js': 'volt',
  Express: 'jade',
  Flask: 'solar',
  Django: 'jade',
  FastAPI: 'jade',
  'Node.js': 'jade',
  MySQL: 'punch',
  MongoDB: 'jade',
  Firebase: 'solar',
  'Tailwind CSS': 'jade',
  'Three.js': 'volt',
  Vite: 'volt',
  Dart: 'jade',
  Swift: 'punch',
  'C++': 'punch',
  'C#': 'volt',
}
