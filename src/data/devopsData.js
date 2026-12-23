export const devopsData = {
  role: 'DevOps Engineer',
  navBrand: '$ sysadmin --portfolio',
  hero: {
    shebang: '#!/bin/ sysadmin',
    command: '[root@portfolio]$ echo "Building Reliable Infrastructure"',
    tagline:
      "I'm Ritik Tiwari, an aspiring DevOps Engineer passionate about Linux, Cloud Computing, Containerization, CI/CD and Infrastructure Automation.",
    resumeUrl: '/Ritik_Tiwari_DevOps_Resume.pdf',
    resumeFileName: 'Ritik_Tiwari_DevOps_Resume.pdf',
  },
  neofetch: {
    host: 'ritik@infra-node',
    fields: [
      { key: 'Role', value: 'DevOps Engineer' },
      { key: 'OS Experience', value: 'Ubuntu / Kali Linux' },
      { key: 'Containers', value: 'Docker' },
      { key: 'Orchestration', value: 'Kubernetes fundamentals' },
      { key: 'CI/CD', value: 'Jenkins / GitHub Actions' },
      { key: 'Cloud', value: 'AWS EC2' },
      { key: 'Location', value: 'Ghaziabad, India' },
    ],
  },
  about: {
    command: 'man ritik-tiwari --section=about',
    summary:
      'Entry-level DevOps / Cloud Operations candidate and B.Tech Information Technology student at ABES Engineering College (2023–2027) with hands-on practice in Linux administration, Bash scripting, Docker, Docker Compose, Jenkins, Git/GitHub, and AWS EC2.',
    details:
      'Experienced in deploying web applications on Ubuntu EC2 instances, configuring Nginx and Apache, managing services and permissions, and building CI/CD workflows with GitHub Actions. Strong foundation in troubleshooting, networking, and application deployment.',
    highlights: [
      'Linux server administration on Ubuntu & Kali (users, groups, permissions, services, SSH)',
      'Containerization with Docker, Dockerfiles, Docker Compose, volumes, and restart policies',
      'Automated CI/CD pipelines using Jenkins Freestyle jobs and GitHub Actions',
      'AWS EC2 Ubuntu server provisioning, security-group/port setup, and HTTP verification',
    ],
  },
  skills: {
    primary: [
      {
        category: 'Linux & Administration',
        items: [
          'Linux Administration',
          'Ubuntu / Kali Linux',
          'Users & Groups',
          'File Permissions',
          'Process & Service Management',
          'Package Management',
          'Nginx',
          'Apache',
          'Networking',
          'SSH',
        ],
      },
      {
        category: 'Scripting & Automation',
        items: ['Bash Scripting', 'Shell Automation', 'Command-Line Utilities'],
      },
      {
        category: 'Containers & Orchestration',
        items: [
          'Docker',
          'Dockerfile',
          'Image & Container Lifecycle',
          'Port Mapping & Volumes',
          'Docker Compose',
          'Restart Policies',
          'Kubernetes fundamentals (Pods, Services, kubectl)',
        ],
      },
      {
        category: 'CI/CD & Version Control',
        items: [
          'Jenkins (Freestyle jobs, build/deploy workflows)',
          'Git and GitHub',
          'GitHub Actions',
          'CI/CD Fundamentals',
        ],
      },
      {
        category: 'Cloud & Deployment',
        items: [
          'AWS EC2',
          'Ubuntu Server Setup',
          'SSH Access Configuration',
          'Security-Group / Port Configuration',
          'Application Deployment',
        ],
      },
    ],
    secondary: {
      title: 'Development & Databases (Secondary)',
      items: [
        'Java',
        'JavaScript',
        'Python',
        'Node.js',
        'Express.js',
        'REST APIs',
        'React.js',
        'MongoDB',
        'MySQL',
      ],
    },
  },
  projects: [
    {
      id: 'jenkins-aws-ec2',
      title: 'Jenkins-Based Deployment to AWS EC2',
      badge: 'CI/CD & CLOUD',
      isLab: false,
      summary:
        'Automated application deployment pipeline from GitHub to an Ubuntu AWS EC2 instance using Jenkins Freestyle jobs, SSH, and Apache.',
      technologies: ['Linux', 'Jenkins', 'Git/GitHub', 'AWS EC2', 'Apache', 'SSH'],
      highlights: [
        'Configured a Jenkins Freestyle job on a Linux host to automate application deployment to a separate Ubuntu EC2 server.',
        'Set up SSH-based access for deployment and configured the web-server document root and file ownership on the target instance.',
        'Deployed a GitHub-hosted website to Apache on EC2 and verified the live deployment through HTTP requests.',
      ],
      githubUrl: 'https://github.com/Arshiv341',
      liveUrl: null,
      screenshot: null,
    },
    {
      id: 'docker-compose-webserver',
      title: 'Dockerized Web Server with Docker Compose',
      badge: 'CONTAINERS',
      isLab: false,
      summary:
        'Containerized web-server environment managed via Docker Compose with port mapping, restart policies, and service health troubleshooting.',
      technologies: ['Docker', 'Docker Compose', 'Linux', 'Apache'],
      highlights: [
        'Created a containerized web-server setup using Docker Compose, including service configuration and host-to-container port mapping.',
        'Practiced container lifecycle operations, restart policies, logs, and troubleshooting service availability inside containers.',
      ],
      githubUrl: 'https://github.com/Arshiv341',
      liveUrl: null,
      screenshot: null,
    },
    {
      id: 'evalai-devops',
      title: 'EvalAI — AI-Powered Answer-Sheet Evaluation Platform',
      badge: 'CI/CD & PRODUCTION',
      isLab: false,
      summary:
        'Full-stack AI evaluation platform containerized with Docker and shipped with automated build and deployment workflows via GitHub Actions.',
      technologies: ['Docker', 'GitHub Actions', 'Node.js', 'React', 'MongoDB'],
      highlights: [
        'Built and deployed a full-stack application with automated build and deployment workflows using GitHub Actions.',
        'Improved the PDF image-extraction pipeline and OCR workflow; engineered Excel reports for student-wise marks and AI-generated feedback.',
        'Worked with a queue-based bulk PDF evaluation workflow and JWT-secured REST APIs.',
      ],
      githubUrl: 'https://github.com/Arshiv341',
      liveUrl: 'https://home.evalai.dev/',
      screenshot: '/evalai_preview.png',
    },
    {
      id: 'k8s-local-lab',
      title: 'Kubernetes Local Cluster Lab',
      badge: 'HANDS-ON LAB',
      isLab: true,
      summary:
        'Practical local Kubernetes fundamentals lab focused on core workload primitives, service exposure, and CLI inspection.',
      technologies: ['Kubernetes fundamentals', 'Pods', 'Services', 'kubectl'],
      highlights: [
        'Practiced creating, inspecting, and managing Pods and Services using kubectl.',
        'Explored container orchestration fundamentals alongside Docker and Docker Compose workflows.',
      ],
      githubUrl: null,
      liveUrl: null,
      screenshot: null,
    },
  ],
  experience: [
    {
      role: 'Project Intern / Software Engineer Intern',
      organization: 'ABES Engineering College',
      period: '2026 – Present',
      responsibilities: [
        'Contributed to EvalAI, an AI-powered handwritten answer-sheet evaluation platform, working on OCR, evaluation workflows, and automated reporting.',
        'Developed and integrated REST APIs using Node.js, Express.js, and MongoDB for multi-user evaluation workflows.',
        'Containerized application components with Docker and contributed to GitHub Actions CI/CD workflows for automated build and deployment.',
        'Supported deployment and release workflows across Render and Vercel; collaborated through Git and GitHub.',
      ],
    },
  ],
  education: [
    {
      degree: 'B.Tech, Information Technology',
      institution: 'ABES Engineering College, Ghaziabad',
      period: '2023–2027',
    },
    {
      degree: 'Class XII (Intermediate)',
      institution: 'UP Board',
      period: '2022',
    },
    {
      degree: 'Class X (High School)',
      institution: 'UP Board',
      period: '2020',
    },
  ],
  certifications: [
    {
      name: 'Cisco Networking Certification',
      issuer: 'Cisco',
    },
    {
      name: 'ISRO Geo-Data Sharing Certification',
      issuer: 'ISRO',
    },
    {
      name: 'Infosys HTML5 Certification',
      issuer: 'Infosys',
    },
    {
      name: 'Git & GitHub Masterclass',
      issuer: 'Masterclass',
    },
  ],
};
