# UI/UX Design System Report — Ritik Tiwari Dual-Persona Portfolio

**Audit Scope:** Complete static & compiled CSS inspection of `c:\Users\Lenovo\OneDrive\Desktop\Portfolio` (`index.html`, `src/index.css`, `src/App.jsx`, `src/pages/*`, `src/components/*`, `dist/assets/index-C3ymtbFh.css`).
**Audit Constraint:** Read-only documentation of the currently implemented UI/UX. No code or styles were modified during this audit. Values that depend on runtime DOM measurement and were not explicitly measured are marked **`Not verified`**.

---

## 1. Color Palette

The application uses a dark-mode-first palette combining custom hex surfaces with Tailwind CSS v4 color tokens (`oklch` in compiled CSS). All hex values below are extracted directly from source files; RGB values are exact conversions.

### 1.1 Background & Surface Colors

| Role | HEX | RGB | Used In (Component / File) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Global Body Background** | `#08090d` | `rgb(8, 9, 13)` | `index.html`, `src/index.css` (`body`) | Base canvas across routes |
| **Landing Background** | `#07080d` | `rgb(7, 8, 13)` | `LandingPage.jsx`, `SoftwareDevPortfolio.jsx` (footer) | Deepest backdrop for landing & SW Dev footer |
| **DevOps Primary Background** | `#08090e` | `rgb(8, 9, 14)` | `DevOpsPortfolio.jsx` (root, sticky header at 90% opacity, form inputs) | Terminal dark charcoal canvas |
| **DevOps Footer Background** | `#07080c` | `rgb(7, 8, 12)` | `DevOpsPortfolio.jsx` (`<footer>`) | Subtle footer separation |
| **DevOps Card Surface** | `#0c0e16` | `rgb(12, 14, 22)` | `DevOpsPortfolio.jsx` (About, Skills, Projects, Experience, Education, Certifications, Contact) | Elevated terminal panel surface |
| **DevOps Inner / Nested Surface** | `#090a10` | `rgb(9, 10, 16)` | `DevOpsPortfolio.jsx` (About highlights, Cert items, Contact channels) | Recessed inner card contrast |
| **DevOps Terminal / Neofetch Surface** | `#0b0d14` / `#0d0f17` | `rgb(11, 13, 20)` / `rgb(13, 15, 23)` | `DevOpsPortfolio.jsx` (Neofetch card, animated command bar) | Terminal window body |
| **DevOps Window Titlebar / Pills** | `#11131e` / `#121521` | `rgb(17, 19, 30)` / `rgb(18, 21, 33)` | `DevOpsPortfolio.jsx` (Neofetch top bar, GitHub/LinkedIn buttons, skill tags) | Interactive chip & chrome bar |
| **DevOps Mobile Drawer** | `#0b0c13` | `rgb(11, 12, 19)` | `DevOpsPortfolio.jsx` (mobile nav drawer) | Mobile menu surface |
| **Landing Card (DevOps)** | `#0c0d14` | `rgb(12, 13, 20)` | `LandingPage.jsx` (left profile card at 90% opacity) | Glass-like profile selection card |
| **Landing Card (Software Dev)** | `#0c0e17` | `rgb(12, 14, 23)` | `LandingPage.jsx` (right profile card at 90% opacity) | Glass-like profile selection card |
| **Software Dev Background** | `#0a0c13` | `rgb(10, 12, 19)` | `SoftwareDevPortfolio.jsx` (root, sticky header at 85% opacity, timeline dot) | Modern dark charcoal canvas |
| **Software Dev Card Surface** | `#10131e` / `#101320` | `rgb(16, 19, 30)` / `rgb(16, 19, 32)` | `SoftwareDevPortfolio.jsx` (About, Skills, Projects, Journey, Achievements, Contact, EvalAI) | Primary elevated card surface |
| **Software Dev Inner / Input Surface** | `#0a0c14` / `#0b0d15` / `#0b0d16` | `rgb(10, 12, 20)` / `rgb(11, 13, 21)` / `rgb(11, 13, 22)` | `SoftwareDevPortfolio.jsx` (Pipeline chips, skill tags, EvalAI preview panel, form inputs) | Recessed contrast inside cards |
| **Software Dev Portrait Frame** | `#111420` | `rgb(17, 20, 32)` | `SoftwareDevPortfolio.jsx` (Hero portrait card) | Portrait framing |
| **Software Dev Focus Gradient** | `#111322` → `#0c0e17` | `rgb(17, 19, 34)` → `rgb(12, 14, 23)` | `SoftwareDevPortfolio.jsx` (Current Focus card) | Subtle directional depth |
| **Suzu AI Drawer Surface** | `#0b0d16` / `#0d101b` | `rgb(11, 13, 22)` / `rgb(13, 16, 27)` | `SuzuAssistant.jsx` (drawer at 95% opacity, floating trigger at 95% opacity) | Translucent glass chat container |
| **Suzu AI Header & Footer** | `#0e111d` / `#0d101a` | `rgb(14, 17, 29)` / `rgb(13, 16, 26)` | `SuzuAssistant.jsx` (chat header, input bar) | Header/composer separation |
| **Suzu AI Assistant Bubble** | `#121524` | `rgb(18, 21, 36)` | `SuzuAssistant.jsx` (assistant message bubble) | Distinct readable message surface |
| **Suzu AI Code Block & Input** | `#07080d` / `#0e101a` / `#080a10` | `rgb(7, 8, 13)` / `rgb(14, 16, 26)` / `rgb(8, 10, 16)` | `SuzuAssistant.jsx` (code block body, code header, chat input) | High-contrast code & input area |
| **Scrollbar Track / Thumb** | `#0a0b10` / `#27273a` / `#4c3b75` | `rgb(10, 11, 16)` / `rgb(39, 39, 58)` / `rgb(76, 59, 117)` | `src/index.css` | Custom dark scrollbar & purple hover |

