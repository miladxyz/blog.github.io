# Milad Bahramzadeh — Portfolio

Personal portfolio / resume website for **Milad Bahramzadeh**, Frontend Web Developer based in Shiraz, Iran.

Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**, exported as a static site and deployed to **GitHub Pages** via GitHub Actions.

## Sections

- Hero with headline stats
- About (summary, education, languages)
- Experience timeline
- Founded products — [Candle Decoder](https://candledecoder.com) & [Yadmad](https://yadmad.com)
- Toolbox (tools & skills)
- Contact

## Editing content

All text lives in one file: [`src/data/resume.ts`](src/data/resume.ts). Update it and push — the site rebuilds automatically.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Deployment

1. Push to `main`.
2. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions** (one-time).
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site. The base path is set automatically, so it works both as a project site (`/<repo>/`) and as `<user>.github.io` or a custom domain.

## Project structure

```
src/
  app/
    layout.tsx    # fonts, metadata
    page.tsx      # all sections
    globals.css   # Tailwind theme (colors, fonts)
  data/
    resume.ts     # ← all content
.github/workflows/deploy.yml
```
