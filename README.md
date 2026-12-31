# AI Shikshak

A landing page redesign for [AI Shikshak](https://aishikshak.com), an AI voice mock interview platform for mock interviews, DSA rounds and IELTS Speaking practice.

**Live demo:** https://gurleensinghh16.github.io/AI-SHIKSHAK-Dummy/

## Features

- Scroll-driven intro that zooms through the “AI” lettering into the hero
- Typing headline and a cursor-reactive AI bot inside a phone mockup
- Navbar with a sliding highlight that follows the current section
- Practice modes shown as an expanding slider
- “How it works” as a sticky, scroll-controlled card stack
- “Why us” comparison with a head-to-head reveal and blur-up heading
- Responsive layout for desktop and mobile

## Tech stack

- React and TypeScript
- Vite
- Motion
- Plain CSS
- GitHub Actions and GitHub Pages for deployment

## Getting started

You need Node.js (a current LTS version) and npm.

```bash
git clone https://github.com/gurleensinghh16/AI-SHIKSHAK-Dummy.git
cd AI-SHIKSHAK-Dummy
npm install
npm run dev
```

The app runs at the address Vite prints, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist` |
| `npm run preview` | Serves the production build locally |

## Project structure

```
src
├── Components
│   ├── layout      # Navbar
│   ├── sections    # Hero, Modes, HowItWorks, WhyUs
│   └── ui          # AiBot, BlurUp, CursorTilt, HoldButton, TypeText
├── assets          # Images and logo
├── data            # Site text (aidata.ts)
├── App.tsx
└── main.tsx
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the app and publishes it to GitHub Pages.

The `base` option in `vite.config.ts` must match the repository name.

## Roadmap

- Feedback section
- Pricing section
- Final call to action