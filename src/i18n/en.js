// English.

export default {
  label: 'EN',
  name: 'English',
  htmlLang: 'en',

  meta: {
    title: 'Fadhil Nugraha · Full Stack Developer',
    description:
      'Portfolio of Muhamad Fadhil Nugraha, a full stack developer in Jakarta. Laravel, React, .NET, PostgreSQL, and Docker.',
  },

  nav: {
    about: 'about',
    experience: 'experience',
    projects: 'projects',
    skills: 'skills',
    contact: 'contact',
    mainLabel: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    backToTop: 'Back to top',
    language: 'Language',
  },

  hero: {
    intro:
      "I build web apps end to end: APIs, databases, interfaces, and deployment. Right now I'm building labor service applications at Indonesia's Ministry of Manpower (Kemnaker).",
    seeProjects: 'see projects',
    downloadCv: 'download CV',
    currentlyAt: 'Currently at',
    codeComment: '// hi, thanks for stopping by',
    code: {
      role: 'Full Stack Developer',
      location: 'South Jakarta',
      currently: 'Kemnaker',
      education: 'B.S. Information Systems',
    },
  },

  about: {
    command: 'cat about.md',
    title: 'About me',
    photoAlt: 'Photo of Muhamad Fadhil Nugraha',
    photoMissing: 'public/foto.jpg not found',
    paragraphs: [
      'I studied Information Systems at Universitas Pamulang. I started with Java and PHP, and these days most of my time goes into Laravel, React, and .NET.',
      'My internship at FPT Software let me try roles beyond writing code: project management, business analysis, and DevOps. That is where I got used to reading BRDs, writing user stories, and talking with QA before I start coding.',
      'Outside of code, I enjoy visual work too. At Kemnaker I help make 3D animated videos, flyers, presentations, and carousel posts for social media.',
    ],
    facts: [
      { label: 'education', value: 'B.S. in Information Systems, Universitas Pamulang', note: '2021 – 2026' },
      { label: 'gpa', value: '3.58 / 4.00' },
      { label: 'location', value: 'South Jakarta, Indonesia' },
      { label: 'languages', value: 'Indonesian (fluent), English (passive)' },
    ],
  },

  experience: {
    command: 'git log --author=fadhil',
    title: 'Work experience',
    head: 'present',
  },

  experiences: {
    kemnaker: {
      period: 'Aug 2026 – present',
      role: 'Systems and IT Planner',
      org: 'Ministry of Manpower of the Republic of Indonesia',
      unit: 'Directorate of Labor Inspection System Development, Labor Inspection and OHS Services',
      points: [
        'Develop and maintain labor service applications: KNK, PJKNK, and the PTSA Guest Book.',
        'Build backend and frontend features, REST APIs, and database integrations with Laravel, React, and PostgreSQL.',
        'Deploy applications with Docker and Docker Compose, and handle debugging and feature fixes.',
        'Create educational and digital publication materials: 3D animated videos, presentations, flyers, and carousel content.',
      ],
    },
    fpt: {
      period: 'Apr 2026 – Aug 2026',
      role: 'IT Intern, Rotation Program',
      org: 'FPT Software Indonesia',
      unit: 'Project Management, Business Analysis, DevOps, Software Development',
      points: [
        'Rotated through four roles: Project Management, Business Analysis, DevOps, and Software Development.',
        'Wrote BRDs, user stories, UML diagrams, and project plans.',
        'Designed AWS infrastructure and implemented Docker.',
        'Worked in an Agile team and helped build the Timesheet Submission app.',
      ],
    },
  },

  projectsSection: {
    command: 'ls ~/projects',
    title: 'Projects',
    subtitle: 'Apps I built at Kemnaker, at FPT Software, and for my undergraduate thesis.',
    techLabel: 'Technologies',
  },

  linkTypes: {
    figma: 'Figma design',
    demo: 'Live app',
    repo: 'Source code',
  },

  projects: {
    knk: {
      title: 'KNK & PJKNK Services',
      org: 'Kemnaker',
      role: 'Full Stack Developer',
      period: 'Oct 2026 – present',
      summary: 'An application for managing data and service requests for KNK and PJKNK in labor inspection.',
      points: [
        'Built REST APIs and backend features based on the development task list.',
        'Implemented request drafts, request lists and details, request cancellation, and cadre data.',
        'Fixed features, added data validation, and debugged issues so the business processes work as intended.',
        'Set up the database, deployed with Docker Compose, and managed code with Git.',
      ],
    },
    ptsa: {
      title: 'PTSA Guest Book',
      org: 'Kemnaker',
      role: 'Full Stack Developer',
      period: 'Aug 2026 – Oct 2026',
      summary:
        'A digital guest book for PTSA that replaces manual visitor logs and supports administrative services.',
      points: [
        'Worked on both frontend and backend, connecting REST APIs to the database.',
        'Built a Service Satisfaction Survey, an analytics dashboard, and CSV report export.',
        'Added supporting-document uploads and form validation, and fixed bugs based on user feedback.',
        'Deployed with Docker Compose and configured the server.',
      ],
    },
    timesheet: {
      title: 'Timesheet Submission System',
      org: 'FPT Software Indonesia',
      role: 'Full Stack Developer',
      period: 'Apr 2026 – Aug 2026',
      summary: 'An internal app for recording and approving employee timesheets digitally.',
      points: [
        'Built the Master Data, My Timesheet, and Project Assignment modules.',
        'Connected the ASP.NET Core Web API backend to a React and TypeScript frontend.',
        'Managed queries and database migrations with Entity Framework Core on SQL Server.',
        'Fixed bugs found in UAT together with business analysts, QA, and other developers in an Agile team.',
      ],
    },
    skripsi: {
      title: 'Vehicle Service Scheduling',
      org: 'Undergraduate thesis',
      role: 'Developer',
      period: 'Jan 2025 – Aug 2025',
      summary:
        'A web-based booking and queue system for vehicle servicing that replaces a manual queue kept in Microsoft Excel.',
      points: [
        'Applied Priority Scheduling and Shortest Job First (SJF) algorithms to order the queue by priority and estimated work time.',
        'Built online booking, transaction management, automatic queuing, and reports.',
        'Ran the full SDLC: requirements analysis, UML design, implementation, and Black Box and UAT testing.',
      ],
    },
  },

  skillsSection: {
    command: 'cat skills.json',
    title: 'Skills',
  },

  skills: [
    { key: 'languages', items: ['PHP', 'JavaScript', 'TypeScript', 'C#', 'Java', 'SQL'] },
    { key: 'frameworks', items: ['Laravel', 'React', 'ASP.NET Core', 'Entity Framework Core', 'CodeIgniter', 'Bootstrap'] },
    { key: 'databases', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'Redis'] },
    { key: 'tools', items: ['Docker', 'Docker Compose', 'Nginx', 'Git', 'Azure DevOps', 'AWS', 'VS Code', 'Visual Studio'] },
    { key: 'workflow', items: ['Agile', 'BRD', 'User Story', 'UML', 'UAT', 'Black Box Testing'] },
    { key: 'visual', items: ['3D Animation', 'Flyers', 'Presentations', 'Carousel Content'] },
  ],

  contact: {
    command: './contact.sh',
    title: "Let's talk",
    subtitle:
      'Have a project, a role, or a question about my work? WhatsApp or email is the fastest way to reach me.',
    copy: 'copy',
    copied: 'copied ✓',
    chatWhatsapp: 'chat on WhatsApp',
    whatsappMessage: 'Hi Fadhil, I saw your portfolio and would like to talk.',
    builtWith: 'built with React + Vite',
  },
}