### 1.2 Text Colors

| Role | Token / HEX | RGB | Used In | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Heading Text** | `text-white` (`#ffffff`) | `rgb(255, 255, 255)` | All pages (`h1`, `h2`, `h3`, CTAs) | Maximum contrast headings |
| **Primary Body Text** | `#e2e8f0` (`slate-200`) | `rgb(226, 232, 240)` | `src/index.css` (`body`), cards, skill pills, Suzu assistant text | Comfortable dark-mode readability |
| **Secondary Body Text** | `slate-300` (Tailwind) | `rgb(203, 213, 225)` (approx. standard) | Paragraphs, nav drawer links, secondary buttons | Supporting prose |
| **Muted / Metadata Text** | `slate-400` / `slate-500` | `Not verified` (compiled as `oklch(70.4% .04 256.788)` / `oklch(55.4% .046 257.417)`) | Subtitles, timestamps, card indices, footers | Visual hierarchy & de-emphasis |
| **Placeholder Text** | `slate-600` / `slate-500` | `oklch(44.6% .043 257.281)` | Contact forms, Suzu input | Non-intrusive input hints |

### 1.3 Accent, Interactive, Gradient & Semantic Colors

| Role | Token / HEX | Used In | Purpose |
| :--- | :--- | :--- | :--- |
| **DevOps Primary Accent** | `purple-400` / `purple-500` / `purple-600` (`oklch(71.4% .203 305.504)` – `oklch(55.8% .288 302.321)`) | `DevOpsPortfolio.jsx`, `LandingPage.jsx`, `ProfileSwitcher.jsx` | Terminal accents, primary buttons (`bg-purple-600`, hover `bg-purple-500`), borders (`border-purple-500/25` to `/60`) |
| **DevOps Lavender Highlight** | `purple-200` / `purple-300` (`oklch(90.2% .063 306.703)` / `oklch(82.7% .119 306.383)`) | `DevOpsPortfolio.jsx`, `LandingPage.jsx` | Command labels, nav brand, tech tags |
| **DevOps Syntax Blue & Green** | `sky-400` / `sky-300` & `emerald-400` / `emerald-300` | `DevOpsPortfolio.jsx`, `ProfileSwitcher.jsx` | `$` prompts, neofetch keys, live links, status badges |
| **Software Dev Primary Accent** | `blue-500` / `blue-600` / `blue-400` | `SoftwareDevPortfolio.jsx`, `LandingPage.jsx` | Section labels, active links, primary buttons, borders |
| **Software Dev Secondary Accent** | `purple-500` / `purple-600` / `indigo-400` | `SoftwareDevPortfolio.jsx`, `ProfileSwitcher.jsx` | Role pills, gradients, switcher button |
| **Primary Gradients** | `from-blue-600 to-purple-600` (SW Dev CTA & Send), `from-purple-600 to-blue-600` (Suzu Send), `from-purple-600/90 via-indigo-600/90 to-blue-600/90` (Suzu Avatar) | `SoftwareDevPortfolio.jsx`, `SuzuAssistant.jsx` | Modern AI/Full-Stack focal CTAs |
| **Success / Verified** | `emerald-400` / `emerald-300` / `emerald-500` | Availability badges, status dots, Recruiter Mode active state, Copy feedback | Positive live/verified status |
| **Warning / Lab / Setup** | `amber-400` / `amber-300` / `amber-950/30` | `Kubernetes Local Cluster Lab` badge, Suzu missing API key banner, Neofetch macOS-style dot | Caution / lab / setup notice |
| **Error / Stop** | `rose-500` / `rose-600` / `rose-950/30` | Suzu Stop button, Suzu error banner, Neofetch close dot | Destructive/stop action & error state |
| **Syntax Highlighting (`hljs`)** | `#c084fc` (keyword), `#38bdf8` (number/var), `#4ade80` (string), `#60a5fa` (title), `#f472b6` (type), `#93c5fd` (tag), `#fbbf24` (built-in), `#64748b` (comment) | `src/index.css`, `SuzuAssistant.jsx` | Code block readability in Suzu AI |

