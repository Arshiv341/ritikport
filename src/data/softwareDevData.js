export const softwareDevData = {
  role: 'Software Developer',
  navBrand: 'ER.RITIK',
  hero: {
    badge: 'Creator of EvalAI',
    status: 'SYSTEM → ONLINE',
    greeting: "Hi, I'm Ritik Tiwari",
    rolePills: ['Full Stack Developer', 'AI Engineer'],
    bio: 'I design and build production-grade AI applications using OCR, LLMs, scalable backend architectures and modern full-stack technologies.',
    subTagline: 'Creator of EvalAI – AI Powered Handwritten Answer Sheet Evaluation Platform.',
    resumeUrl: '/Ritik_Tiwari_Software_Developer_Resume.pdf',
    resumeFileName: 'Ritik_Tiwari_Software_Developer_Resume.pdf',
  },
  about: {
    bio: 'I am a 4th-year B.Tech IT student at ABES Engineering College, specializing as a Full Stack Developer and AI Engineer. Driven by a passion for building robust, production-grade software, my expertise lies in designing scalable backend systems and integrating cutting-edge OCR and LLM pipelines. I build intelligent applications that bridge the gap between complex AI capabilities and intuitive, high-performance web experiences.',
    availability: 'Currently Open For: Software Engineering / AI / Full Stack Internships',
    education: [
      'B.Tech (IT) — ABES Engineering College (4th Year)',
      '12th — UP Board | 10th — UP Board',
    ],
    highlights: [
      {
        title: 'Frontend Dev Intern — Saitech Systems',
        bullets: [
          'Built responsive React interfaces integrated with REST APIs while improving UI performance and maintainability.',
          'Optimized component lifecycles to reduce render overhead and layout shifts.',
          'Developed structured web forms with client-side validation using state management tools.',
        ],
      },
      {
        title: 'Creator — EvalAI',
        bullets: [
          'Engineered an automated handwritten evaluation system combining Gemini 1.5 Pro and Google Vision OCR.',
          'Established asynchronous queue processing for batch uploads, preventing request timeouts.',
          'Modeled MongoDB schemas and secured backend router endpoints using JWT validation.',
        ],
      },
    ],
  },
  skills: [
    {
      index: '01',
      category: 'Artificial Intelligence',
      items: [
        'Gemini API',
        'Google Cloud Vision OCR',
        'Prompt Engineering',
        'OpenCV',
        'AI Workflow Automation',
      ],
    },
    {
      index: '02',
      category: 'Full-Stack Development',
      items: [
        'React.js',
        'HTML5 / CSS3',
        'JavaScript (ES6+)',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'REST APIs',
      ],
    },
    {
      index: '03',
      category: 'Database & Deployment',
      items: ['MongoDB', 'MySQL', 'Render', 'Netlify', 'Docker (Learning)'],
    },
    {
      index: '04',
      category: 'Languages',
      items: ['Java', 'Python', 'C++'],
    },
    {
      index: '05',
      category: 'Development Tools',
      items: ['Git & GitHub', 'VS Code', 'IntelliJ IDEA', 'Linux Shell', 'Postman'],
    },
    {
      index: '06',
      category: 'CS Fundamentals',
      items: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Computer Networks',
      ],
    },
  ],
  currentFocus: {
    intro:
      'Actively studying systems architecture and cloud orchestrations to deploy high-scale, fault-tolerant software products.',
    items: [
      { name: 'Docker', detail: 'Containerization & Services' },
      { name: 'Redis', detail: 'In-Memory Cache & Queues' },
      { name: 'System Design', detail: 'Scalability & Microservices' },
      { name: 'AWS', detail: 'Cloud Infrastructure' },
      { name: 'Kubernetes', detail: 'Container Orchestration' },
    ],
  },
  featuredProject: {
    id: 'evalai',
    title: 'EvalAI',
    tagline: 'AI-Powered Handwritten Answer Sheet Evaluation Platform',
    overview:
      'AI-powered platform that evaluates handwritten answer sheets using Google Vision OCR and Gemini AI, automatically generating marks, AI feedback, Excel reports, and analytics dashboards.',
    pipeline: [
      'Upload PDFs',
      'Vision OCR',
      'Gemini AI',
      'Queue Processing',
      'MongoDB',
      'Dashboard',
    ],
    impact:
      'Reduced manual grading effort by 80% while providing fast, consistent AI evaluation with detailed analytics and automated Excel reports.',
    features: [
      'Bulk Evaluation',
      'Google Vision OCR',
      'Gemini AI',
      'JWT Authentication',
      'Queue Processing',
      'Excel Reports',
      'Analytics Dashboard',
      'Responsive UI',
    ],
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Google Vision OCR',
      'Gemini AI',
      'JWT',
      'Queue Processing',
      'Excel API',
      'Analytics',
      'Render',
      'Netlify',
    ],
    githubUrl: 'https://github.com/Arshiv341',
    liveUrl: 'https://home.evalai.dev/',
    image: '/evalai_preview.png',
    caption: 'SYSTEM VISUALIZER • PRODUCTION ACTIVE',
  },
  projects: [
    {
      code: 'PROJECT_002',
      category: 'Web Platform',
      title: 'NSFurnitures',
      projectType: 'Business & Service Web Platform',
      problemSolved:
        'Custom sofa studio and upholstery workshop in Noida & Delhi NCR featuring an interactive Before/After restoration slider, service catalog, FAQ, and quote inquiry flows.',
      role: 'Developer',
      technologies: ['HTML5', 'Custom CSS', 'JavaScript', 'JSON-LD SEO', 'Netlify'],
      liveUrl: 'https://nsfurnitures.in',
      githubUrl: null,
    },
    {
      code: 'PROJECT_003',
      category: 'System App',
      title: 'ABES Java Code Editor',
      projectType: 'Desktop IDE Development',
      problemSolved:
        'High resource utilization and slow launch cycles of large IDEs for introductory developers.',
      role: 'Lead System Architect',
      technologies: ['Java', 'JavaFX', 'Tomcat Integration'],
      liveUrl: null,
      githubUrl: 'https://github.com/Arshiv341/ABES-java-code-editor',
    },
    {
      code: 'PROJECT_004',
      category: 'Web Platform',
      title: 'Arshiv World',
      projectType: 'Counselling & Mentoring Site',
      problemSolved:
        'Scrambled, non-indexed state counseling details causing high student drop-out rates.',
      role: 'Frontend Developer',
      technologies: ['HTML5 / CSS3', 'JavaScript', 'EmailJS'],
      liveUrl: 'https://arshivworld.site/',
      githubUrl: 'https://github.com/Arshiv341/arshiv-world',
    },
    {
      code: 'PROJECT_005',
      category: 'AI Tool',
      title: 'Resume ATS Checker',
      projectType: 'Recruiting Technology',
      problemSolved:
        'Candidates failing automated filter sweeps due to minor formatting discrepancies.',
      role: 'Creator',
      technologies: ['JavaScript', 'OpenAI API', 'Tailwind'],
      liveUrl: null,
      githubUrl: 'https://github.com/Arshiv341/ResumeChecker',
    },
    {
      code: 'PROJECT_006',
      category: 'Portfolio',
      title: 'Personal Portfolio',
      projectType: 'Personal Branding',
      problemSolved:
        'Recruiter fatigue from looking at static paper PDF resumes with no visual engineering evidence.',
      role: 'Designer & Developer',
      technologies: ['HTML5 / CSS', 'JavaScript', 'Tailwind'],
      liveUrl: 'https://ritiktiwari.netlify.app',
      githubUrl: 'https://github.com/Arshiv341',
    },
    {
      code: 'PROJECT_007',
      category: 'API Tool',
      title: 'Image Uploader',
      projectType: 'API Utility integration',
      problemSolved:
        'Complicated, slow CDN generation for forum posts and markdown document rendering.',
      role: 'Developer',
      technologies: ['HTML5', 'JavaScript', 'ImgBB API'],
      liveUrl: 'https://imgseurl.netlify.app/',
      githubUrl: 'https://github.com/Arshiv341/Image-To-URL',
    },
    {
      code: 'PROJECT_008',
      category: 'UI Element',
      title: 'Price Range Slider',
      projectType: 'UI/UX Component',
      problemSolved: 'Jittery, non-fluid slider range values in product search directories.',
      role: 'UI Developer',
      technologies: ['HTML5', 'CSS Grid', 'JavaScript'],
      liveUrl: null,
      githubUrl: 'https://github.com/Arshiv341/Price-Slider',
    },
    {
      code: 'PROJECT_009',
      category: 'App Utility',
      title: 'To-Do List App',
      projectType: 'Basic Task Utility',
      problemSolved: 'Simple task scheduling without browser tab lifecycle data persistence.',
      role: 'Intern Developer',
      technologies: ['HTML5 / CSS', 'JavaScript', 'Local Storage'],
      liveUrl: null,
      githubUrl: 'https://github.com/Arshiv341/SaiketInternship-',
    },
    {
      code: 'PROJECT_010',
      category: 'App Utility',
      title: 'Quiz Application',
      projectType: 'Interactive Quiz App',
      problemSolved: 'Complex timer-based questionnaire orchestration with state validation.',
      role: 'Intern Developer',
      technologies: ['JavaScript', 'DOM Controls', 'Timer API'],
      liveUrl: null,
      githubUrl: 'https://github.com/Arshiv341/SaiketInternship-',
    },
  ],
  journey: [
    {
      period: '2023',
      title: 'Started Web Development',
      description:
        'Mastered semantic HTML5 layouts, styled responsive grids with CSS3, and explored client logic using Vanilla JavaScript.',
    },
    {
      period: 'LATE 2023 - EARLY 2024',
      title: 'Frontend Engineering & React',
      description:
        'Transitioned to state management frameworks. Built dynamic user dashboards, single-page application routers, and custom Hooks in React.js.',
    },
    {
      period: 'MID 2024',
      title: 'Node.js, Express & MongoDB',
      description:
        'Expanded into backend software engineering. Built REST APIs, handled database modelling with MongoDB, and designed user sessions with JWT auth.',
    },
    {
      period: '2025 - 2026',
      title: 'AI + OCR Systems & EvalAI',
      description:
        'Engineered specialized OCR workflows utilizing Google Cloud Vision and Gemini API. Conceived, designed, and deployed EvalAI to automate exam evaluation.',
    },
    {
      period: 'CURRENT',
      title: 'Building Production AI Applications',
      description:
        'Optimizing scalable full-stack servers, refining LLM system prompts, and designing automated enterprise pipelines.',
    },
  ],
  achievements: [
    {
      index: '01',
      tag: 'PROFESSIONAL',
      title: 'Frontend Developer Intern',
      description:
        'Saitech Systems — Developed and optimized user-facing responsive React interfaces and integrated REST APIs.',
      meta: 'Status: Verified',
    },
    {
      index: '02',
      tag: 'INNOVATION',
      title: 'Creator of EvalAI',
      description:
        'Designed and deployed the AI + OCR answersheet evaluation software, speeding up manual grading by 80%.',
      meta: 'Status: Deployed',
    },
    {
      index: '03',
      tag: 'CREDENTIAL',
      title: 'Cisco Certification',
      description:
        'Credentialed in core networking protocols, routing systems, and secure infrastructure configurations.',
      meta: 'Authority: Cisco Academy',
    },
    {
      index: '04',
      tag: 'CREDENTIAL',
      title: 'ISRO Certification',
      description:
        'Completed space technology training, remote sensing applications, and high-performance mapping systems.',
      meta: 'Authority: ISRO (IIRS)',
    },
    {
      index: '05',
      tag: 'CREDENTIAL',
      title: 'Infosys Certification',
      description:
        'Certified in enterprise systems development, databases, and Object-Oriented Programming principles.',
      meta: 'Authority: Infosys Springboard',
    },
  ],
  contact: {
    heading: 'Get in touch',
    subheading:
      'For internships, collaborations or hiring, drop a message — I reply within 48 hours.',
    openFor:
      'Currently Open For: Software Engineering Internship | AI Internship | Full Stack Internship',
  },
};
