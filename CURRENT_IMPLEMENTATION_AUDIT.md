# Current Implementation Audit

**Inspection Basis:** Direct re-inspection of workspace files (`package.json`, `vite.config.js`, `netlify.toml`, `index.html`, `src/index.css`, `src/App.jsx`, `src/pages/*`, `src/components/*`, `src/data/*`, `server/*`, `netlify/functions/suzu.js`, and `public/*`).

---

## 1. Technology Stack & Architecture (`package.json`, `vite.config.js`, `netlify.toml`)
- **Framework:** React `^18.3.1` + React DOM `^18.3.1` + Vite `^6.0.5` (SPA, not Astro static).
- **Routing:** `react-router-dom` `^7.1.1` (`BrowserRouter` in `src/App.jsx`).
- **Styling:** Tailwind CSS `^4.0.0` (`@tailwindcss/vite` in `vite.config.js`, `@import "tailwindcss";` in `src/index.css`).
- **Animations:** `framer-motion` `^11.15.0` + Tailwind CSS animations (`animate-pulse`, `animate-ping`, `animate-spin`, `animate-bounce`).
- **Icons:** `lucide-react` `^0.469.0`.
- **Markdown / Code Rendering:** `react-markdown` `^9.0.3`, `remark-gfm` `^4.0.0`, `rehype-sanitize` `^6.0.0`, `highlight.js` `^11.11.1`.
- **Backend / Serverless:**
  - Local Express server (`express` `^4.21.2`, `dotenv` `^16.4.7`) in `server/index.js` on port `3001`, proxied by Vite (`/api` → `http://localhost:3001`).
  - Netlify Function in `netlify/functions/suzu.js` + `netlify.toml` (`/api/*` → `/.netlify/functions/:splat`, `/*` → `/index.html`).
- **Content Architecture:** Split across **four** files (`src/data/sharedData.js`, `src/data/devopsData.js`, `src/data/softwareDevData.js`, and `server/knowledgeBase.js`) rather than one single shared content file.

---

## 2. Routing & Navigation (`src/App.jsx`, `src/components/ProfileSwitcher.jsx`)
- `/` → `LandingPage` (Profile Selection splash screen with two large cards: `DEVOPS ENGINEER` and `SOFTWARE DEVELOPER`).
- `/devops` → `DevOpsPortfolio`.
- `/software-developer` → `SoftwareDevPortfolio`.
- `*` → `<Navigate to="/" replace />`.
- **Missing Route:** `/work/evalai` does **not** exist.
- **Profile Switcher:** `ProfileSwitcher.jsx` renders two pill/rounded buttons (`~/home` or `Choose Profile` + `Switch to Software Developer` / `Switch to DevOps Engineer`), not a plain-text `Software / DevOps` switch.

---

## 3. Software Developer Page (`src/pages/SoftwareDevPortfolio.jsx`)
- **Theme:** Dark charcoal (`#0a0c13`) with `#10131e` cards, blue (`blue-500`/`blue-600`) and purple (`purple-500`/`purple-600`) accents, dot-grid background (`.dev-grid-bg`), gradients, blurs, and card grids.
- **Typography:** `Space Grotesk` headings (`.font-display`), `Inter` body (`--font-sans`), `JetBrains Mono` / `Fira Code` code/index tags (`.font-mono-term`).
- **Layout:** Standard `max-w-6xl` (`1152px`) centered containers, `grid-cols-12` (7/5) hero and contact, 3-column (`lg:grid-cols-3`) skills, projects, and achievements grids. Not the editorial 12-column (`2–7` / `9–12`) `1120px` layout.
- **Content:**
  - Hero headline: `"Hi, I'm Ritik Tiwari"` (extracted from `ritiktiwari.netlify.app`), not `"I build web applications that turn slow, manual work into something people can finish."`
  - Featured `EvalAI` section with `/evalai_preview.png`, 6-step pipeline, `"80%"` impact claim (migrated from `ritiktiwari.netlify.app`), 8 features, and 12 tech pills.
  - All 9 core projects (`MetalMarketin.in`, `ABES Java Code Editor`, `Arshiv World`, `Resume ATS Checker`, `Personal Portfolio`, `Image Uploader`, `Price Range Slider`, `To-Do List App`, `Quiz Application`) rendered in a 3-column card grid.
  - `Frontend Dev Intern — Saitech Systems` (migrated from `ritiktiwari.netlify.app`).
  - Portrait `/image.png` rendered in a rounded-3xl frame (`rounded-2xl` image) in the Hero, not in About as a rectangular photograph.
  - Contact form uses `mailto:` (`window.location.href`), not Netlify Forms.

