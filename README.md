# Lohith Basetti — Personal Developer Portfolio

Modern, responsive developer portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis**, featuring a dual-palette CSS-variable theme switcher (**Black & Gold** default and **Midnight Blue**).

---

## Tech Stack
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + CSS Custom Properties + Glassmorphism
- **Animations**: Framer Motion + HTML5 Particle Canvas + Lenis Smooth Scroll
- **Icons**: Lucide React + custom SVG social marks
- **Deployment**: Ready for Vercel (`vercel.json` included)

---

## Project Structure
```text
protfolio-lohith/
├── public/
│   ├── Lohith_Basetti_Resume.pdf
│   ├── profile.jpeg
│   ├── favicon.svg
│   └── projects/
│       ├── edutrack.png
│       ├── vidyamitra.png
│       ├── learn-space-lms.svg
│       ├── utsav.svg
│       ├── researchhub.svg
│       └── emotion-aware-ml.webp (optional cover; gradient fallback used if missing)
├── src/
│   ├── components/       # Navbar, Preloader, CustomCursor, ParticleCanvas, ProjectCard, ProjectModal, etc.
│   ├── context/          # ThemeContext (Gold / Blue switcher + localStorage persistence)
│   ├── data/             # portfolioData.ts (single source of truth for all content)
│   ├── hooks/            # useActiveSection, useCountUp, useTilt
│   ├── sections/         # Hero, About, Skills, Experience, Projects, Youtube, Achievements, Contact, Footer
│   ├── styles/           # globals.css (theme variables, glassmorphism, floating labels)
│   └── utils/            # scroll.ts
├── index.html
├── tailwind.config.js
├── tsconfig.json
├── vite.config.js
└── vercel.json
```

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:3000`.
3. **Type-check and build for production**:
   ```bash
   npx tsc --noEmit
   npm run build
   ```
   Output is generated in `dist/`.

---

## How to Edit Content (`/data`)
All portfolio copy, stats, skills, timeline items, projects, YouTube links, achievements, and contact config live in [`src/data/portfolioData.ts`](src/data/portfolioData.ts).

Search for `TODO:` inside `src/data/portfolioData.ts` to quickly fill in optional details:
- `personalInfo.stats` — update your exact Tanglish YouTube video count.
- `youtubeData.channelUrl` & `personalInfo.socials.youtube` — set your exact YouTube channel URL.
- `projectsData` — add live demo URLs, exact GitHub repo links for `Learn Space LMS`, `Utsav`, and `Research Collaboration Tool`, or replace placeholder SVG/cover previews with screenshots.
- `contactConfig.formspreeEndpoint` — paste your Formspree form URL (e.g. `https://formspree.io/f/xxxxxxx`) to submit directly without opening the visitor's email client.

---

## How to Switch Themes
Two CSS-variable palettes are defined in [`src/styles/globals.css`](src/styles/globals.css) and controlled by [`src/context/ThemeContext.tsx`](src/context/ThemeContext.tsx):
- **Theme B (`gold` — Default)**: Black & Gold (`#0a0a0a` background, `#d4af37` accent)
- **Theme A (`blue`)**: Midnight Blue (`#05080f` background, `#3b82f6` accent)

Visitors can toggle themes directly from the navbar palette button (saved in `localStorage` under `portfolio-theme`). To change the default palette, update the fallback value `'gold'` in `index.html` and `src/context/ThemeContext.tsx`.

---

## Deploy to Vercel
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Vercel automatically detects `vite.config.js` and `vercel.json` (`npm run build` -> `dist/`).
4. Click **Deploy**.
