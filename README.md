# youssefbouaouina.github.io

Interactive portfolio of **Youssef Bouaouina** — cybersecurity engineering student (ESPRIT): DFIR, detection engineering, SOC, DevSecOps.

A 3D "threat grid" you walk through by scrolling: every project is a server rack (click to inspect), network links carry
green traffic and red attack packets, a radar sweeps the skills, and a hexagonal shield closes the tour. FR/EN toggle,
terminal boot screen, magnetic cursor, optional sound, and automatic quality scaling on low-end devices.

**Stack:** Vite · React 19 · TypeScript · three.js / React Three Fiber · GSAP ScrollTrigger.

```bash
npm ci
npm run dev      # local dev server
npm run build    # production build in dist/
```

Deployment: `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on every push to `main`
(Settings → Pages → Source: **GitHub Actions**).

Content lives in `src/content/data.ts` (projects, timeline, skills, certifications) and `src/content/i18n.tsx` (UI text).
All figures are taken from Youssef's CV and measured in his public repositories.
