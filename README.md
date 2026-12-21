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
| Side projects | `src/components/site/SideProjects.tsx` |
| Early-work archive page | `src/app/showreel/page.tsx` |
| Recall Lab web build | `public/recall-lab/` |
| Visit and click tracking (GoatCounter) | `src/components/Analytics.tsx` |
| Resume download | `public/resume.pdf` |
| Page title and link-preview metadata | `src/app/layout.tsx` |

## Deploy

Every push to `master` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.

`legacy_backup/` holds the previous hand-written site and is not part of the build.
