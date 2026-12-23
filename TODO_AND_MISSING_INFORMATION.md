# TODO & Missing Information

This document lists every **conflict, unverified claim, or missing fact** discovered when comparing `ritiktiwari.netlify.app`, the attached DevOps resume PDF, and Claude's original specification. None of these should be guessed or invented.

---

## 1. Conflicting Facts Across Sources

| Topic | Source A (Existing Live Site `ritiktiwari.netlify.app`) | Source B (DevOps Resume PDF) | Source C (Claude Original Spec) | TODO / Action Needed |
| :--- | :--- | :--- | :--- | :--- |
| **Internship Company Name** | `Frontend Dev Intern — Saitech Systems` (also GitHub repo `SaiketInternship-`) | `Project Intern / Software Engineer Intern — ABES Engineering College (2026 – Present)` | `MetalMarket.in – Frontend Developer (sole frontend engineer)` and `Saiket Systems` | **TODO:** Confirm exact spelling (`Saitech Systems` vs `Saiket Systems`), dates, and whether `MetalMarket.in` was an internship, freelance, or academic/client project. |
| **EvalAI Role & Team** | `"Creator of EvalAI"` | `"Contributed to EvalAI... Worked with a queue-based bulk PDF evaluation workflow"` | `"It is a team project."` | **TODO:** Clarify your exact role on EvalAI (Creator / Lead / Backend / Frontend) and team size/context so both profiles and Suzu AI state it accurately. |
| **EvalAI "80%" Metric** | `"Reduced manual grading effort by 80%"` | Not mentioned on DevOps resume | `"Do not invent project metrics or achievements"` | **TODO:** Confirm whether `"80%"` is a verified measured result you want kept, or if it should be replaced with qualitative results. |
| **Availability Text** | `"Software Engineering / AI / Full Stack Internships"` | `"Entry-level DevOps / Cloud Operations candidate"` | `"Open to 2027 graduate roles and internships"` | **TODO:** Confirm unified availability wording for the shared content file. |

---

## 2. Missing Information Required for Original Spec

### A. DevOps Incident Documentation (`cat incidents/`)
The original spec lists three incident topics using the format **Symptom → Cause → Fix → Lesson**, but **none** of these details exist in the attached DevOps resume or `ritiktiwari.netlify.app`:
1. **TODO [Incident 1]:** *SMTP blocked on free hosting; moved to Resend.*
   - Missing: Which project? Exact Symptom, Root Cause, Fix, Lesson, and Date.
2. **TODO [Incident 2]:** *Serverless hosting environment lacking required binaries.*
   - Missing: Which binary (e.g., `pdftoppm`/`poppler`/OCR/Python tool) and which host (Vercel/Render/Netlify)? Exact Symptom, Cause, Fix, Lesson, and Date.
3. **TODO [Incident 3]:** *OCR credentials stored and handled as a file.*
   - Missing: Google Cloud Vision JSON key handling on Render/Vercel/Docker — exact Symptom, Cause, Fix, Lesson, and Date.

### B. DevOps Toolbox & Verification Metadata (`cat toolbox`)
- **TODO [Toolbox Categorization]:** Confirm exact split of tools into **Used in a project**, **Practised**, and **Learning**.
- **TODO [AZ-900 Status]:** `AZ-900` does **not** appear on your attached DevOps resume. Confirm whether `AZ-900` is currently `"In Progress"` or should be omitted.
- **TODO [Last Verified Date]:** Provide the exact `"Last verified"` date to display on `/devops`.

### C. Software Developer Case Studies & Assets
- **TODO [MetalMarket.in Screenshot]:** Currently no screenshot exists in `public/` (`ritiktiwari.netlify.app` had no `<img>` for it). Provide a real screenshot or confirm text-only case study.
- **TODO [ABES Java Code Editor Screenshot]:** Currently no screenshot exists in `public/`. Provide a real screenshot or confirm text-only case study.
- **TODO [EvalAI Problem / Decision / Result Copy]:** Confirm the exact Problem, Engineering Decision, and Result paragraphs for `/work/evalai` (including `ExcelJS` usage, which is in Claude's spec and on the DevOps resume as "Excel reports").
- **TODO [DevOps Resume PDF]:** `public/Ritik_Tiwari_DevOps_Resume.pdf` is currently a generated plain-text PDF (`3,597` bytes) matching your attached resume text. Confirm if you want to keep it or supply your original formatted PDF file.

### D. Architecture & Forms Decision
- **TODO [Framework Choice]:** Confirm **Option A** (refactor current React/Vite app to plain CSS + exact routes/design) vs. **Option B** (migrate to Astro static).
- **TODO [Netlify Forms]:** Confirm whether contact forms should submit via **Netlify Forms** (`data-netlify="true"`) or keep `mailto:`, and whether you want both `/software-developer` (redirected to `/`) and `/` supported.
