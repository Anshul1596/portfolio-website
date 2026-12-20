# Portfolio Website

My personal portfolio — projects, skills and contact, with 3D and motion-driven sections.

**Live:** https://portfolio-anshull.vercel.app

## Tech stack

React 19 · Vite · Three.js (`@react-three/fiber`, `@react-three/drei`) · Framer Motion · Tailwind CSS · React Router · Lucide icons

## What's inside

```
src/
  components/   Hero, About, Arsenal (skills), Work, Innovation,
                Contact, Nav, intro/transition and reveal animations
  pages/        ProjectDetail — per-project deep-dive pages
  data/         projects.js — project content driving the Work section
  App.jsx       routes and page composition
```

## Run locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build` (production build), `npm run preview`, `npm run lint` (Oxlint).

## Deployment

Deployed on Vercel (`vercel.json` handles SPA routing).
