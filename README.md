# Omar Azzam — Full-Stack Developer Portfolio

A React and TypeScript portfolio for Omar Azzam, reflecting the full-stack developer CV in `public/omar-azzam-resume.pdf`.

## Portfolio content

- Full-stack introduction covering React, Next.js, Node.js, NestJS, APIs, and data flows
- Four selected projects: PharmaLink Backend, NestJS Boilerplate, Lung Cancer Classification, and Book Recommendation System
- Professional experience, technology stack, education, languages, and contact information
- Downloadable CV, responsive navigation, reduced-motion support, and keyboard focus states

The CV supplies the current career facts, dates, and core skills. The two projects absent from the CV remain in the portfolio as additional work. The PDF is kept as supplied; the URL printed inside it still uses the older `/omar-azzam/` path.

## Run locally

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run build
npm run lint
```

## GitHub Pages

The production URL is `https://omar-azzam-eng.github.io/Portfolio/`. Vite's `base` is `/Portfolio/`, matching the repository name. The workflow in `.github/workflows/deploy.yml` builds and deploys the `main` branch to GitHub Pages. The canonical URL, Open Graph image, sitemap, and robots file use the same path.

The project follows the included `AGENTS.md` ruleset.
