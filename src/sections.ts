export interface SectionRoute {
  /** The DOM id of the section element, used for in-page scrolling on "/". */
  id: string;
  label: string;
  /** Dedicated page URL, e.g. "/contact". */
  path: string;
  title: string;
  description: string;
}

export const SITE_URL = 'https://www.ochanda-charles.me';

const NAME = 'Ochanda Charles Otieno';

/**
 * Every section is reachable two ways: as part of the single-page scroll on "/",
 * and on its own URL so a single section can be shared on its own. Section pages
 * point their canonical tag at "/" so the duplicate content resolves to one page.
 */
export const sectionRoutes: SectionRoute[] = [
  {
    id: 'journey',
    label: 'Journey',
    path: '/journey',
    title: `Journey — ${NAME}`,
    description:
      'The path from social media and design into community management, developer relations, and code.',
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
    title: `Projects — ${NAME}`,
    description:
      'Selected work: Memes & Markets, NeuroContent, Ultrashine V2, Kifaru, and more.',
  },
  {
    id: 'community',
    label: 'Community',
    path: '/community',
    title: `Community — ${NAME}`,
    description:
      'Community building across Web3 — Discord and Telegram moderation, events, and developer education.',
  },
  {
    id: 'content',
    label: 'Content',
    path: '/content',
    title: `Content — ${NAME}`,
    description: 'Talks, podcasts, threads, and written work on Web3 and building in public.',
  },
  {
    id: 'skills',
    label: 'Skills',
    path: '/skills',
    title: `Skills — ${NAME}`,
    description:
      'Full stack development, blockchain, community management, and technical writing.',
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    title: `Contact — ${NAME}`,
    description: `Get in touch with ${NAME} — full stack developer and community builder.`,
  },
];

/** Nav items, including Home which is the scroll target on "/" and the site root elsewhere. */
export const navItems: { id: string; label: string; path: string }[] = [
  { id: 'home', label: 'Home', path: '/' },
  ...sectionRoutes.map(({ id, label, path }) => ({ id, label, path })),
];
