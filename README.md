# agolho.github.io

Portfolio of **Yusuf Bektas**, game recall and audit developer (Unity / C#) in regulated gaming. One page: the playable Recall Lab demo, recall and audit case study, CaseForge test tooling, writing, experience and contact. `/showreel` is a small archive page with a video of early mobile work.

Live at **https://agolho.github.io**

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, static export) + React 19
- Tailwind CSS 4

## Develop

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build   # static export to ./out
npm run lint
```

## Where things live

| What | File |
| --- | --- |
| Page order | `src/app/page.tsx` |
| Hero and the Recall Lab window | `src/components/site/Hero.tsx`, `RecallWindow.tsx` |
| Case studies (recall, Recall Lab, CaseForge, writing) | `src/components/site/Work.tsx`, `RecallLab.tsx` |
| Timeline, skills, education, talks | `src/components/site/Experience.tsx`, `Talks.tsx` |
| Emblem, staves and notes | `src/components/site/notation.tsx`, `emblemPath.ts` |
| Seeded notes on the decorative staves | `src/components/site/tune.ts` |
| Colours and type | `src/app/globals.css` |
| Side projects | `src/components/site/SideProjects.tsx` |
| Early-work archive page | `src/app/showreel/page.tsx` |
| Recall Lab web build | `public/recall-lab/` |
| Visit and click tracking (GoatCounter) | `src/components/Analytics.tsx` |
| Resume download | `public/resume.pdf` |
| Page title and link-preview metadata | `src/app/layout.tsx` |

## Design language

The site is set like a printed Renaissance score. The emblem stands where a clef would, and its hairlines run on into the staff.

- **Vellum** `#efeadf` ground, **ink** `#17130e` text, **vermilion** `#c02c17` for staves and rubrics (small italic headings), **lapis** `#1f3b94` for links, initials and full-width fields.
- One family, EB Garamond, in roman and italic. No monospace, capitals or pills.
- Notes are mensural (diamonds and breves). A staff always carries something: a tune, the steps of a process, or a section opening.
- Dark media sits in `.stepped-frame`, which steps from vellum to black so it doesn't punch a hole in the page.
- Decorative staves are written by `writeTune(seed)`, so they are the same on every load.

## Deploy

Every push to `master` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.

`legacy_backup/` holds the previous hand-written site and is not part of the build.