---

## 2. Typography System

### 2.1 Font Families & Sources
Loaded via Google Fonts in `index.html`:
- **Sans / Body Font (`--font-sans`):** `'Inter', system-ui, -apple-system, sans-serif` (weights: `300, 400, 500, 600, 700`)
- **Display / Heading Font (`--font-display`):** `'Space Grotesk', 'Inter', system-ui, sans-serif` (weights: `400, 500, 600, 700`)
- **Terminal / Monospace Font (`--font-mono`):** `'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, monospace` (weights: `400, 500, 600, 700`)
- **Navigation Font:**
  - `DevOpsPortfolio.jsx`: `font-mono-term` (`JetBrains Mono` / `Fira Code`)
  - `SoftwareDevPortfolio.jsx`: `--font-sans` (`Inter`) for links, `--font-display` (`Space Grotesk`) for brand (`ER.RITIK`)

### 2.2 Typography Scale Table (from compiled Tailwind v4 CSS)

| Token | Font Size | Line Height | Weight(s) Used | Tracking / Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `text-6xl` | `3.75rem` (`60px`) | `1` (`60px`) | `700` (`font-bold`) | `tracking-tight` | Software Dev Hero `<h1>` (`lg:`) |
| `text-5xl` | `3rem` (`48px`) | `1` (`48px`) | `700` | `tracking-tight` | Landing `<h1>` (`sm:`), DevOps Hero `<h1>` (`sm:`), SW Dev Hero `<h1>` (`sm:`) |
| `text-4xl` | `2.25rem` (`36px`) | `calc(2.5 / 2.25)` (`1.111`) | `700` | `tracking-tight` | SW Dev Hero `<h1>` (mobile) |
| `text-3xl` | `1.875rem` (`30px`) | `1.2` (`36px`) | `700` | `tracking-tight` | Landing `<h1>` (mobile), DevOps `<h1>` (mobile), SW Dev `<h2>` (`sm:`), EvalAI `<h3>` |
| `text-2xl` | `1.5rem` (`24px`) | `calc(2 / 1.5)` (`1.333`) | `700` | `tracking-tight` | Section `<h2>` headings, Landing card `<h2>` |
| `text-xl` | `1.25rem` (`20px`) | `calc(1.75 / 1.25)` (`1.4`) | `700` | Default | DevOps section `<h2>` (mobile) |
| `text-lg` | `1.125rem` (`18px`) | `calc(1.75 / 1.125)` (`1.556`) | `400`–`700` | Default | Subtitles, Project titles, Hero lead (`sm:`) |
| `text-base` | `1rem` (`16px`) | `1.5` (`24px`) | `400`–`700` | Default | Body paragraphs, brand logo |
| `text-sm` | `0.875rem` (`14px`) | `calc(1.25 / 0.875)` (`1.429`) | `400`–`600` | Default | Card descriptions, buttons, form inputs, Suzu header |
| `text-xs` | `0.75rem` (`12px`) | `calc(1 / 0.75)` (`1.333`) | `400`–`600` | `tracking-widest` / `tracking-wider` (labels) | Nav links, tags, neofetch rows, footer, Suzu messages |
| `text-[13px]` | `13px` | `leading-relaxed` (`1.625`) | `400` | Default | Neofetch card (`sm:`), Suzu messages (`sm:`) |
| `text-[11px]` | `11px` | Inherited | `400`–`600` | `tracking-wider` (captions) | Badges, tech pills, timestamps, code block header |
| `text-[10px]` | `10px` | Inherited | `400`–`500` | Default | Suzu Beta pill, context pill, message timestamp |

