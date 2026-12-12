# micoli.github.io

Home page of [micoli.github.io](https://micoli.github.io) only. This repository holds nothing but the static home site: the home page, an About page, the browser games and a list of open-source projects. Each game and project lives in its own repository.

Built with Astro and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Adding content

Games and projects are Markdown files in `src/content/projects/en/`. The file name is the address, and `kind` says where it appears:

- `kind: game` goes under `/games/`.
- `kind: project` (the default) goes under `/projects/`.

The fields are described in `src/config/collections.ts`.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server at http://localhost:4321 |
| `pnpm build` | Production build |
| `pnpm check` | Astro and TypeScript diagnostics |
| `pnpm test` | Unit tests |

If a page of games or projects comes out empty after a schema change, delete `.astro` and `node_modules/.astro` and restart.

## Credits

Based on the [Astro Rocket](https://github.com/hansmartensdev/Astro-Rocket) theme by [Hans Martens](https://hansmartens.dev), itself built on [Velocity](https://github.com/southwellmedia/velocity) by [Southwell Media](https://southwellmedia.com). MIT licence, see [LICENSE](LICENSE).
