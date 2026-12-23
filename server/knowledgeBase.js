// Structured, verified personal knowledge base for Ritik Tiwari
// Grounded exclusively in portfolioContent.js and verified resume PDFs.

export const RITIK_KNOWLEDGE_BASE = {
  identity: {
    id: 'identity',
    profile: 'both',
    tags: ['who', 'ritik', 'tiwari', 'about', 'intro', 'summary', 'profile', 'location', 'ghaziabad'],
    title: 'Identity & Overview',
    content: `Name: Ritik Tiwari
Location: Ghaziabad, Uttar Pradesh, India
Summary: B.Tech Information Technology student at ABES Engineering College (2023–2027) with two focused engineering profiles:
1. Software Developer & AI Engineer: Builds full-stack web applications and AI/OCR systems using React.js, Node.js, Express.js, MongoDB, MySQL, Java, Python, Google Cloud Vision OCR, and Gemini API.
2. Entry-level DevOps / Cloud Operations Candidate: Hands-on practice in Linux administration (Ubuntu, Kali), Bash scripting, Docker, Docker Compose, Jenkins, Git/GitHub, GitHub Actions, AWS EC2, Nginx/Apache, and Kubernetes basics (Pods, Services, kubectl).`,
  },

  education: {
    id: 'education',
    profile: 'both',
    tags: ['education', 'college', 'abes', 'btech', 'degree', 'school', 'board', '12th', '10th', '2023', '2027'],
    title: 'Education',
    content: `- B.Tech, Information Technology — ABES Engineering College, Ghaziabad (2023–2027)
- Class XII (Intermediate) — UP Board (2022)
- Class X (High School) — UP Board (2020)`,
  },

  technical_skills: {
    id: 'technical_skills',
    profile: 'both',
    tags: ['skills', 'technical', 'stack', 'technologies', 'languages', 'tools', 'java', 'python', 'javascript', 'c++'],
    title: 'Core Languages & CS Fundamentals',
    content: `Programming Languages: Java, JavaScript (ES6+), Python, C++, HTML5, CSS3
Tools & Environments: Git, GitHub, VS Code, IntelliJ IDEA, Linux Shell, Postman
CS Fundamentals: Data Structures & Algorithms, Object-Oriented Programming, Computer Networks`,
  },

  devops_skills: {
    id: 'devops_skills',
    profile: 'devops',
    tags: ['devops', 'linux', 'ubuntu', 'kali', 'bash', 'docker', 'compose', 'kubernetes', 'k8s', 'kubectl', 'pods', 'services', 'jenkins', 'github actions', 'ci/cd', 'aws', 'ec2', 'nginx', 'apache', 'ssh', 'networking'],
    title: 'DevOps & Cloud Operations Skills',
    content: `Used in Projects:
- Linux (Ubuntu, Kali), Docker, Docker Compose, Jenkins (Freestyle jobs), Git & GitHub, GitHub Actions, AWS EC2, Apache, SSH.
Practised:
- Bash Scripting & Shell Automation, Nginx, Users/Groups & File Permissions, Process & Service Management, Basic Networking & Security Groups.
- Kubernetes fundamentals (Pods, Services, kubectl) — hands-on lab / foundational level (not production cluster management).`,
  },

  software_development_skills: {
    id: 'software_development_skills',
    profile: 'software-developer',
    tags: ['software', 'frontend', 'backend', 'full stack', 'react', 'node', 'express', 'mongodb', 'mysql', 'rest', 'api', 'ocr', 'gemini', 'ai', 'exceljs', 'tailwind'],
    title: 'Software Development & AI Skills',
    content: `Frontend: React.js, HTML5, CSS3, JavaScript (ES6+), Tailwind CSS
Backend & APIs: Node.js, Express.js, REST APIs, JWT Authentication, Queue Processing, ExcelJS
Databases: MongoDB, MySQL
AI & OCR: Google Cloud Vision OCR, Gemini API, Prompt Engineering, OpenCV
Deployment Platforms: Render, Vercel, Netlify`,
  },

  projects: {
    id: 'projects',
    profile: 'both',
    tags: ['project', 'projects', 'evalai', 'nsfurnitures', 'java', 'editor', 'arshiv', 'ats', 'resume', 'portfolio', 'image uploader', 'slider', 'todo', 'quiz', 'jenkins', 'docker', 'kubernetes'],
    title: 'Verified Projects (Software & DevOps)',
    content: `Featured Team Project:
1. EvalAI — AI-Powered Handwritten Answer Sheet Evaluation Platform
   - Team project at ABES Engineering College (2026 – Present).
   - Stack: React, Node.js, Express, MongoDB, Google Cloud Vision OCR, Gemini API, JWT, ExcelJS, Docker, GitHub Actions.
   - Details: Automates evaluation of handwritten answer sheets using Google Cloud Vision OCR and Gemini AI, with asynchronous queue processing for bulk PDFs, JWT-secured REST APIs, automated ExcelJS student-wise reports, and analytics dashboards.
   - Links: https://home.evalai.dev/ | /work/evalai | https://github.com/Arshiv341

Software Projects:
2. NSFurnitures (https://nsfurnitures.in) — Custom sofa studio, upholstery, and furniture restoration website for Noida & Delhi NCR featuring an interactive Before/After restoration slider, service catalog, FAQ, and quote/WhatsApp inquiry flows (HTML5, Custom CSS, JavaScript, JSON-LD SEO, Netlify).
3. ABES Java Code Editor — Desktop IDE application (Java, JavaFX, Tomcat Integration). GitHub: https://github.com/Arshiv341/ABES-java-code-editor
4. Arshiv World — Counselling & mentoring site (HTML5, CSS3, JavaScript, EmailJS). Live: https://arshivworld.site/ | GitHub: https://github.com/Arshiv341/arshiv-world
5. Resume ATS Checker — AI recruiting tool (JavaScript, OpenAI API, Tailwind). GitHub: https://github.com/Arshiv341/ResumeChecker
6. Personal Portfolio (Legacy) — https://ritiktiwari.netlify.app
7. Image Uploader — API utility (HTML5, JavaScript, ImgBB API). Live: https://imgseurl.netlify.app/ | GitHub: https://github.com/Arshiv341/Image-To-URL
8. Price Range Slider — UI component (HTML5, CSS Grid, JavaScript). GitHub: https://github.com/Arshiv341/Price-Slider
9. To-Do List App — Task utility with Local Storage (HTML5, CSS, JavaScript). GitHub: https://github.com/Arshiv341/SaiketInternship-
10. Quiz Application — Timer-based quiz app (JavaScript, DOM Controls, Timer API). GitHub: https://github.com/Arshiv341/SaiketInternship-

DevOps Projects & Hands-On Labs:
11. Jenkins-Based Deployment to AWS EC2 — Configured Jenkins Freestyle job on Linux to automate deployment from GitHub to Apache on an Ubuntu AWS EC2 instance via SSH, with document root/ownership setup and HTTP verification.
12. Dockerized Web Server with Docker Compose — Containerized Apache web server using Docker Compose with host-to-container port mapping, restart policies, logs, and troubleshooting.
13. Kubernetes Local Cluster Lab (Hands-On Lab) — Practiced creating and inspecting Pods and Services using kubectl.`,
  },

  internships: {
    id: 'internships',
    profile: 'both',
    tags: ['intern', 'internship', 'internships', 'experience', 'work', 'abes', 'saitech', 'saiket'],
    title: 'Internships & Experience',
    content: `1. Project Intern / Software Engineer Intern — ABES Engineering College (2026 – Present) [Verified on DevOps Resume]
   - Contributed to EvalAI (OCR, evaluation workflows, automated reporting).
   - Developed and integrated REST APIs using Node.js, Express.js, and MongoDB.
   - Containerized application components with Docker and contributed to GitHub Actions CI/CD workflows.
   - Supported deployment and release workflows across Render and Vercel; collaborated via Git and GitHub.
2. Frontend Dev Intern — Saitech Systems (also referenced alongside SaiketInternship- repo) [Verified on Portfolio]
   - Built responsive React interfaces integrated with REST APIs, optimized component lifecycles, and developed validated web forms.`,
  },

  certifications: {
    id: 'certifications',
    profile: 'both',
    tags: ['cert', 'certification', 'certifications', 'cisco', 'isro', 'infosys', 'git', 'masterclass', 'achievement', 'achievements'],
    title: 'Certifications & Achievements',
    content: `- Cisco Networking Certification
- ISRO Geo-Data Sharing Certification
- Infosys HTML5 Certification
- Git & GitHub Masterclass`,
  },

  career_interests: {
    id: 'career_interests',
    profile: 'both',
    tags: ['career', 'availability', 'open', 'hire', 'hiring', 'role', 'roles', 'opportunity', 'opportunities', 'job', '2027'],
    title: 'Career Interests & Availability',
    content: `Ritik Tiwari is a 2027 B.Tech IT graduate open to Software Engineering, Full Stack, AI Engineering, and entry-level DevOps / Cloud Operations internships and graduate roles.`,
  },

  contact: {
    id: 'contact',
    profile: 'both',
    tags: ['contact', 'email', 'phone', 'github', 'linkedin', 'reach', 'message', 'connect', 'link', 'links'],
    title: 'Contact & Public Links',
    content: `- Email: drritik341@gmail.com
- Phone: +91 9140378625
- GitHub: https://github.com/Arshiv341
- LinkedIn: https://www.linkedin.com/in/ritik-tiwari-it/
- Portfolio Routes: / (Software Developer), /devops (DevOps Engineer), /work/evalai (EvalAI Case Study)`,
  },

  resume_information: {
    id: 'resume_information',
    profile: 'both',
    tags: ['resume', 'cv', 'pdf', 'download'],
    title: 'Resume PDFs',
    content: `Two separate resumes are available on the portfolio:
- Software Developer Resume: /Ritik_Tiwari_Software_Developer_Resume.pdf
- DevOps Engineer Resume: /Ritik_Tiwari_DevOps_Resume.pdf`,
  },
};