---

## 3. Layout and Spacing

- **Maximum Content Width:** `max-w-6xl` = `72rem` (`1152px`) across Landing header/main, DevOps header/main/footer, and Software Dev header/main/footer. Landing card grid uses `max-w-5xl` = `64rem` (`1024px`).
- **Container Horizontal Padding:** `px-4 sm:px-6` (`16px` mobile, `24px` `>= 640px`) on portfolio pages; `px-6` (`24px`) on Landing.
- **Section Vertical Spacing:** `space-y-24` (`6rem` / `96px`) between major `<section>` blocks in both DevOps and Software Dev `<main>` containers (`py-12 lg:py-16`, i.e., `48px` / `64px`).
- **Card Padding:** `p-5` (`20px`) to `p-8` (`32px`) on standard cards; `p-8 sm:p-10` (`32px` / `40px`) on Landing selection cards; `p-3.5` (`14px`) to `p-4` (`16px`) on inner nested cards.
- **Grid System & Gaps:**
  - Landing: `grid-cols-1 md:grid-cols-2`, `gap-6 lg:gap-8` (`24px` / `32px`).
  - Hero (both portfolios): `grid-cols-1 lg:grid-cols-12`, `gap-10` (`40px`) DevOps / `gap-12` (`48px`) SW Dev (`7` cols text + `5` cols card/portrait).
  - Skills: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, `gap-5` (`20px`).
  - DevOps Projects: `grid-cols-1 lg:grid-cols-2`, `gap-6` (`24px`).
  - SW Dev Projects: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, `gap-5` (`20px`).
  - Contact: `grid-cols-1 lg:grid-cols-12`, `gap-6` (`24px`) (`5` cols info + `7` cols form).
- **Navbar Height:** `Not verified` (computed height determined by content: `py-3` / `12px` vertical padding in DevOps, `py-3.5` / `14px` in SW Dev).
- **Hero Section Height:** `Not verified` (content-driven height; Landing uses `min-h-screen` with `flex-1` centered `<main>`).
- **Border Radius Values:**
  - `rounded` (`0.25rem` / `4px`): Terminal buttons, skill tags, badges
  - `rounded-lg` (`0.5rem` / `8px`): Inputs, inner highlight cards, modern switcher buttons
  - `rounded-xl` (`0.75rem` / `12px`): DevOps section cards, Neofetch window, SW Dev CTA buttons
  - `rounded-2xl` (`1rem` / `16px`): Landing cards, SW Dev section/project cards, Suzu drawer & trigger
  - `rounded-3xl` (`1.5rem` / `24px`): EvalAI featured container, SW Dev portrait card, SW Dev contact container
  - `rounded-full` (`9999px`): Status dots, timeline markers, suggestion chips
- **Shadow Specifications:**
  - `shadow-2xl` paired with `shadow-purple-950/20` (Landing DevOps, Neofetch), `shadow-blue-950/20` (Landing SW Dev, EvalAI), `shadow-blue-950/30` (SW Dev primary CTA), `shadow-purple-950/50` (Suzu floating trigger), `shadow-black/80` (Suzu drawer).

---

## 4. Component-by-Component Audit

