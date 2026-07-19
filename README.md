# ZS Digitals — Neo-Arabic portfolio

A bilingual, two-page agency website built with Next.js, TypeScript, Three.js, React Three Fiber, GSAP, Lenis, Motion, and self-hosted open-license fonts.

## Public routes

- `/` — detects the browser language or saved language cookie
- `/en` and `/ar` — About, services, process, proof, and contact
- `/en/portfolio` and `/ar/portfolio` — animated placeholder portfolio

The language switch preserves the current page. Arabic uses RTL layout and its own display/body fonts.

## Run locally

On this computer, use the included launcher:

```powershell
.\run-dev.cmd
```

It points to the portable Node.js installation already used for this project and avoids both the missing PATH entry and the PowerShell execution-policy error. Open `http://localhost:3000` after the server starts.

If Node.js is later installed system-wide, `npm.cmd run dev` works as well.

## Replace placeholders

- English and Arabic copy, projects, statistics, testimonials, and contact details: `lib/content.ts`
- Portfolio panel presentation: `components/portfolio-experience.tsx`
- Supplied logo source: `public/zs-digitals-logo.jpeg`
- Transparent, geometry-preserving logo placements: `public/zs-monogram.svg` and `public/zs-lockup.svg`

The WhatsApp number is connected to `+966 54 411 5077`.

## Checks

```powershell
npm.cmd run lint
npm.cmd run build
```