---

## 4. DevOps Page (`src/pages/DevOpsPortfolio.jsx`)
- **Theme:** Dark `#08090e` with `.terminal-grid-bg`, `#0c0e16` cards, purple/lavender (`purple-400`/`purple-500`), sky blue (`sky-400`), and emerald green (`emerald-400`) accents.
- **Typography:** `JetBrains Mono` / `Fira Code` (`.font-mono-term`) + `Inter` body.
- **Interactive / Prohibited Elements Present:**
  - Animated command typewriter (`setInterval` at `28ms`/char) for `[root@portfolio]$ echo "Building Reliable Infrastructure"`.
  - macOS-style `neofetch --profile` card (`#0b0d14`) with 3 colored window dots and 5-swatch palette.
  - Card grids (`rounded-xl`, `rounded-lg`), pill badges, and icons (`lucide-react`).
- **Section Headings:** `about.man`, `skills --list`, `projects --deployed`, `experience --log`, `contact --connect` (not `whoami`, `cat incidents/`, `systemctl status evalai`, `cat toolbox`, `git log --oneline`, `contact`).
- **Missing DevOps Sections:**
  - No `cat incidents/` section (no SMTP→Resend, serverless binaries, or OCR credentials incident documentation).
  - No `Used in a project` / `Practised` / `Learning` toolbox categorization.
  - No `"Last verified"` date or `AZ-900` status.
- **Projects:** 4 cards (`Jenkins-Based Deployment to AWS EC2`, `Dockerized Web Server with Docker Compose`, `EvalAI`, `Kubernetes Local Cluster Lab`).

---

## 5. Suzu AI (`src/components/SuzuAssistant.jsx`, `server/*`, `netlify/functions/suzu.js`)
- **UI Pattern:** Floating bottom-right trigger button (`Suzu AI Beta`) + `440px` (`sm:w-[440px]`) glassmorphic drawer (`backdrop-blur-2xl`, `shadow-2xl`), animated `SuzuAvatar` orb with spinning/pinging dots, gradient user bubbles, Markdown + `highlight.js` code blocks with Copy button, and **Recruiter Mode** toggle.
- **Missing Spec UI:** No `"Ask Suzu"` plain text link, no `/` keyboard shortcut, no source links appended to answers, and answers are rendered as Markdown rather than plain text.
- **Backend & Security (Verified Working):**
  - `server/suzuEngine.js` + `server/knowledgeBase.js` + `server/index.js` + `netlify/functions/suzu.js`.
  - Supports `gemini`, `openai`, `groq`, and `openrouter` via server-side environment variables (`LLM_PROVIDER`, `GEMINI_API_KEY`, etc.).
  - Includes RAG chunk retrieval (`retrieveRelevantChunks`), input validation (`validateChatPayload`), prompt-injection pattern check, per-IP rate limiting (`25` req/min), `30s` abort timeout, SSE streaming, and honest `503` (`configured: false`) when no API key is set.

---

## 6. Public Assets (`public/`)
- `evalai_preview.png` (`1,082,708` bytes)
- `image.png` (`476,997` bytes)
- `favicon.png` (`157,128` bytes)
- `Ritik_Tiwari_Software_Developer_Resume.pdf` (`103,386` bytes, downloaded from `ritiktiwari.netlify.app/Fin.pdf`)
- `Ritik_Tiwari_DevOps_Resume.pdf` (`3,597` bytes, generated via Node PDF script from attached DevOps resume)
