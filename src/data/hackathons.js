/**
 * Add a hackathon by appending one object. Empty link fields are omitted,
 * so a card with no links still renders as a finished card.
 *
 * links.repo, links.devpost, and links.demo are optional.
 * tech is an optional list of short tags.
 */
export const HACKATHONS = [
  {
    name: '[Placeholder] Fossil Hack',
    year: 2026,
    built:
      'Replace this. One or two lines on what you actually built. This card has links so you can see how repo, Devpost, and a demo sit on the card.',
    role: 'Replace with your role.',
    learned: 'Replace with the one thing you learned.',
    links: {
      repo: 'https://github.com/yinasaurus',
      devpost: 'https://devpost.com/',
      demo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    },
    tech: ['Python', 'Placeholder'],
  },
  {
    name: '[Placeholder] No-link Hack',
    year: 2026,
    built:
      'Replace this too. This second card has no links on purpose, so the layout still looks finished when you have nothing to point at.',
    role: 'Replace with your role.',
    learned: 'Replace with the one thing you learned.',
  },
]
