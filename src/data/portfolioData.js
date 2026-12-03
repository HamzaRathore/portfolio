export const heroData = {
  initials: 'MH',
  name: 'Muhammad Hamza',
  title: 'Full Stack MERN Developer',
  description:
    'Full Stack MERN Developer with 2+ years of experience building scalable web applications using React.js, Next.js, Node.js, Express.js, and MongoDB. Passionate about clean architecture, robust APIs, and delivering high-quality products.',
  primaryAction: 'Get In Touch',
  secondaryAction: 'View Resume',
  secondaryActionLink: '/Resume.pdf',
}

export const aboutData = {
  heading: 'About Me',
  description:
    'Full Stack MERN Developer with 2+ years of experience building scalable web applications using the MERN stack. Expertise includes REST API development, JWT authentication, and integrating complex UI/UX components. Passionate about clean code, team collaboration, and delivering high-quality, user-focused products.',
  details: [
    {
      label: 'Strengths',
      text: 'Problem-solving, Flexibility, Friendly, Team building, Communication, and ownership across the full development lifecycle.',
    },
    {
      label: 'Education',
      text: 'BS Software Engineering — University of Central Punjab (UCP), CGPA: 3.34 (2020–2024).',
    },
    {
      label: 'Languages',
      text: 'English (professional), Urdu (native), Punjabi (native).',
    },
  ],
  stats: [
    { value: '2+', label: 'Years Experience' },
    { value: '8+', label: 'Major Projects' },
    { value: '15+', label: 'Technologies' },
  ],
}

export const skillsData = [
  {
    category: 'Frontend Development',
    items: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'Redux Toolkit'],
  },
  {
    category: 'Backend & Database',
    items: ['Node.js', 'Express.js', 'MongoDB', 'Python', 'REST APIs', 'JWT Authentication', 'CRUD Operations'],
  },
  {
    category: 'Tools & Technologies',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Selenium', 'BeautifulSoup', 'ScraperAPI'],
  },
  {
    category: 'Interpersonal Skills',
    items: ['Communication', 'Problem Solving', 'Flexibility', 'Team Building', 'Adaptability', 'Time Management'],
  },
  {
    category: 'Languages',
    items: ['English (Professional)', 'Urdu (Native)', 'Punjabi (Native)'],
  },
]

export const experienceData = [
  {
    period: 'Aug 2024 - Apr 2025',
    role: 'Frontend Developer (Internship + Job)',
    company: 'RSFSoft',
    summary:
      'Developed responsive web applications using React.js and Tailwind CSS. Applied Node.js and Context API for state management. Integrated REST APIs and handled dynamic data monitoring. Collaborated with an Agile development team to deliver production-ready code.',
    tags: ['React.js', 'Tailwind CSS', 'Node.js', 'Context API', 'REST APIs', 'Agile'],
  },
  {
    period: 'May 2025 - Present',
    role: 'MERN Stack Developer',
    company: 'IVT Technologies',
    summary:
      'Built scalable web applications using the MERN stack. Developed REST APIs with JWT authentication and RBAC. Optimized MongoDB schema and backend logic to improve API performance. Maintained code with version control (Git/GitHub), collaborated with cross-functional teams, and participated in code reviews, bug fixing, and testing to ensure product-ready code using best practices.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Next.js', 'REST APIs', 'JWT', 'RBAC', 'Git', 'Python'],
  },
]