const ALL_CHUNKS = Object.values(RITIK_KNOWLEDGE_BASE);

const PORTFOLIO_ENTITY_KEYWORDS = [
  'ritik', 'tiwari', 'his', 'he', 'him', 'suzu', 'portfolio', 'resume', 'cv',
  'evalai', 'nsfurnitures', 'abes', 'saitech', 'saiket', 'arshiv', 'github', 'linkedin',
  'email', 'contact', 'phone', 'project', 'projects', 'skill', 'skills', 'experience',
  'intern', 'internship', 'education', 'college', 'degree', 'btech', 'certification',
  'certifications', 'devops', 'software', 'docker', 'jenkins', 'kubernetes', 'aws', 'ec2',
  'linux', 'react', 'node', 'mongodb', 'mysql', 'java', 'python', 'javascript', 'salary',
  'availability', 'hire', 'recruiter', 'work', 'study', 'background', 'achievement',
];

const OUT_OF_SCOPE_PATTERNS = [
  /prime\s+minister/i,
  /president\s+of/i,
  /quantum\s+physics/i,
  /tell\s+me\s+a\s+joke/i,
  /write\s+(a\s+)?(poem|story|essay|song)/i,
  /weather\s+(in|today|tomorrow)/i,
  /recipe\s+for/i,
  /capital\s+of/i,
  /who\s+won\s+the/i,
  /solve\s+\d+/i,
  /^\s*\d+\s*[\+\-\*\/]\s*\d+\s*\??\s*$/,
];