### A. Landing / Profile Selection Page (`src/pages/LandingPage.jsx`)
- **Background:** `#07080d` with two blurred animated radial orbs (`bg-purple-600/25` left, `bg-blue-600/25` right, `blur-[130px]`) and a `48px × 48px` `#94a3b8` grid at `opacity-[0.04]`.
- **Layout:** Full-height flex column (`min-h-screen justify-between`) with minimal top bar, centered hero + 2-column card grid (`max-w-5xl`), and bottom footer.
- **Profile Cards:** Equal-width interactive `<button>` cards (`rounded-2xl`, `backdrop-blur-xl`, `p-8 sm:p-10`). Left card uses `border-purple-500/25`, `Terminal` icon, `#!/bin/sysadmin` badge, `font-mono-term` heading. Right card uses `border-blue-500/25`, `Code2` icon, `Full Stack & AI` pill, `font-display` heading.
- **Hover & Responsive:** Hovering lifts cards (`y: -6`), reveals gradient overlay (`opacity-0` → `opacity-100`), scales icon (`group-hover:scale-105`), and shifts arrow (`group-hover:translate-x-1`). Stacks to 1 column below `768px` (`md:`).

### B. DevOps Portfolio (`src/pages/DevOpsPortfolio.jsx`)
- **Navbar:** Sticky (`sticky top-0 z-40`), `backdrop-blur-md`, `border-b border-purple-500/20`, brand `$ sysadmin --portfolio`, `./`-prefixed mono links, `ProfileSwitcher` (`variant="terminal"`), mobile hamburger drawer.
- **Hero & Terminal Interface:** `#!/bin/ sysadmin` (`h1`), animated command box (`#0d0f17`) with blinking purple cursor (`animate-pulse`), intro paragraph, 3 mono action buttons (`Contact Me`, `View Projects`, `Download Resume`).
- **Neofetch Card:** macOS-style 3-dot titlebar (`rose-500`, `amber-400`, `emerald-400`), `$ neofetch` prompt, `ritik@infra-node`, 7 `sky-400` key / `slate-200` value pairs, 5-swatch color bar.
- **About, Skills, Projects, Experience, Certifications, Contact:** All use `#0c0e16` cards with `border-purple-500/20` or `/25`. Skills are grouped into 5 primary DevOps categories + 1 secondary development card (`border-sky-500/25`), with zero skill percentages. Projects render in 2 columns (`lg:grid-cols-2`), with `Kubernetes Local Cluster Lab` marked by an amber `HANDS-ON LAB` badge and `EvalAI` displaying `/evalai_preview.png`. Contact includes copy-to-clipboard email (`drritik341@gmail.com`) and `mailto:` form.

### C. Software Developer Portfolio (`src/pages/SoftwareDevPortfolio.jsx`)
- **Navbar:** Sticky (`sticky top-0 z-40`), `backdrop-blur-xl`, gradient `Code2` icon badge + `ER.RITIK`, 6 section links, `ProfileSwitcher` (`variant="modern"`), mobile hamburger drawer.
- **Hero:** Status pill (`Creator of EvalAI • SYSTEM → ONLINE`), `h1` (`text-4xl sm:text-5xl lg:text-6xl`), role pills (`Full Stack Developer`, `AI Engineer`), gradient CTA (`View EvalAI`), Resume/GitHub/LinkedIn buttons, and framed portrait (`/image.png`) with `Ghaziabad, India` / `Open to Internships` caption.
- **About & Skills:** 7/5 split for bio + internship/EvalAI highlight cards alongside Profile & Education card. Skills use 6 numbered cards (`// 01`–`// 06`) in a 3-column grid, plus a 5-column `Current Focus` banner.
- **Projects, Journey, Achievements, Contact:** Featured `EvalAI` 7/5 card with pipeline steps, `80%` impact callout, 8-feature checklist, and `/evalai_preview.png`; followed by all 9 core systems (`PROJECT_002`–`PROJECT_010`) in a 3-column grid. Journey uses a vertical left-bordered timeline (`border-l-2 border-blue-500/30`). Achievements render in 3 columns. Contact uses a 5/7 split with `mailto:` form.

### D. Suzu AI (`src/components/SuzuAssistant.jsx`)
- **Chat Window:** Fixed floating drawer (`bottom-20`, `h-[78vh] max-h-[680px]`, `inset-x-3` on mobile, `sm:w-[440px] sm:right-5` on desktop), `backdrop-blur-2xl`, `border-purple-500/30`, `#0b0d16/95`.
- **Avatar:** `36px × 36px` (`h-9 w-9`) rounded-xl gradient orb with `Sparkles` icon (spins when streaming) and status dot (`emerald-400` idle, `amber-400 animate-ping` streaming).
- **Message Bubbles:** User bubbles right-aligned (`from-blue-600 to-purple-600`, `rounded-br-sm`); Assistant bubbles left-aligned (`#121524`, `border-slate-800`, `rounded-bl-sm`) with sanitized Markdown and syntax-highlighted code blocks + Copy button.
- **Input Area & Controls:** Horizontal scrollable suggested prompts (route-aware + Recruiter Mode aware), text input (`#080a10`), Regenerate (`RotateCcw`), Stop (`Square` in `rose-600`), Send (`Send` gradient), Recruiter toggle, Clear (`Trash2`), and Close (`X`).

