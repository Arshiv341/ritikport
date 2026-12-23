# Claude Original Design & Architecture Specification

**Status:** Primary Design Reference (supplied by user in Master Task)  
**Target Domain:** `https://ritiktiwari.netlify.app`

---

## 1. Original Workflow & Governance Requirements
1. Read existing source code first and identify functionality to preserve (especially Suzu AI).
2. Show a development plan and proposed file structure, and wait for approval before implementing.
3. Build strictly in staged order, stopping after each stage for user review:
   - Stage 1: Shared content and design tokens.
   - Stage 2: Software Developer homepage (`/`).
   - Stage 3: DevOps page (`/devops`).
   - Stage 4: EvalAI case study (`/work/evalai`).
   - Stage 5: Suzu AI.
4. Test every page at `375px`, `768px`, and `1440px` and fix responsive issues before presenting each completed stage.

---

## 2. Original Technology Stack & Architecture
- **Framework:** Astro (static site generation)
- **Styling:** Plain CSS with CSS custom properties (CSS variables)
- **Client JavaScript:** Minimal JavaScript
- **Hosting:** Netlify
- **Forms:** Netlify Forms
- **AI Backend:** Netlify Function for Suzu AI (API keys strictly server-side)
- **Content Architecture:** All factual information stored in **one shared content file**
- **Design Philosophy:** Editorial, human-designed aesthetic (not AI-generated or generic template)

---

## 3. Original Routing & Navigation
- `/` → Software Developer homepage
- `/devops` → DevOps Engineer portfolio
- `/work/evalai` → Dedicated EvalAI case study page
- **Profile Switch:** Simple text switch in the header: `Software / DevOps`
- **Landing Behavior:** **No splash screen** and **no profile selection landing page**
- **Resumes:** Each professional identity must have its own separate resume PDF

---

## 4. Original Software Developer Design (`/`)
- **Design Philosophy:** Editorial, sophisticated, minimal, human-designed; avoid generic developer portfolio templates.
- **Color System:**
  - Background: `#F5F5F2`
  - Primary text: `#17191C`
  - Secondary text: `#565A60`
  - Accent: `#1F4E79`
- **Typography:**
  - Headings: `Newsreader`
  - Body: `IBM Plex Sans`
- **Layout:**
  - Asymmetric 12-column grid, maximum content width `1120px`
  - Main content text: columns `2–7`
  - Metadata: columns `9–12`
  - Tablet: 8-column layout; Mobile: 4-column layout
  - Horizontal margins: `64px` desktop, `32px` tablet, `20px` mobile
- **Content & Section Structure:**
  - Hero headline: `"I build web applications that turn slow, manual work into something people can finish."`
  - Large EvalAI featured case study with real project screenshot, explaining **problem**, **design/engineering decision**, and **result**
  - Two smaller case studies: **MetalMarket** and **Java Code Editor**
  - Text-based index of other projects
  - Professional experience
  - Education
  - About section with one real rectangular photograph
  - Contact section
  - Real project images and existing assets only; **no invented metrics or achievements**

---

## 5. Original DevOps Design (`/devops`)
- **Design Philosophy:** Authentic Linux / Sysadmin engineering documentation; terminal-inspired yet readable, static content, command-based headings, minimal `1px` borders, `2px` radius, **no fake terminal dashboards** and **no artificial command typing**.
- **Color System:**
  - Background: `#111412`
  - Primary text: `#D8DBD3`
  - Secondary text: `#98A096`
  - Accent: `#8FBF7A`
  - Warning: `#D9A54A`
  - Failure: `#E58473`
- **Typography:**
  - Font: `IBM Plex Mono`
  - Body size / line-height: `15px / 24px`
- **Command-Inspired Section Headings:**
  - `whoami`
  - `cat incidents/`
  - `systemctl status evalai`
  - `cat toolbox`
  - `git log --oneline`
  - `contact`
- **Incident Documentation (`cat incidents/`):**
  - Format: **Symptom → Cause → Fix → Lesson**
  - Specified topics (must be verified against actual code/experience before publishing):
    1. SMTP blocked on free hosting; moved to Resend.
    2. Serverless hosting environment lacking required binaries.
    3. OCR credentials stored and handled as a file.
- **Toolbox (`cat toolbox`):**
  - Categorized into: **Used in a project**, **Practised**, **Learning**
  - `AZ-900` shown as `"In Progress"` only if accurate
  - Status information must include a verifiable `"Last verified"` date

---

## 6. Original Suzu AI Specification
- **Concept:** Quiet reference desk about Ritik's professional work — **not** a generic floating chatbot.
- **Trigger & Layout:**
  - Text link: `"Ask Suzu"`
  - Keyboard shortcut: `/`
  - Desktop: `400px` side panel
  - Mobile: Full-screen sheet
  - **Prohibited:** Floating chat bubble, avatar, automatic opening
- **Behavior & Grounding:**
  - Plain-text answers with **source links**
  - Answers strictly from the verified shared portfolio content file
  - Must explicitly state when it does not know something
  - Required states: **Empty**, **Loading**, **Error**, **Rate-limit**
  - Preserve existing working server-side AI integration, security, and context handling

---

## 7. Strict Global Design Rules & Accessibility
- **Explicitly Prohibited:**
  - Gradients, glows, glassmorphism, floating decoration, card grids, pill badges, skill percentage bars, icon clutter, fake dashboards, typing animations, boot animations, scroll animations, stock images, AI-generated images, unnecessary shadows.
- **Spacing System (Allowed Values Only):** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128px`
- **Geometry:** Max width `1120px`, border radius `2px`, border `1px`, shadows `None`
- **Accessibility:** WCAG AA contrast, keyboard focus indicators, skip navigation link, minimum `44px` touch targets, `prefers-reduced-motion` support

---

## 8. Verified Facts Supplied in Original Specification
- **Name:** Ritik Tiwari
- **Education:** B.Tech IT, ABES Engineering College, `2023–2027`
- **Availability:** Open to `2027` graduate roles and internships
- **Email:** `drritik341@gmail.com`
- **GitHub:** `https://github.com/Arshiv341`
- **LinkedIn:** `https://linkedin.com/in/ritik-tiwari-it/`
- **EvalAI:** Handwritten answer-sheet evaluation platform (`React`, `Node.js`, `Express`, `MongoDB`, `Google Cloud Vision`, `Gemini`, `JWT`, `ExcelJS`); **team project**
- **Internship Info:** `MetalMarket.in` – Frontend Developer (sole frontend engineer); `Saiket Systems`
