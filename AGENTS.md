<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Profile Website — Agent Notes

## Project Overview

Personal portfolio website for **James Campbell** (Full-Stack Software Engineer, React & Node.js focus). Built with the Next.js App Router; all styling is done with inline JavaScript style objects — there are no CSS files, no Tailwind, and no component library.

## Tech Stack

- **Framework:** Next.js 16.4.6 (Turbopack), App Router
- **UI:** React 19.3.0, React DOM 19.3.0
- **Package manager:** pnpm (see `pnpm-lock.yaml`)
- **Styling:** Inline style objects defined as `const styles = {...}` at the bottom of each page file
- **Deployment:** None configured yet — no `vercel.json`, `next.config.*`, or CI files. The app has no env vars or external service dependencies, so it can be deployed to Vercel (or any Node host) with zero configuration by connecting the repo.

## Commands

```bash
pnpm install   # install dependencies
pnpm dev       # dev server at http://localhost:3000
pnpm build     # production build
pnpm start     # serve production build
```

No `.env` file or environment variables are required.

## Project Structure

```
app/
├── layout.jsx        # Root layout: <html>/<body>, site metadata, renders <Navigation />
├── navigation.jsx    # 'use client' nav bar; highlights active route via usePathname()
├── page.jsx          # Home (/): hero, about, technical skills grid
├── resume/page.jsx   # Resume (/resume): experience, education, projects, awards, PDF download link
├── projects/page.jsx # Projects (/projects): project cards with tech-stack tables + language tags
├── contact/page.jsx  # Contact (/contact): 'use client' contact info + placeholder form
└── like-button.jsx   # 'use client' LikeButton component — currently UNUSED
public/
└── James_Campbell_Resume_2026.pdf
```

## Pages & Content Summary

- **Home (`/`)** — Hero with photo placeholder, name/title/tagline, CTA buttons to Projects and Contact. "About Me" paragraph and "Technical Stack" grid (Languages, Frontend, Backend, Databases & Tools).
- **Resume (`/resume`)** — Work experience (SportsWzrd web app dev, CSUMB TA, Apple QA engineer), education (B.S. CS — CSUMB, A.S. — Cabrillo), project descriptions, Dean's List awards, and a download button for `public/James_Campbell_Resume_2026.pdf`.
- **Projects (`/projects`)** — Cards for two projects:
  - **Six Degrees App** — actor "degrees of separation" app (Next.js 16, React 19, Tailwind, GSAP, Neo4j/Cypher)
  - **Wishlist App** — wishlist web app (React 19 + Vite frontend, Spring Boot 3.2 backend, SQLite/PostgreSQL on Neon, Swagger UI, deployed via Vercel + Render)
  - Each card shows: title, description, a **Technical Stack table** (Part | Technologies rows: Frontend, Backend, Database, API docs, Build and deploy), **Languages** tags, and GitHub / Live Demo buttons. Cards are laid out in a single centered column (max-width 900px) so the tables fit.
- **Contact (`/contact`)** — Contact info (name, email, phone, GitHub/LinkedIn links) and a contact form. **The form is a placeholder** — submit only fires `alert('Message sent! (Placeholder functionality)')`. The "Schedule via Calendly" button is also not wired up.

## Known Gaps / TODO

- Contact form has no backend (no email/service integration)
- Calendly button does nothing yet
- `like-button.jsx` is unused
- Project cards use placeholder images; all `liveLink`s are `#`; `githubLink`s all point to `https://github.com/jscampbell43` (profile, not specific repos)
- Home page photo is a placeholder circle

## Progress Log

### 2026-12-02

- Reviewed full codebase; documented pages, content, and deployment status (see README.md for earlier history)
- **Projects page redesign:** replaced flat tech-tag list with per-project `techStack` data rendered as a Part/Technologies table (Frontend, Backend, Database, API docs, Build and deploy) displayed above the Languages tags; switched project grid from multi-column to single centered column for readability. Updated project entries to Six Degrees App and Wishlist App.
- **Next.js security update:** build warned of a known vulnerability in the installed version. Updated `next` 16.4.0 → 16.4.6 via `pnpm update next`; production build passes with no warnings. Note: pnpm resolved to 16.4.6 rather than latest 16.5.0; `pnpm add next@16.5.0` would jump minors if desired.
- Verified with `pnpm build` (all routes prerender statically) and `pnpm dev` on http://localhost:3000
- Added this AGENTS.md