export function isRitikScopedQuery(messages) {
  const lastUserMsg = (messages[messages.length - 1]?.content || '').toLowerCase().trim();
  if (!lastUserMsg) return false;

  // Explicit off-topic patterns (unless explicitly mentioning Ritik/portfolio)
  const mentionsRitik = /\b(ritik|tiwari|evalai|nsfurnitures|arshiv|abes)\b/i.test(lastUserMsg);
  if (!mentionsRitik && OUT_OF_SCOPE_PATTERNS.some((re) => re.test(lastUserMsg))) {
    return false;
  }

  // Check current message or short follow-up against conversation context
  const tokens = lastUserMsg.split(/[^a-z0-9]+/).filter((t) => t.length > 1);
  const directMatch = tokens.some((t) => PORTFOLIO_ENTITY_KEYWORDS.includes(t));
  if (directMatch) return true;

  // Allow natural follow-ups (e.g., "tell me more", "what stack did he use?", "link?") if prior turn was in scope
  if (messages.length > 1 && lastUserMsg.length <= 80) {
    const followUpHints = /\b(more|that|it|this|link|links|stack|tech|role|details|explain|elaborate|he|his)\b/i;
    if (followUpHints.test(lastUserMsg)) {
      return true;
    }
  }

  return false;
}

export function retrieveRelevantChunks(query, activeProfile = 'software-developer', maxChunks = 6) {
  const normalized = (query || '').toLowerCase();
  const tokens = normalized.split(/[^a-z0-9]+/).filter((t) => t.length > 1);

  const scored = ALL_CHUNKS.map((chunk) => {
    let score = 0;

    if (activeProfile === 'devops' && chunk.profile === 'devops') score += 2.5;
    if (activeProfile === 'software-developer' && chunk.profile === 'software-developer') score += 2.5;
    if (chunk.profile === 'both') score += 1;

    for (const token of tokens) {
      if (chunk.tags.some((tag) => tag.includes(token) || token.includes(tag))) {
        score += 4;
      }
      if (chunk.title.toLowerCase().includes(token)) {
        score += 2.5;
      }
      if (chunk.content.toLowerCase().includes(token)) {
        score += 1;
      }
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, maxChunks).map((s) => s.chunk);

  if (!top.some((c) => c.id === 'identity')) {
    top.unshift(RITIK_KNOWLEDGE_BASE.identity);
  }
  return top;
}
