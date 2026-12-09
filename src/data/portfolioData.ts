// ============================================================================
// CENTRALIZED PORTFOLIO DATA CONFIGURATION
// Edit all personal details, skills, projects, timeline, and links here.
// Search for "TODO:" to locate optional links or screenshots to customize.
// ============================================================================

export interface NavLink {
  id: string;
  name: string;
  href: string;
}

export interface StatCounter {
  label: string;
  numericValue: number;
  decimals?: number;
  suffix?: string;
  sublabel: string;
}

export type SkillLevel = 'core' | 'learning' | 'exploring';

export type SkillIconKey =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'mongodb'
  | 'express'
  | 'react'
  | 'nodejs'
  | 'aiml';

export interface SkillEntry {
  name: string;
  icon: SkillIconKey;
  level: SkillLevel;
}

export interface SkillGroup {
  id: 'frontend-foundations' | 'mern-stack' | 'exploring-ai-ml';
  title: string;
  tag?: string;
  note?: string;
  skills: SkillEntry[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  tag?: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
  techStack: string[];
  certificateUrl: string;
}

export interface EducationItem {
  id: string;
  variant: 'main' | 'slim';
  degree: string;
  institution: string;
  location?: string;
  period: string;
  score: string;
  summary?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'MERN / Full Stack' | 'AI / ML';
  badge: string;
  shortDescription: string;
  problem: string;
  myContribution: string;
  features: string[];
  techStack: string[];
  image: string;
  github: string | null;
  demo: string | null;
}

export interface YoutubeData {
  channelName: string;
  languageTag: string;
  tagline: string;
  description: string;
  // TODO: Replace with your actual Tanglish YouTube channel URL
  channelUrl: string;
  featuredTitle: string;
  featuredSubtitle: string;
  topics: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  description: string;
}

export const navLinks: NavLink[] = [
  { id: 'home', name: 'Home', href: '#home' },
  { id: 'about', name: 'About', href: '#about' },
  { id: 'skills', name: 'Skills', href: '#skills' },
  { id: 'experience', name: 'Journey', href: '#experience' },
  { id: 'projects', name: 'Projects', href: '#projects' },
  { id: 'youtube', name: 'YouTube', href: '#youtube' },
  { id: 'contact', name: 'Contact', href: '#contact' },
];

export const personalInfo = {
  name: 'Lohith',
  fullName: 'Lohith Basetti',
  initials: 'LB',
  roleTitle: 'Full Stack Web Developer (MERN) | DSA in Java',
  typingRoles: [
    'Full Stack Developer',
    'MERN Developer',
    'DSA Enthusiast',
    'Learning in Public',
  ],
  tagline:
    'Final-year B.Tech CSE student engineering scalable MERN applications, mastering Data Structures & Algorithms in Java, and sharing what I learn in Tanglish.',
  availability: 'Open to Internships & Full-Stack SDE Roles',
  location: 'Khammam, Telangana, India',
  college: 'Swarna Bharathi Institute of Science and Technology',
  graduation: 'May 2027',
  cgpa: '8.45',
  email: 'lohithbasetti@gmail.com',
  phone: '+91 9347147390',
  resumeUrl: '/Lohith_Basetti_Resume.pdf',
  resumeFileName: 'Lohith_Basetti_Resume.pdf',
  profileImage: '/profile.jpeg',
  socials: {
    github: 'https://github.com/lohith2605',
    linkedin: 'https://www.linkedin.com/in/lohith-basetti-660614291/',
    leetcode: 'https://leetcode.com/u/lohithbasetti/',
    // TODO: Replace with your exact YouTube channel URL
    youtube: 'https://www.youtube.com/@lohithbasetti',
  },
  aboutBio: [
    'I am Lohith Basetti, a final-year B.Tech Computer Science and Engineering undergraduate at Swarna Bharathi Institute of Science and Technology (Khammam, Telangana), graduating in May 2027 with a CGPA of 8.45.',
    'As a Full Stack Web Developer specializing in the MERN stack and DSA in Java, I enjoy turning complex ideas into clean, fast, user-focused products. Across two internships — Embrizon Technologies India (Feb–May 2025) and Shnoor International LLC (Oct–Nov 2026) — I built features for EduTrack, Utsav, Learn Space LMS, and an HRMS using React, Node.js, and Express.',
    'Outside of shipping code, I run a Tanglish YouTube channel dedicated to breaking down Data Structures, Algorithms, and modern web development in an approachable way for fellow B.Tech students.',
  ],
  stats: [
    {
      label: 'Current CGPA',
      numericValue: 8.45,
      decimals: 2,
      sublabel: 'B.Tech CSE (2023–2027)',
    },
    {
      label: 'Key Projects',
      numericValue: 6,
      suffix: '+',
      sublabel: 'MERN ',
    },
    {
      label: 'Industry Internships',
      numericValue: 2,
      sublabel: 'Embrizon · Shnoor (5 months total)',
    },
    {
      // TODO: Update numericValue with your exact published YouTube video count
      label: 'Tanglish Videos',
      numericValue: 10,
      suffix: '+',
      sublabel: 'DSA & Web Dev Learnings',
    },
  ] as StatCounter[],
};

export const skillsData: SkillGroup[] = [
  {
    id: 'frontend-foundations',
    title: 'Frontend Foundations',
    skills: [
      { name: 'HTML5', icon: 'html5', level: 'core' },
      { name: 'CSS3', icon: 'css3', level: 'core' },
      { name: 'JavaScript', icon: 'javascript', level: 'core' },
    ],
  },
  {
    id: 'mern-stack',
    title: 'MERN Stack',
    tag: 'currently learning',
    skills: [
      { name: 'MongoDB', icon: 'mongodb', level: 'learning' },
      { name: 'Express.js', icon: 'express', level: 'learning' },
      { name: 'React.js', icon: 'react', level: 'learning' },
      { name: 'Node.js', icon: 'nodejs', level: 'learning' },
    ],
  },
  {
    id: 'exploring-ai-ml',
    title: 'Exploring: AI & ML',
    note: 'Curious about this and learning step by step',
    skills: [{ name: 'AI & ML', icon: 'aiml', level: 'exploring' }],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'embrizon-internship',
    organization: 'Embrizon Technologies India',
    tag: 'Industry Internship',
    role: 'Full Stack Web Development Intern',
    dates: 'Feb 2025 - May 2025 (3 months)',
    location: 'Remote',
    bullets: [
      'Built responsive React interfaces with REST API integration',
      'Engineered 4 core modules in EduTrack: DSA tracking, course roadmaps, resource sharing, placement prep',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    // TODO: Replace with your Embrizon certificate URL
    certificateUrl: '#certificate-embrizon',
  },
  {
    id: 'shnoor-internship',
    organization: 'Shnoor International LLC',
    tag: 'Industry Internship',
    role: 'Software Engineer Trainee',
    dates: 'Oct 2026 - Nov 2026 (2 months)',
    location: 'Remote',
    bullets: [
      'Developed features for three web applications (Utsav, Learn Space LMS and an HRMS) using React, Node.js and Express in a remote team setup.',
      'Implemented role-based access and dashboards in Learn Space, built real-time organizer-attendee chat with Socket.IO in Utsav, and validated APIs with Postman for mentor reviews.',
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Postman',
    ],
    // TODO: Replace with your Shnoor certificate URL
    certificateUrl: '#certificate-shnoor',
  },
];

export const educationData: EducationItem[] = [
  {
    id: 'btech-cse',
    variant: 'main',
    degree: 'B.Tech in CSE',
    institution: 'Swarna Bharathi Institute of Science and Technology',
    location: 'Khammam',
    period: 'Aug 2023 - May 2027',
    score: 'CGPA 8.45',
    summary:
      'Final-year undergraduate building software engineering fundamentals alongside full-stack projects.',
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'edutrack',
    title: 'EduTrack',
    subtitle: 'Student Management & DSA Tracking',
    category: 'MERN / Full Stack',
    badge: 'MERN Stack',
    shortDescription:
      'A comprehensive student learning command center unifying DSA problem tracking, semester course roadmaps, curated resources, and placement preparation.',
    problem:
      'Engineering students often lose momentum juggling scattered spreadsheets, bookmarks, and notes for daily DSA practice and placement prep.',
    myContribution:
      'Built the React SPA with reusable hooks and engineered Express.js + MongoDB REST APIs for persistent DSA and course milestone tracking.',
    features: [
      'Interactive DSA tracker with difficulty filtering and personal notes',
      'Semester course roadmaps and structured resource hub',
      'Company-oriented placement prep workspace',
      'MongoDB persistence with synchronized progress metrics',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    // Using dark gradient cover to match other cards (screenshot available at /projects/edutrack.png)
    image: '',
    github: 'https://github.com/lohith2605/Edu-Track-fullstack',
    // TODO: Add live deployed URL when available
    demo: null,
  },
  {
    id: 'vidyamitra',
    title: 'VidyaMitra',
    subtitle: 'Career Guidance Platform',
    category: 'MERN / Full Stack',
    badge: 'MERN Stack',
    shortDescription:
      'A personalized mentorship and career guidance portal matching student aptitude profiles with degree pathways and nearby accredited colleges.',
    problem:
      'Pre-university and regional students frequently lack structured tools to connect their strengths with degree tracks and nearby institutions.',
    myContribution:
      'Created the interactive assessment flow in React + Tailwind CSS, built JWT user authentication, and implemented filtered MongoDB college queries.',
    features: [
      'Aptitude & interest assessment quizzes with tailored roadmaps',
      'Searchable directory of nearby government colleges',
      'JWT-authenticated student accounts to save reports',
      'Responsive dashboard designed for mobile & desktop',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    // Using dark gradient cover to match other cards (screenshot available at /projects/vidyamitra.png)
    image: '',
    github: 'https://github.com/lohith2605/Vidya-Mitra',
    // TODO: Add live deployed URL when available
    demo: null,
  },
  {
    id: 'learn-space-lms',
    title: 'Learn Space LMS',
    subtitle: 'Learning Management System',
    category: 'MERN / Full Stack',
    badge: 'Full Stack LMS',
    shortDescription:
      'A structured learning management platform built for organizing video courses, lesson progress, student assignments, and cohort discussions.',
    problem:
      'Instructors and B.Tech learners need a distraction-free workspace to organize structured playlists, track lesson completion, and submit coursework.',
    myContribution:
      'Designed the modular course curriculum player, progress tracking schema, and role-aware instructor/student API endpoints.',
    features: [
      'Structured module & lesson video playback with progress tracking',
      'Role-based views for instructors and enrolled students',
      'Assignment tracking, quizzes, and resource attachments',
      'Clean responsive layout optimized for focused study',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    // TODO: Replace SVG with an actual screenshot of Learn Space LMS if available
    image: '/projects/learn-space-lms.svg',
    // TODO: Replace with exact Learn Space LMS repository URL
    github: 'https://github.com/lohith2605',
    demo: null,
  },
  {
    id: 'utsav',
    title: 'Utsav',
    subtitle: 'Event Management & Ticketing',
    category: 'MERN / Full Stack',
    badge: 'Event Platform',
    shortDescription:
      'An end-to-end event discovery and digital ticketing platform supporting event creation, seat/tier booking, and QR-ready e-ticket passes.',
    problem:
      'Campus fests and community events often rely on manual forms and disconnected spreadsheets for registrations and entry verification.',
    myContribution:
      'Implemented the event catalog, booking checkout workflow, organizer console, and digital pass generation backed by MongoDB.',
    features: [
      'Event creation console with ticket tiers & capacity tracking',
      'Instant digital e-ticket pass generation with unique pass IDs',
      'Attendee registration and real-time booking management',
      'Filterable event discovery feed for upcoming summits & fests',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    // TODO: Replace SVG with an actual screenshot of Utsav if available
    image: '/projects/utsav.svg',
    // TODO: Replace with exact Utsav repository URL
    github: 'https://github.com/lohith2605',
    demo: null,
  },
  {
    id: 'research-collab-tool',
    title: 'Research Collaboration Tool',
    subtitle: 'Academic Team & Milestone Workspace',
    category: 'MERN / Full Stack',
    badge: 'Team Workspace',
    shortDescription:
      'A collaborative research hub enabling academic teams to coordinate project milestones, manage Kanban tasks, and organize shared literature documents.',
    problem:
      'Student and faculty research teams lose critical time managing drafts, citations, and experiment tasks across scattered chat threads.',
    myContribution:
      'Architected the research-stage Kanban board, shared document metadata models, and role-based contributor permissions.',
    features: [
      'Milestone Kanban board tailored for research workflows',
      'Centralized literature & document hub with version tracking',
      'Role-based workspace permissions for mentors & contributors',
      'Team activity stream keeping collaborators aligned',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    image: '/projects/researchhub.svg',
    // TODO: Replace with exact Research Collaboration Tool repository URL
    github: 'https://github.com/lohith2605',
    demo: null,
  },
  {
    id: 'emotion-aware-ensemble-learning',
    title: 'Emotion-Aware Ensemble Learning',
    subtitle: 'Workplace Stress Level Detection',
    category: 'AI / ML',
    badge: 'AI / ML',
    shortDescription:
      'A machine learning system that detects typing mistakes to estimate employee stress as low, medium or high, so companies can act early.',
    problem:
      'Stressed employees tend to make more mistakes at work, but companies have no simple way to notice rising stress before it affects quality and wellbeing.',
    myContribution:
      // TODO: replace with what YOU built (for example preprocessing, model training, evaluation)
      'TODO: describe your part of the project.',
    features: [
      'Detects typing mistakes and behavior patterns as stress signals',
      'Classifies stress level as low, medium or high',
      'Suggests solutions based on the detected stress level',
      'Gives companies insight to take precautions early',
    ],
    // TODO: confirm the libraries and models you actually used
    techStack: ['Python', 'Machine Learning', 'Ensemble Learning'],
    // TODO: add a screenshot of the results (stress-level output, accuracy chart or notebook)
    image: '/projects/emotion-aware-ml.webp',
    github:
      'https://github.com/lohith2605/Emotion-Aware-Ensemble-Learning-for-Mental-Health-Diagnosis',
    demo: null,
  },
];

export const youtubeData: YoutubeData = {
  channelName: 'Lohith Learnings',
  languageTag: 'Tanglish (Telugu + English)',
  tagline: 'Sharing My DSA in Java & Full Stack Web Dev Journey for B.Tech Students',
  description:
    'I run a Tanglish YouTube channel built for B.Tech students—sharing what I learn across Data Structures & Algorithms in Java, MERN stack architecture, and placement preparation without overwhelming jargon.',
  // TODO: Replace with your exact YouTube channel URL or featured playlist URL
  channelUrl: 'https://www.youtube.com/@lohithbasetti',
  featuredTitle: 'DSA in Java & MERN Stack — Learning in Public',
  featuredSubtitle: 'Step-by-step Tanglish walkthroughs, dry runs & live coding',
  topics: [
    'DSA in Java (Arrays, Trees, Graphs, DP)',
    'MERN Stack End-to-End Builds',
    'LeetCode Pattern Breakdowns',
    'B.Tech Placement & Project Tips',
  ],
};

export const achievementsData: AchievementItem[] = [
  {
    id: 'embrizon-cert',
    title: 'Full Stack Web Development',
    issuer: 'Embrizon Technologies India',
    date: 'May 2025',
    badge: 'Internship Certificate',
    description:
      'Recognized for completing the 3-month full-stack internship and shipping core modules of EduTrack.',
  },
  {
    id: 'cisco-ai',
    title: 'Introduction to AI',
    issuer: 'Cisco Networking Academy',
    date: 'June 2026',
    badge: 'Verified Certificate',
    description:
      'Completed foundational coursework covering machine learning workflows, neural concepts, and responsible AI.',
  },
  {
    id: 'fcc-web',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'May 2026',
    badge: 'Verified Certificate',
    description:
      '300+ hours of semantic HTML5, CSS Grid/Flexbox, responsive layout systems, and accessibility practices.',
  },
  {
    id: 'academic-cgpa',
    title: 'Academic Excellence (8.45 CGPA)',
    issuer: 'Swarna Bharathi Institute of Sci. & Tech.',
    date: '2023 – 2027',
    badge: 'B.Tech CSE',
    description:
      'Sustained academic performance alongside full-stack projects, Java DSA practice, and sharing learnings in Tanglish.',
  },
];

export const contactConfig = {
  heading: "Let's Build Something Together.",
  subheading:
    'Whether you are hiring for a Software Engineering / MERN internship, collaborating on a build, or reaching out about my YouTube videos, drop a note below.',
  // TODO: Add your Formspree endpoint (e.g. "https://formspree.io/f/yourFormId")
  // When empty, the form safely falls back to opening your email client and still shows confirmation feedback.
  formspreeEndpoint: '',
};