---

## 5. Animations and Interactions

| Component | Library / Mechanism | Properties | Trigger / Behavior |
| :--- | :--- | :--- | :--- |
| **Route Transitions** (`App.jsx`) | `framer-motion` (`AnimatePresence mode="wait"`) | `opacity: 0 → 1 → 0`, `duration: 0.25s` | Route change (`/`, `/devops`, `/software-developer`) |
| **Landing Orbs** (`LandingPage.jsx`) | `framer-motion` | `scale: [1, 1.08, 1]`, `opacity: [0.22, 0.34, 0.22]`, `9s` & `11s`, `repeat: Infinity`, `ease: 'easeInOut'` | Continuous ambient loop |
| **Landing Heading & Cards** (`LandingPage.jsx`) | `framer-motion` | Heading: `y: 18 → 0`, `0.55s`. Cards: `x: ±24 → 0`, `0.55s`, `delay: 0.1s / 0.15s`; `whileHover: { y: -6 }`, `whileTap: { scale: 0.99 }` | Mount, hover, tap |
| **DevOps Hero & Neofetch** (`DevOpsPortfolio.jsx`) | `framer-motion` + JS `setInterval` | Hero: `y: 16 → 0`, `0.5s`; Neofetch: `y: 18 → 0`, `0.55s`, `delay: 0.1s`; Command typing: `28ms`/char | Mount |
| **Software Dev Hero & Portrait** (`SoftwareDevPortfolio.jsx`) | `framer-motion` | Hero: `y: 18 → 0`, `0.5s`; Portrait: `scale: 0.95 → 1`, `0.55s`, `delay: 0.1s` | Mount |
| **Suzu AI Drawer & Trigger** (`SuzuAssistant.jsx`) | `framer-motion` (`AnimatePresence`) | Trigger: `whileHover: { scale: 1.04 }`, `whileTap: { scale: 0.96 }`. Drawer: `y: 20 → 0`, `scale: 0.97 → 1`, `0.22s` | Open/close toggle |
| **Status Indicators & Typing Dots** | Tailwind CSS (`animate-pulse`, `animate-ping`, `animate-spin`, `animate-bounce`) | Built-in CSS keyframes (`spin`, `ping`, `pulse`, `bounce`) | Idle/streaming states |
| **Scroll Behavior** | Native CSS (`scroll-smooth` on `<html>`, `scroll-mt-24` on sections) | Smooth anchor scrolling with sticky-header offset (`6rem`) | Anchor nav clicks |

---

## 6. Technical Design Implementation

- **CSS Framework:** Tailwind CSS `^4.0.0` via `@tailwindcss/vite` (`vite.config.js`), imported in `src/index.css` (`@import "tailwindcss";`). No separate `tailwind.config.js` is needed in Tailwind v4.
- **UI / Routing / Markdown Libraries (`package.json`):** `react` `^18.3.1`, `react-dom` `^18.3.1`, `react-router-dom` `^7.1.1`, `react-markdown` `^9.0.3`, `remark-gfm` `^4.0.0`, `rehype-sanitize` `^6.0.0`, `highlight.js` `^11.11.1`.
- **Icon & Animation Libraries:** `lucide-react` `^0.469.0`, `framer-motion` `^11.15.0`.
- **CSS Variables (`src/index.css`):** `--font-sans`, `--font-display`, `--font-mono`.
- **Global Custom Classes (`src/index.css`):** `.font-display`, `.font-mono-term`, `.terminal-grid-bg`, `.dev-grid-bg`, custom `::-webkit-scrollbar`, and `.hljs-*` syntax classes.
- **Reusable Components:** `src/components/ProfileSwitcher.jsx`, `src/components/SuzuAssistant.jsx`.
- **Responsive Breakpoints (Tailwind v4 defaults):** `sm` (`40rem` / `640px`), `md` (`48rem` / `768px`), `lg` (`64rem` / `1024px`).

