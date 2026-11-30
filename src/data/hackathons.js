/**
 * Add a hackathon by appending one object. Empty link fields are omitted,
 * so a card with no links still renders as a finished card.
 *
 * links.repo, links.devpost, and links.demo are optional.
 * tech is an optional list of short tags.
 *
 * Devpost does not list a personal role, so team cards say the team size
 * and Stillpoint says solo. The learned line is the one published on Devpost.
 */
export const HACKATHONS = [
  {
    name: 'More fun with a robot',
    month: 'Nov',
    year: 2026,
    built:
      'Hebbian \u00d7 Gemini Robotics and Physical AI Hackathon. A robot arm picks up utensils and bowls and places them in the rack. Show a task once, and the system compiles a RUA program so it can run again.',
    role: 'SMU team of four.',
    links: {
      repo: 'https://github.com/voshch/hackathon-hebbian-rua',
      demo: 'https://youtu.be/E-mK4S4aPcw',
    },
    tech: ['Python', 'Gemini', 'RUA'],
  },
  {
    name: 'AURA',
    month: 'Nov',
    year: 2026,
    built:
      'NASA Space Apps Challenge. An offline health twin for a simulated long-duration crew. Recent readings are compared with that person\u2019s first two weeks, not a population cutoff. Simulated data, decision support only.',
    role: 'Team Space Rockets.',
    links: {
      repo: 'https://github.com/yinasaurus/aura-astronaut-health-twin',
      demo: 'https://www.youtube.com/watch?v=S4u8WEXfdJs',
    },
    tech: ['React', 'TypeScript', 'Three.js'],
  },
  {
    name: 'Silverwatch',
    month: 'Sep–Oct',
    year: 2026,
    built:
      'Databricks AI Social Impact Challenge, Singapore. Ranks towns by how many seniors living alone each Active Ageing Centre has to serve, now and through 2030.',
    role: 'Team of two.',
    learned:
      'On a small dataset, a simpler model we backtested beat a tuned one that had overfit.',
    links: {
      devpost: 'https://devpost.com/software/silverwatch',
    },
    tech: ['Python', 'Pandas', 'SQL'],
  },
  {
    name: 'Buddi',
    month: 'Sep',
    year: 2026,
    built:
      'Hack2Heal 2.0. A clinic-connected meal companion for anorexia care: a patient app with a 3D buddy, and a clinician dashboard. Patients never see calories or scores.',
    role: 'Team of four.',
    learned: 'The AI can observe a meal photo. The clinician still makes the care decision.',
    links: {
      repo: 'https://github.com/yinasaurus/hack-for-humanity',
      devpost: 'https://devpost.com/software/buddi-tyw2co',
      demo: 'https://www.youtube.com/watch?v=YRm5mxsqZb0',
    },
    tech: ['React', 'Expo', 'Gemini'],
  },
  {
    name: 'Buddi',
    month: 'Aug–Sep',
    year: 2026,
    built:
      'Hack for Humanity, Summer 2026. Same meal companion: check-ins for the patient, summaries for the clinic, companionship over competition.',
    role: 'Team of four.',
    learned: 'A score or a streak can put pressure on someone the product is supposed to support.',
    links: {
      repo: 'https://github.com/yinasaurus/hack-for-humanity',
      devpost: 'https://devpost.com/software/buddi-5m2k4a',
      demo: 'https://www.youtube.com/watch?v=YRm5mxsqZb0',
    },
    tech: ['React', 'Express', 'Gemini'],
  },
  {
    name: 'Shopping Copilot',
    month: 'Aug–Sep',
    year: 2026,
    built:
      'TikTok TechJam 2026. An offline agent that tracks what a shopper wants, asks a clarifying question, and ranks a 50,000-item Amazon catalog. 0.96 HitRate@10 on the local eval.',
    role: 'Team project.',
    learned: 'A deterministic ranker beat an LLM here: no tokens, and the right item still landed in the top 10.',
    links: {
      repo: 'https://github.com/yinasaurus/tiktokjam',
      devpost: 'https://devpost.com/software/kpopy-demon-hunter-shopping-copilot',
      demo: 'https://www.youtube.com/watch?v=D3SosaY-t0o',
    },
    tech: ['Python', 'JavaScript'],
  },
  {
    name: 'Stillpoint',
    month: 'Aug',
    year: 2026,
    built:
      '3D Websites Hackathon. A scroll-through 3D space that gets quieter across five scenes. Four hidden moments of calm unlock a breathing-synced ending.',
    role: 'Solo.',
    learned: 'The last scene got calmer when we took effects out, instead of adding more.',
    links: {
      repo: 'https://github.com/yinasaurus/stillpoint',
      devpost: 'https://devpost.com/software/stillpoint-i3zr1y',
      demo: 'https://stillpoint3d.vercel.app',
    },
    tech: ['React', 'Three.js', 'Vite'],
  },
  {
    name: 'Dejavistaa',
    month: 'Jan',
    year: 2026,
    built:
      'Gemini 3 Hackathon Singapore. A Chrome extension that remembers clothes from fashion sites and asks Gemini for a matching outfit and a try-on image.',
    links: {
      repo: 'https://github.com/yinasaurus/dejavistaa',
      demo: 'https://dejavistaa.vercel.app',
    },
    tech: ['React', 'Gemini', 'Supabase'],
  },
]
