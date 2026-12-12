# Agent Guide

Instructions for AI coding agents working in this project. Read and follow @.agents/velocity.md first: Velocity's rules (stack, commands, i18n, CSP, accessibility) apply here too.

## What the site is

The static home of micoli, published at `micoli.github.io` on GitHub Pages. See `GLOSSARY.md` for the vocabulary. It lists the author's browser games and open-source projects and links out to them; it does not contain them.

## Content

- Games and projects share one collection, `projects` (`src/config/collections.ts`), one Markdown file each in `src/content/projects/en/`. The `kind` field (`game` or `project`) decides the section: `/games/` or `/projects/`.
- `src/lib/projects.ts` is the only place that maps an entry to its URL. Pass the kind to `getProjects`, `getProjectsPaths`, `getTagUrl` and `getProjectsPageUrl`.
- The copy of each section is under `gamesPage` and `projectsPage` in `src/i18n/translations/en.ts`. The site has one language, `language` in `src/config/aurora.config.mjs`.
- A project page with no `url` only shows the code button. A game's `url` is its own GitHub Pages site.
- After changing the collection schema, delete `.astro` and `node_modules/.astro` and restart the dev server: stale cached entries come back without the new field, and pages render empty with no error.

## Pages and layout

- `src/views/PortfolioHomeView.astro` is the homepage, `AboutView.astro` the About page, `ProjectsIndexView.astro` and `ProjectView.astro` the overviews and detail pages of both sections.
- Every page opens with `RocketHero`; below it, use `Section`, `SectionHead` and `RocketProjectCard`. Keep to one width (`max-w-6xl`).
- The site's colour is `color` in `aurora.config.mjs`; its scale is in `src/styles/theme.css`.
- Effects are in `src/components/fx/`; `Motion` hides what is below the hero until it scrolls into view, so check pages with JavaScript running.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` with `SITE_URL=https://micoli.github.io`. Pages stay static: no server routes or Actions.