---

## 7. Responsive Design

| Viewport | Layout & Grid Behavior | Navigation | Typography & Hidden Elements |
| :--- | :--- | :--- | :--- |
| **Desktop (`1440px`)** | Content centered in `max-w-6xl` (`1152px`); 2-col Landing (`max-w-5xl`), 7/5 Hero split, 3-col Skills & SW Dev Projects, 2-col DevOps Projects | Full horizontal navbar + inline `ProfileSwitcher` | Largest Hero `h1` (`text-5xl` / `text-6xl`); Suzu drawer `440px` wide at `right-5` |
| **Laptop (`1024px`, `lg:`)** | Same multi-column desktop grids (`lg:grid-cols-12`, `lg:grid-cols-3`, `lg:grid-cols-2`) | Full horizontal navbar | Desktop typography active |
| **Tablet (`768px`, `md:`)** | 2-col Landing cards; 2-col Skills & SW Dev Projects; Hero & DevOps Projects stack to 1 column (`lg:` not met) | Horizontal navbar visible (`md:flex`); hamburger hidden (`md:hidden`) | Intermediate `sm:` heading sizes (`text-5xl` / `text-3xl`) |
| **Mobile (`390px`)** | All grids collapse to 1 column (`grid-cols-1`); Current Focus grid uses 2 columns (`grid-cols-2`); verified zero horizontal overflow (`384px <= 390px`) | Desktop nav & switcher hidden (`hidden md:flex`); hamburger menu opens vertical drawer | Base heading sizes (`text-3xl` / `text-4xl`); `select --profile` hidden on Landing (`hidden sm:inline`); Suzu Recruiter label hidden (`hidden sm:inline`); Suzu drawer spans `inset-x-3` |
| **Small Mobile (`320px`)** | `Not verified` at runtime; by CSS rules, single-column layout with `px-4` (`16px`) padding and `grid-cols-2` on Current Focus / EvalAI feature checklist | Hamburger drawer active | `text-xs` / `text-sm` body; horizontal overflow on `320px` `Not verified` |

---

## 8. Design Quality Review

### Strengths
1. **Clear Persona Separation:** `/devops` (terminal monospace, purple/sky/emerald on `#08090e`) and `/software-developer` (Space Grotesk + Inter, blue/purple on `#0a0c13`) feel like two distinct, purposeful engineering environments while sharing a cohesive dark-mode foundation.
2. **Strong Visual Hierarchy & Whitespace:** `space-y-24` (`96px`) section spacing and `max-w-6xl` containers keep dense project and skill data scannable without crowding.
3. **Readability & Contrast:** High-contrast `#ffffff` headings and `#e2e8f0` body text on `#08090e`–`#10131e` surfaces provide strong dark-mode legibility.
4. **Mobile Usability:** Collapsible mobile navigation, `inset-x-3` Suzu drawer, and verified zero horizontal overflow at `390px`.

### Observed Inconsistencies & Improvement Opportunities
1. **Background Hex Micro-Variations:** Across files, very similar dark surfaces use slightly different hex codes (`#07080d`, `#08090d`, `#08090e`, `#0a0c13`, `#0b0d14`, `#0c0e16`, `#10131e`). Consolidating these into semantic CSS custom properties (e.g., `--bg-canvas`, `--bg-card`, `--bg-elevated`) would improve maintainability.
2. **Bundle Size Warning:** `vite build` reported a `1,576.45 kB` JS bundle (`highlight.js` full language pack + `framer-motion` + `react-markdown`). Registering only needed `highlight.js` languages and lazy-loading routes would reduce initial load size.
3. **Accessibility Polish:** Adding visible `focus-visible` ring styles consistently to all `<a>` links and `<button>` controls (currently explicit on Landing cards and form inputs, default on most links) and `aria-expanded` on mobile menu toggles would further strengthen keyboard accessibility.
4. **Contrast on Muted Labels:** `slate-500` / `slate-600` placeholders and metadata labels on `#08090e`–`#0c0e16` backgrounds are intentionally subtle; verifying WCAG AA contrast ratios at runtime (`Not verified`) is recommended.