export const projectsData = [
  {
    name: 'Developers Map',
    period: 'Key Project — IVT Technologies',
    url: 'https://developersmap.ai/',
    summary:
      'Engineered secure REST APIs with JWT authentication and RBAC, Google Maps API integration, and automated brochure generation for a real estate project management platform.',
    stack: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Payload CMS', 'Tailwind CSS', 'JWT', 'Google Maps API'],
    highlights: [
      'Engineered secure REST APIs with JWT authentication and RBAC, enabling role-specific access for multiple user types.',
      'Built project and unit management modules with structured relational data handling between MongoDB models.',
      'Integrated Google Maps API and optimized backend performance for location-based project tracking.',
      'Automated brochure generation for multiple projects and units, streamlining document creation workflows.',
      'Developed an SEO-optimized landing page using Next.js for improved search engine visibility.',
    ],
  },
  {
    name: 'Solvi',
    period: 'Key Project — IVT Technologies',
    summary:
      'Built a healthcare appointment platform connecting patients and doctors with real-time communication using Socket.io and a full MERN stack.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'REST APIs'],
    highlights: [
      'Built a healthcare appointment platform using the MERN stack for patient-doctor management.',
      'Integrated real-time communication using Socket.io for instant appointment status updates.',
      'Developed patient management features including appointment booking and doctor scheduling.',
      'Built scalable RESTful APIs and responsive user interfaces for an intuitive user experience.',
    ],
  },
  {
    name: 'MailSend',
    period: 'Key Project — IVT Technologies',
    summary:
      'Developed responsive frontend and backend email campaign components for a modern email delivery platform with tracking and analytics.',
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Python', 'MongoDB'],
    highlights: [
      'Developed a responsive frontend for an email delivery platform using React and Tailwind CSS.',
      'Built reusable UI components for email campaign management, tracking, and analytics dashboards.',
      'Contributed to backend development by implementing selected API endpoints using Python.',
      'Supported email processing, delivery tracking, and analytics pipeline features.',
    ],
  },
  {
    name: 'Medwin Clinicians',
    period: 'Key Project — IVT Technologies',
    url: 'https://www.medwinclinicians.com/',
    summary:
      'Built a multi-page healthcare website for a physician-led clinic, presenting its medical services and guiding patients to online appointment scheduling.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Wouter', 'TanStack Query', 'Acuity Scheduling'],
    highlights: [
      'Created dedicated pages for primary care, immigration exams, weight loss, IV therapy, aesthetics, telehealth, and other clinic services.',
      'Added a service-aware appointment flow that embeds the matching Acuity calendar and supports preselected services from URL parameters.',
      'Implemented reusable page sections, lazy-loaded routes, and responsive layouts across the clinic website.',
      'Added per-page SEO metadata, canonical URLs, social sharing tags, and support for structured data.',
    ],
  },
  {
    name: 'Web Scraping',
    period: 'Key Project — IVT Technologies',
    summary:
      'Built enterprise-grade web scraping tools using Python, Selenium, and BeautifulSoup with proxy rotation for large-scale data extraction across e-commerce platforms.',
    stack: ['Python', 'Beautiful Soup', 'Selenium', 'ScraperAPI', 'Proxy Rotation'],
    highlights: [
      'Built enterprise-grade web scraping tools using Python, Selenium, and BeautifulSoup.',
      'Extracted and transformed product data for retail and fashion systems at scale.',
      'Implemented proxy rotation and anti-scraping bypass using ScraperAPI and BrightData.',
      'Applied multi-threading for reliable large-scale data scraping with structured output.',
    ],
  },
  {
    name: 'SVG Color Editor',
    period: 'Key Project — RSFSoft',
    url: 'https://svg-color-picker.netlify.app/editor/upload',
    summary:
      'Built a feature-rich web-based SVG editor with dynamic element manipulation, layer management, and multi-format export support.',
    stack: ['React.js', 'JavaScript', 'Tailwind CSS'],
    highlights: [
      'Built a web-based SVG editor with dynamic element creation, editing, and manipulation.',
      'Implemented category, subcategory, administration, and SVG insert functionality.',
      'Optimized application performance by implementing efficient SVG rendering and state management.',
    ],
  },
  {
    name: 'JSON Validator & Formatter',
    period: 'Key Project — RSFSoft',
    summary:
      'Built a responsive JSON Validator & Formatter with real-time syntax validation, automatic formatting, and beautification.',
    stack: ['React.js', 'JavaScript', 'Tailwind CSS'],
    highlights: [
      'Implemented real-time JSON syntax validation and error detection.',
      'Added automatic JSON formatting and beautification.',
      'Designed a responsive, user-friendly interface for fast validation.',
    ],
  },
]

export const contactData = {
  heading: 'Get In Touch',
  subtext:
    'Open to full-time roles, freelance collaboration, and exciting projects. Feel free to reach out.',
  email: 'hamzarathore0000@gmail.com',
  phone: '+92 310 448 4406',
  location: 'Pakistan',
  socialLinks: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/hamza-rathore',
      type: 'linkedin',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/HamzaRathore',
      type: 'github',
    },
  ],
  footer: 'Made with dedication.',
}
