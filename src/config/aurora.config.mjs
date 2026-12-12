/**
 * Astro Rocket: the theme's own switches.
 *
 * Plain JavaScript (like src/i18n/locales.mjs), because astro.config.mjs
 * reads it through nav.config.ts while the site builds.
 *
 * Settings that turn whole parts of the site on or off. Your name, email and
 * links are in site.config.ts; the menu is in nav.config.ts.
 */
/** @type {{ language: 'en' | 'es' | 'fr' | 'nl', color: 'blue', projects: boolean, motion: boolean, backToTop: boolean, announcement: { show: boolean, mobile: boolean, closable?: boolean, id: string, items: { href: string, key: string, icon?: string }[] } }} */
export const aurora = {
  /**
   * The site's language: 'en', 'es', 'fr' or 'nl'. It sets the menus, the
   * pages, the forms, dates and <html lang>, from
   * src/i18n/translations/<language>.ts. Posts and projects are read from the
   * folder for the language: src/content/blog/<language>/ and
   * src/content/projects/<language>/. The demo's content is in English only.
   *
   * One language per site. For several at once, list them in
   * src/i18n/locales.mjs instead (Velocity's multilingual routing).
   */
  language: 'en',

  /**
   * The site's colour: 'blue', Astro Rocket 2.7's. It colours the whole
   * site: the logo, the buttons, links, the hero, the cards' edges and the
   * drawn covers of posts and projects. Its scale is in
   * src/styles/theme.css.
   */
  color: 'blue',

  /**
   * The portfolio: a /projects overview and a page per project, from the
   * files in src/content/projects/<locale>/. false builds no project pages
   * and takes Projects out of the menu.
   */
  projects: true,

  /**
   * The animations (fx/Motion.astro, Rocket 2.7's system): the hero's parts
   * slide up one after another, the header drops in, and sections, cards and
   * the text of posts move into place as they scroll into view, once. Only
   * what's below the first screen waits. Visitors who ask for reduced motion
   * see no movement. false turns them off.
   */
  motion: true,

  /**
   * A round button in the bottom-right corner, with a ring around it that
   * fills in the site's colour as the page scrolls; a click goes back to the
   * top (site/BackToTop.astro). It shows once the page has scrolled 400px.
   * false removes it.
   */
  backToTop: true,

  /**
   * The bar above the header for launches and news (fx/AnnounceBar): one or
   * two announcements in a glass capsule above the header. Each `items` entry links to
   * `href` (a path on this site or a full URL) and takes its words from the
   * translations under `key`: .tag (a small label such as "New"), .title and
   * .text. `icon` (a Lucide name) replaces the label. Visitors can close the
   * bar, and it stays closed for this `id`: give each new announcement a new
   * id. closable: false leaves out the close button, so the bar always shows
   * and nothing is kept in the browser. Check that no announcement links to a page that's turned off, such
   * as /docs/ with docs: false. show: false removes the bar. mobile: false hides it on a phone
   * (below 640px), where the top of the screen is short; tablets and
   * desktops keep it.
   */
  announcement: {
    show: false,
    mobile: true,
    closable: false,
    id: 'announcement',
    items: [],
  },
};
