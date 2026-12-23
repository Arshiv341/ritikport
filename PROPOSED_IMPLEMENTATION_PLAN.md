# Proposed Implementation Plan

> **Note:** No code will be modified until you explicitly approve this plan and confirm which framework path (Option A vs Option B) you want to take.

---

## 1. Framework Decision: Astro (Original Spec) vs. React/Vite (Current)

Before changing files, we must align on the framework:

| Dimension | Option A: Refactor in Current React + Vite | Option B: Migrate to Astro (Static) |
| :--- | :--- | :--- |
| **Benefits** | Zero framework migration risk; `react-router-dom`, `SuzuAssistant`, Vite proxy, and `netlify/functions/suzu.js` already work and build cleanly. Removing Framer Motion, Tailwind v4, `highlight.js`, and `react-markdown` in favor of plain CSS + CSS variables achieves the exact editorial/sysadmin aesthetic with ~90% smaller JS bundle. | Matches Claude's original spec 1:1; ships near-zero JS on `/`, `/devops`, and `/work/evalai`; native static HTML gives best-in-class SEO and automatic Netlify Forms detection without hidden form workarounds. |
| **Risks** | SPA still requires client JS to render routes; Netlify Forms require a hidden static `<form>` in `index.html`. | Full rewrite of all pages and `SuzuAssistant` into `.astro` + vanilla JS/island; requires reinstalling dependencies (`astro`, `@astrojs/netlify` or static output) and re-testing Suzu SSE streaming. |
| **Migration Requirements** | Delete `LandingPage.jsx`, replace Tailwind/Framer Motion with plain CSS tokens, add `/work/evalai` route, refactor `SuzuAssistant.jsx` to plain-text `400px` side panel. | Scaffold Astro, migrate `public/*`, `netlify/functions/suzu.js`, rewrite 3 routes (`/`, `/devops`, `/work/evalai`), rewrite Suzu panel as a minimal vanilla JS or Preact/React island. |

**Recommendation:** Clarify whether you want **Option A (keep React/Vite, adopt exact plain-CSS editorial/sysadmin design & routes)** or **Option B (full migration to Astro static)**. The staged plan below works for either choice.

---

## 2. Proposed File Structure

```text
Portfolio/
├── public/
│   ├── evalai_preview.png
│   ├── image.png
│   ├── favicon.png
│   ├── Ritik_Tiwari_DevOps_Resume.pdf
│   └── Ritik_Tiwari_Software_Developer_Resume.pdf
├── netlify/
│   └── functions/
│       └── suzu.js                     # Preserved serverless Suzu AI endpoint
├── server/
│   ├── index.js                        # Local Express server for dev
│   ├── suzuEngine.js                   # Preserved LLM + security + rate-limit engine
│   └── knowledgeBase.js                # Reads from unified shared content file
├── src/
│   ├── data/
│   │   └── portfolioContent.js         # SINGLE shared source of truth
│   ├── styles/
│   │   ├── tokens.css                  # CSS variables (spacing, typography, SW Dev & DevOps palettes)
│   │   └── global.css                  # 12/8/4-col editorial grid, 2px radius, 1px borders, a11y
│   ├── components/
│   │   ├── Header.jsx                  # Minimal header: Software / DevOps + Ask Suzu
│   │   └── SuzuPanel.jsx               # 400px desktop / full-screen mobile plain-text panel ('/')
│   └── pages/
│       ├── SoftwareDeveloperPage.jsx   # Route: /
│       ├── DevOpsPage.jsx              # Route: /devops
│       └── EvalAICaseStudyPage.jsx     # Route: /work/evalai
└── netlify.toml
```

---

## 3. Ordered Implementation Stages (With Review Gates)

### Stage 1: Shared Content & Design Tokens
1. Resolve all items in `TODO_AND_MISSING_INFORMATION.md` with you.
2. Consolidate `sharedData.js`, `devopsData.js`, `softwareDevData.js`, and `knowledgeBase.js` into one `src/data/portfolioContent.js`.
3. Create `tokens.css` & `global.css`:
   - Fonts: `Newsreader`, `IBM Plex Sans`, `IBM Plex Mono`.
   - Spacing scale strictly restricted to `4, 8, 12, 16, 24, 32, 48, 64, 96, 128px`.
   - Geometry: `max-width: 1120px`, `border-radius: 2px`, `border: 1px`, `box-shadow: none`.
   - Accessibility: skip-to-content link, `:focus-visible` outlines, `44px` min touch targets, `prefers-reduced-motion`.
- **Gate:** Stop and present Stage 1 for review.

### Stage 2: Software Developer Homepage (`/`)
1. Remove `LandingPage.jsx` splash screen; map `/` to `SoftwareDeveloperPage`.
2. Apply `#F5F5F2` background, `#17191C` primary text, `#565A60` secondary text, `#1F4E79` accent.
3. Build asymmetric 12-column grid (`2–7` main, `9–12` metadata; `8-col` tablet; `4-col` mobile; `64px / 32px / 20px` margins).
4. Include exact hero headline, EvalAI featured case study (linking to `/work/evalai`), 2 smaller case studies (`MetalMarket`, `Java Code Editor`), text-based index of the other 7 projects, experience, education, About with rectangular `/image.png`, and Netlify Form + `mailto:` contact.
5. Test at `375px`, `768px`, and `1440px`.
- **Gate:** Stop and present Stage 2 for review.

### Stage 3: DevOps Page (`/devops`)
1. Apply `#111412` background, `#D8DBD3` primary, `#98A096` secondary, `#8FBF7A` accent, `#D9A54A` warning, `#E58473` failure, `IBM Plex Mono` (`15px / 24px`).
2. Remove typewriter animation, macOS `neofetch` card, glows, and grid overlays.
3. Implement static command headings: `whoami`, `cat incidents/`, `systemctl status evalai`, `cat toolbox`, `git log --oneline`, `contact`.
4. Populate verified `cat incidents/` (Symptom / Cause / Fix / Lesson) and `cat toolbox` (`Used in a project` / `Practised` / `Learning` + `"Last verified"` date).
5. Test at `375px`, `768px`, and `1440px`.
- **Gate:** Stop and present Stage 3 for review.

### Stage 4: EvalAI Case Study (`/work/evalai`)
1. Create dedicated `/work/evalai` page using the editorial layout and `/evalai_preview.png`.
2. Document Problem, Design & Engineering Decisions (OCR + Gemini + Queue + JWT + ExcelJS), Team Context, and verified Results.
3. Test at `375px`, `768px`, and `1440px`.
- **Gate:** Stop and present Stage 4 for review.

### Stage 5: Suzu AI Reference Desk
1. Replace floating bubble, avatar, and `440px` Markdown drawer with `"Ask Suzu"` header text link + `/` keyboard shortcut.
2. Render `400px` desktop side panel and full-screen mobile sheet (`inset-0`), no auto-open.
3. Connect to existing `/api/suzu` SSE backend (`server/suzuEngine.js` & `netlify/functions/suzu.js`), outputting plain-text answers with verified source links and Empty / Loading / Error / Rate-limit states.
4. Test at `375px`, `768px`, and `1440px`.
- **Gate:** Final review and `npm run build`.
