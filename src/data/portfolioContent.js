// Single Shared Source of Truth for Portfolio UI & Suzu AI
// Unresolved details from TODO_AND_MISSING_INFORMATION.md are explicitly marked with TODO.

export const portfolioContent = {
  person: {
    name: 'Ritik Tiwari',
    location: 'Ghaziabad, Uttar Pradesh, India',
    shortLocation: 'Ghaziabad, India',
    email: 'drritik341@gmail.com',
    phone: '+91 9140378625',
    github: 'https://github.com/Arshiv341',
    linkedin: 'https://www.linkedin.com/in/ritik-tiwari-it/',
    portraitUrl: '/image.png',
    availability:
      'Open to 2027 graduate roles and internships (TODO: Confirm unified Software / DevOps wording).',
    education: [
      {
        degree: 'B.Tech, Information Technology',
        institution: 'ABES Engineering College, Ghaziabad',
        period: '2023–2027',
      },
      { degree: 'Class XII (Intermediate)', institution: 'UP Board', period: '2022' },
      { degree: 'Class X (High School)', institution: 'UP Board', period: '2020' },
    ],
    certifications: [
      { name: 'Cisco Networking Certification', issuer: 'Cisco' },
      { name: 'ISRO Geo-Data Sharing Certification', issuer: 'ISRO' },
      { name: 'Infosys HTML5 Certification', issuer: 'Infosys' },
      { name: 'Git & GitHub Masterclass', issuer: 'Masterclass' },
    ],
  },

  resumes: {
    softwareDeveloper: '/Ritik_Tiwari_Software_Developer_Resume.pdf',
    devops: '/Ritik_Tiwari_DevOps_Resume.pdf',
  },

  softwareDeveloper: {
    heroHeadline:
      'I build web applications that turn slow, manual work into something people can finish.',
    aboutBio:
      'I am a B.Tech Information Technology student at ABES Engineering College (2023–2027), building full-stack web applications and AI-assisted workflows using React, Node.js, Express, MongoDB, and OCR/LLM APIs.',
    evalai: {
      title: 'EvalAI',
      tagline: 'AI-Powered Handwritten Answer Sheet Evaluation Platform',
      screenshot: '/evalai_preview.png',
      liveUrl: 'https://home.evalai.dev/',
      githubUrl: 'https://github.com/Arshiv341',
      isTeamProject: true,
      teamNote: 'Team project at ABES Engineering College (2026 – Present).',
      technologies: [
        'React',
        'Node.js',
        'Express',
        'MongoDB',
        'Google Cloud Vision',
        'Gemini',
        'JWT',
        'ExcelJS',
        'Docker',
        'GitHub Actions',
      ],
      problem:
        'Manual evaluation of handwritten answer sheets is repetitive, slow, and difficult to aggregate into structured student-wise feedback and marks reports.',
      decision:
        'Built a multi-user web platform pairing Google Cloud Vision OCR for text extraction with Gemini AI for evaluation, backed by asynchronous queue processing, JWT-secured Express/MongoDB REST APIs, and automated ExcelJS report generation.',
      result:
        'Deployed live at home.evalai.dev with automated Excel reports and analytics dashboards. TODO: Verify whether the "80% manual grading effort reduction" metric from ritiktiwari.netlify.app should be retained.',
      challenges: [
        'Handling bulk PDF uploads without HTTP request timeouts using asynchronous queue processing.',
        'Improving PDF image-extraction and OCR pipeline accuracy for handwritten scripts.',
        'Containerizing components with Docker and automating builds via GitHub Actions.',
      ],
    },
    secondaryCaseStudies: [
      {
        id: 'nsfurnitures',
        title: 'NSFurnitures',
        domain: 'nsfurnitures.in',
        projectType: 'Business & Service Web Platform',
        role: 'TODO: Confirm exact role/contribution on nsfurnitures.in',
        problem:
          'Custom sofa studio and upholstery workshop in Noida & Delhi NCR needing a fast, local-SEO web presence with an interactive Before/After restoration slider, service catalog, FAQ, and direct WhatsApp/quote inquiry flows.',
        technologies: ['HTML5', 'Custom CSS', 'JavaScript', 'JSON-LD SEO', 'Netlify'],
        liveUrl: 'https://nsfurnitures.in',
        githubUrl: null,
        screenshot: '/nsfurnitures_preview.png',
      },
      {
        id: 'java-code-editor',
        title: 'ABES Java Code Editor',
        domain: 'github.com/Arshiv341',
        projectType: 'Desktop IDE Application',
        role: 'Lead System Architect',
        problem:
          'High resource utilization and slow launch cycles of large IDEs for introductory Java developers.',
        technologies: ['Java', 'JavaFX', 'Tomcat Integration'],
        liveUrl: null,
        githubUrl: 'https://github.com/Arshiv341/ABES-java-code-editor',
        screenshot: null, // TODO: Supply real screenshot if available
      },
    ],
    otherProjectsIndex: [
      {
        title: 'Arshiv World',
        type: 'Counselling & Mentoring Site',
        description: 'Indexed state counseling details to reduce student drop-out rates.',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'EmailJS'],
        liveUrl: 'https://arshivworld.site/',
        githubUrl: 'https://github.com/Arshiv341/arshiv-world',
      },
      {
        title: 'Resume ATS Checker',
        type: 'AI Recruiting Tool',
        description: 'Checks resume formatting discrepancies against automated ATS filters.',
        technologies: ['JavaScript', 'OpenAI API', 'Tailwind'],
        liveUrl: null,
        githubUrl: 'https://github.com/Arshiv341/ResumeChecker',
      },
      {
        title: 'Personal Portfolio (Legacy)',
        type: 'Personal Branding',
        description: 'Previous dark-themed portfolio showcasing engineering projects.',
        technologies: ['HTML5', 'CSS', 'JavaScript', 'Tailwind'],
        liveUrl: 'https://ritiktiwari.netlify.app',
        githubUrl: 'https://github.com/Arshiv341',
      },
      {
        title: 'Image Uploader',
        type: 'API Utility',
        description: 'Generates direct CDN image URLs for forum posts and markdown documents.',
        technologies: ['HTML5', 'JavaScript', 'ImgBB API'],
        liveUrl: 'https://imgseurl.netlify.app/',
        githubUrl: 'https://github.com/Arshiv341/Image-To-URL',
      },
      {
        title: 'Price Range Slider',
        type: 'UI Component',
        description: 'Smooth dual-thumb range slider for product search directories.',
        technologies: ['HTML5', 'CSS Grid', 'JavaScript'],
        liveUrl: null,
        githubUrl: 'https://github.com/Arshiv341/Price-Slider',
      },
      {
        title: 'To-Do List App',
        type: 'Task Utility',
        description: 'Task scheduling utility with browser Local Storage persistence.',
        technologies: ['HTML5', 'CSS', 'JavaScript', 'Local Storage'],
        liveUrl: null,
        githubUrl: 'https://github.com/Arshiv341/SaiketInternship-',
      },
      {
        title: 'Quiz Application',
        type: 'Interactive Quiz App',
        description: 'Timer-based questionnaire with client-side state validation.',
        technologies: ['JavaScript', 'DOM Controls', 'Timer API'],
        liveUrl: null,
        githubUrl: 'https://github.com/Arshiv341/SaiketInternship-',
      },
    ],
    experience: [
      {
        role: 'Project Intern / Software Engineer Intern',
        organization: 'ABES Engineering College',
        period: '2026 – Present',
        bullets: [
          'Contributed to EvalAI, an AI-powered handwritten answer-sheet evaluation platform, working on OCR, evaluation workflows, and automated reporting.',
          'Developed and integrated REST APIs using Node.js, Express.js, and MongoDB for multi-user evaluation workflows.',
          'Containerized application components with Docker and contributed to GitHub Actions CI/CD workflows.',
          'Supported deployment and release workflows across Render and Vercel; collaborated through Git and GitHub.',
        ],
      },
      {
        role: 'Frontend Dev Intern',
        organization: 'Saitech Systems (TODO: Reconcile Saitech Systems vs Saiket Systems)',
        period: 'TODO: Confirm dates',
        bullets: [
          'Built responsive React interfaces integrated with REST APIs while improving UI performance and maintainability.',
          'Optimized component lifecycles to reduce render overhead and layout shifts.',
          'Developed structured web forms with client-side validation using state management tools.',
        ],
      },
    ],
  },

  devops: {
    summary:
      'Entry-level DevOps / Cloud Operations candidate and B.Tech Information Technology student (2023–2027) with hands-on practice in Linux administration, Bash scripting, Docker, Docker Compose, Jenkins, Git/GitHub, GitHub Actions, and AWS EC2.',
    lastVerified: 'TODO: Provide verifiable Last verified date',
    az900Status: 'TODO: Confirm if AZ-900 is In Progress or omit',
    incidents: [
      {
        id: 'smtp-resend',
        title: 'SMTP blocked on free hosting; moved to Resend',
        symptom: 'TODO: Verify Symptom from actual project deployment.',
        cause: 'TODO: Verify Root Cause.',
        fix: 'TODO: Verify Fix (migration to Resend).',
        lesson: 'TODO: Verify Lesson learned.',
      },
      {
        id: 'serverless-binaries',
        title: 'Serverless hosting environment lacking required binaries',
        symptom: 'TODO: Verify Symptom (which binary & host).',
        cause: 'TODO: Verify Root Cause.',
        fix: 'TODO: Verify Fix.',
        lesson: 'TODO: Verify Lesson learned.',
      },
      {
        id: 'ocr-credentials',
        title: 'OCR credentials stored and handled as a file',
        symptom: 'TODO: Verify Symptom.',
        cause: 'TODO: Verify Root Cause.',
        fix: 'TODO: Verify Fix.',
        lesson: 'TODO: Verify Lesson learned.',
      },
    ],
    evalaiStatus: {
      serviceName: 'evalai.service',
      state: 'active (deployed)',
      liveUrl: 'https://home.evalai.dev/',
      stack: 'Docker, GitHub Actions, Node.js, Express, React, MongoDB, Render, Vercel/Netlify',
      notes: [
        'Containerized application components with Docker and contributed to GitHub Actions CI/CD workflows.',
        'Queue-based bulk PDF evaluation workflow with JWT-secured REST APIs.',
      ],
    },
    toolbox: {
      usedInProject: [
        'Linux (Ubuntu, Kali)',
        'Docker',
        'Docker Compose',
        'Jenkins (Freestyle jobs)',
        'Git & GitHub',
        'GitHub Actions',
        'AWS EC2',
        'Apache',
        'SSH',
      ],
      practised: [
        'Bash Scripting & Shell Automation',
        'Nginx',
        'Users/Groups & File Permissions',
        'Process & Service Management',
        'Basic Networking & Security Groups',
        'Kubernetes fundamentals (Pods, Services, kubectl)',
      ],
      learning: [
        'Kubernetes cluster operations beyond fundamentals',
        'AZ-900 (TODO: Confirm if In Progress or omit)',
      ],
    },
    projectsAndLog: [
      {
        hash: 'a1c4e01',
        title: 'Jenkins-Based Deployment to AWS EC2',
        type: 'Project',
        stack: 'Linux | Jenkins | Git/GitHub | AWS EC2 | Apache | SSH',
        details: [
          'Configured a Jenkins Freestyle job on a Linux host to automate application deployment to a separate Ubuntu EC2 server.',
          'Set up SSH-based access for deployment and configured the web-server document root and file ownership on the target instance.',
          'Deployed a GitHub-hosted website to Apache on EC2 and verified the live deployment through HTTP requests.',
        ],
        githubUrl: 'https://github.com/Arshiv341',
      },
      {
        hash: 'b3f9d12',
        title: 'Dockerized Web Server with Docker Compose',
        type: 'Project',
        stack: 'Docker | Docker Compose | Linux | Apache',
        details: [
          'Created a containerized web-server setup using Docker Compose, including service configuration and host-to-container port mapping.',
          'Practiced container lifecycle operations, restart policies, logs, and troubleshooting service availability inside containers.',
        ],
        githubUrl: 'https://github.com/Arshiv341',
      },
      {
        hash: 'c7a2b08',
        title: 'EvalAI — AI-Powered Answer-Sheet Evaluation Platform',
        type: 'Team Project / Internship (2026 – Present)',
        stack: 'Docker | GitHub Actions | Node.js | React | MongoDB',
        details: [
          'Containerized application components with Docker and contributed to GitHub Actions CI/CD workflows for automated build and deployment.',
          'Supported deployment and release workflows across Render and Vercel.',
        ],
        githubUrl: 'https://github.com/Arshiv341',
        liveUrl: 'https://home.evalai.dev/',
      },
      {
        hash: 'd9e1f04',
        title: 'Kubernetes Local Cluster Lab',
        type: 'Hands-On Lab',
        stack: 'Kubernetes fundamentals | Pods | Services | kubectl',
        details: [
          'Practiced creating, inspecting, and managing Pods and Services using kubectl.',
        ],
        githubUrl: null,
      },
    ],
  },
};
