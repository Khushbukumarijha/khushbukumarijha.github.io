# Khushbu Kumari Jha — Professional Portfolio

Three portfolio editions are included in this Vite project.

- `/` — Atelier, the emerald and champagne editorial edition
- `/signal/` — Signal, the jade and lavender analytical edition
- `/studio/` — Studio, the forest green and rose cinematic edition

## Local development

```bash
npm ci
npm run dev
```

## GitHub Pages

This repository includes `.github/workflows/pages.yml`. Push it to the `main` branch, then set **Settings → Pages → Source** to **GitHub Actions**. For the root profile URL, the repository must be named `Khushbukumarijha.github.io`.

## Publish or replace portfolio images

Upload your photos to [`src/portfolio-images/`](src/portfolio-images/README.md) and commit them to `main`. GitHub Actions publishes the same images in all three editions. Visitors can open the published images in the gallery. Only accounts with write access to your repository can publish replacements.

Profile field edits are stored in the current browser.
