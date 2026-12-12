/**
 * Site copy — English (default locale).
 *
 * This file is yours: upgrades never overwrite it. Put page copy here and use
 * it with `const t = useTranslations(locale); t('portfolio.hero.lead')`.
 * Any key from src/i18n/ui.ts can also be overridden here.
 *
 * Other locales live next to this file (es.ts, fr.ts, …). Missing keys fall
 * back to English.
 */
const en = {
  site: {
    tagline: 'open-source projects.',
  },

  meta: {
    portfolio: {
      title: 'Projects',
      description: 'Open source projects.',
    },
  },

  announcement: {
    label: 'Announcement',
  },

  nav: {
    /** The About page in the menu: one person's site. */
    about: 'About',
    navigate: 'Navigate',
    games: 'Games',
    projects: 'Projects',
    github: 'micoli on GitHub',
  },

  footer: {
    backToTop: 'Back to top',
    /** The credit beside the copyright: "Built with Astro Rocket by Hans Martens".
     *  It links to the theme and to its maker; MIT lets you remove it. */
    creditWith: 'Built with',
    creditBy: 'by',
    work: 'Work',
  },










  // With aurora.config.mjs → pricing off, the closing band uses these.
  closingContact: {
    eyebrow: 'Open source',
    title: 'Everything is on GitHub',
    lead: 'Every game here is open source. Read the code, open an issue or follow what comes next.',
    primary: 'micoli on GitHub',
    secondary: 'See the games',
  },

  /** The footer's line under the name (site/SiteFooter.astro). */
  portfolio: {
    hero: {
      lead: 'Browser games and open-source projects.',
    },
  },



  /** The projects overview and a project's page (views/ProjectsIndexView.astro,
   *  views/ProjectView.astro): Rocket 2.7's text. */
  gamesPage: {
    readMore: 'View the game',
    /** The gallery in a project's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'gallery',
      slide: 'slide',
      position: '{n} of {total}',
      previous: 'Previous picture',
      next: 'Next picture',
      choose: 'Choose a picture',
      goTo: 'Go to picture {n}',
      label: '{title}: pictures',
    },
    title: 'Games',
    description: 'Browser games, each hosted on its own GitHub Pages site.',
    heroBadge: 'Browser games',
    heroDescription: 'Games I built, playable in the browser.',
    tags: 'Games by topic',
    pageTitle: 'Games — Page {page}',
    pageDescription: 'Page {page} of {total} of the browser games.',
    pageBadge: 'Page {page} of {total}',
    pagination: 'More pages of games',
    tagTitle: '#{tag} — Games',
    tagDescription: 'Games tagged "{tag}".',
    tagBadge: 'Tag',
    tagCountOne: '{count} game tagged "{tag}".',
    tagCountOther: '{count} games tagged "{tag}".',
    tagBackToAll: 'Back to all games',
    empty: 'No games found.',
    back: 'Back to Games',
    more: 'More games',
    allProjects: 'All games',
    facts: 'About the game',
    client: 'Client',
    category: 'Category',
    year: 'Year',
    services: 'Services',
    visit: 'Visit the site',
    code: 'View the code',
    cta: {
      badge: 'Open source',
      heading: 'Everything is on GitHub',
      lead: 'Every game here is open source. Read the code, open an issue or follow what comes next.',
      primary: 'micoli on GitHub',
      secondary: 'More about me',
    },
    closing: {
      heading: 'More games',
      lead: 'The source code of every game is on GitHub.',
    },
    categories: {
      all: 'All',
      website: 'Website',
      product: 'Product',
      'open-source': 'Browser game',
    },
  },

  projectsPage: {
    readMore: 'View the project',
    /** The gallery in a project's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'gallery',
      slide: 'slide',
      position: '{n} of {total}',
      previous: 'Previous picture',
      next: 'Next picture',
      choose: 'Choose a picture',
      goTo: 'Go to picture {n}',
      label: '{title}: pictures',
    },
    title: 'Projects',
    description: 'Open-source tools, libraries and experiments, each with its code on GitHub.',
    heroBadge: 'Open source',
    heroDescription: 'Tools, libraries and experiments I built over the years.',
    tags: 'Projects by topic',
    pageTitle: 'Projects — Page {page}',
    pageDescription: 'Page {page} of {total} of the open-source projects.',
    pageBadge: 'Page {page} of {total}',
    pagination: 'More pages of projects',
    tagTitle: '#{tag} — Projects',
    tagDescription: 'Projects tagged "{tag}".',
    tagBadge: 'Tag',
    tagCountOne: '{count} project tagged "{tag}".',
    tagCountOther: '{count} projects tagged "{tag}".',
    tagBackToAll: 'Back to all projects',
    empty: 'No projects found.',
    back: 'Back to Projects',
    more: 'More projects',
    allProjects: 'All projects',
    facts: 'About the project',
    client: 'Client',
    category: 'Category',
    year: 'Year',
    services: 'Services',
    visit: 'Visit the site',
    code: 'View the code',
    cta: {
      badge: 'Open source',
      heading: 'Everything is on GitHub',
      lead: 'Every project here is open source. Read the code, open an issue or follow what comes next.',
      primary: 'micoli on GitHub',
      secondary: 'More about me',
    },
    closing: {
      heading: 'More projects',
      lead: 'The source code of every project is on GitHub.',
    },
    categories: {
      all: 'All',
      website: 'Website',
      product: 'Product',
      'open-source': 'Open source',
    },
  },

  /** The table of contents beside a project (fx/PostToc.astro). */
  blogPage: {
    toc: 'On this page',
  },


  contact: {
    other: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
};

export type SiteStrings = typeof en;
export default en;
