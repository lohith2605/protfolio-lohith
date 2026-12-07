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

export interface SkillEntry {
  name: string;
  level: number;
  context: string;
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'database' | 'tools' | 'dsa';
  title: string;
  subtitle: string;
  skills: SkillEntry[];
}

export interface TimelineEntry {
  id: string;
  type: 'experience' | 'education';
  badge: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  highlightMetric: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'MERN / Full Stack' | 'ML / DL';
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
    'YouTube Educator',
  ],
  tagline:
    'Final-year B.Tech CSE student engineering scalable MERN applications, mastering Data Structures & Algorithms in Java, and teaching web dev in Tanglish.',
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
    'As a Full Stack Web Developer specializing in the MERN stack and DSA in Java, I enjoy turning complex ideas into clean, fast, user-focused products. During my internship at Embrizon Technologies India (Feb–May 2025), I contributed directly to EduTrack—building interactive DSA tracking and placement preparation modules.',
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
      sublabel: 'MERN & Applied ML/DL',
    },
    {
      label: 'Industry Internship',
      numericValue: 3,
      suffix: ' Mo',
      sublabel: 'Embrizon Technologies',
    },
    {
      // TODO: Update numericValue with your exact published YouTube video count
      label: 'Tanglish Videos',
      numericValue: 20,
      suffix: '+',
      sublabel: 'DSA & Web Dev Tutorials',
    },
  ] as StatCounter[],
};

export const skillsData: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive, responsive interfaces & motion systems',
    skills: [
      { name: 'React.js', level: 90, context: 'Hooks, Context, SPA Architecture' },
      { name: 'JavaScript (ES6+)', level: 88, context: 'Async/Await, DOM, Closures' },
      { name: 'Tailwind CSS', level: 92, context: 'Responsive Design Systems' },
      { name: 'HTML5 & CSS3', level: 92, context: 'Semantic Markup, Grid & Flexbox' },
      { name: 'Framer Motion', level: 82, context: 'Spring Physics & Scroll Reveals' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Scalable APIs, auth flows & server architecture',
    skills: [
      { name: 'Node.js', level: 85, context: 'Event-Driven Server Logic' },
      { name: 'Express.js', level: 86, context: 'Routing, Middleware & Controllers' },
      { name: 'RESTful APIs', level: 88, context: 'CRUD, Validation & Error Handling' },
      { name: 'JWT Authentication', level: 82, context: 'Stateless Auth & Role Guards' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Document & relational persistence models',
    skills: [
      { name: 'MongoDB', level: 86, context: 'Mongoose ODM & Aggregations' },
      { name: 'PostgreSQL', level: 78, context: 'Relational Schemas & Joins' },
      { name: 'SQL', level: 80, context: 'Complex Queries & Indexing' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, debugging & cloud deployment',
    skills: [
      { name: 'Git & GitHub', level: 88, context: 'Branching, PRs & Collaboration' },
      { name: 'VS Code', level: 92, context: 'Primary Engineering IDE' },
      { name: 'IntelliJ IDEA', level: 85, context: 'Java Debugging & Profiling' },
      { name: 'Postman', level: 84, context: 'API Testing & Collections' },
      { name: 'Vercel', level: 88, context: 'CI/CD Frontend Hosting' },
    ],
  },
  {
    id: 'dsa',
    title: 'DSA / Java',
    subtitle: 'Problem solving & core computer science rigor',
    skills: [
      { name: 'Java (Core & OOP)', level: 90, context: 'Collections, Generics & Design' },
      { name: 'Data Structures', level: 86, context: 'Arrays, Trees, Graphs, Heaps' },
      { name: 'Algorithms', level: 84, context: 'DP, Greedy, Recursion & Binary Search' },
      { name: 'LeetCode Practice', level: 82, context: 'Consistent Problem Solving' },
    ],
  },
];

export const timelineData: TimelineEntry[] = [
  {
    id: 'embrizon-internship',
    type: 'experience',
    badge: 'Industry Internship',
    title: 'Full Stack Web Development Intern',
    organization: 'Embrizon Technologies India',
    location: 'Remote, India',
    period: 'Feb 2025 – May 2025',
    highlightMetric: '3 Months • Verified',
    description:
      'Completed a structured full-stack engineering internship focused on building responsive React interfaces, REST APIs, and student productivity modules.',
    highlights: [
      'Built responsive, component-driven interfaces using React.js, JavaScript, HTML5, and CSS3.',
      'Engineered 4 core modules in EduTrack covering DSA tracking, course roadmaps, resource sharing, and placement prep.',
      'Collaborated with structured Git version control workflows and clean modular commits on GitHub.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
  },
  {
    id: 'btech-cse',
    type: 'education',
    badge: 'Undergraduate Degree',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'Swarna Bharathi Institute of Science and Technology',
    location: 'Khammam, Telangana',
    period: 'Aug 2023 – May 2027',
    highlightMetric: 'CGPA: 8.45',
    description:
      'Final-year Computer Science & Engineering undergraduate building strong foundations in algorithms, software systems, and full-stack product engineering.',
    highlights: [
      'Maintaining a strong academic cumulative GPA of 8.45 across semesters.',
      'Completed core coursework in Data Structures, Algorithms, OOP in Java, DBMS, and Web Technologies.',
      'Mentoring peers through a Tanglish YouTube channel explaining DSA and full-stack concepts.',
    ],
    tags: ['B.Tech CSE', 'Java DSA', 'DBMS', 'Software Engineering'],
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
    image: '/projects/edutrack.png',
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
    image: '/projects/vidyamitra.png',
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
    id: 'crime-data-prediction',
    title: 'Crime Data Analysis & Prediction',
    subtitle: 'Machine Learning & Deep Learning',
    category: 'ML / DL',
    badge: 'ML / DL',
    shortDescription:
      'A predictive analytics pipeline applying machine learning and deep learning models to identify crime hotspots, temporal patterns, and risk trends.',
    problem:
      'Raw historical crime records are difficult to interpret without spatio-temporal modeling to surface actionable patterns and seasonal risk shifts.',
    myContribution:
      'Built the data preprocessing and feature engineering pipeline, evaluated classification/sequence models, and visualized hotspot trends.',
    features: [
      'Spatio-temporal exploratory data analysis & hotspot clustering',
      'Predictive modeling with ensemble ML & deep neural sequences',
      'Time-series trend visualization across regions and categories',
      'Clean feature preprocessing for imbalanced incident datasets',
    ],
    techStack: ['Python', 'Machine Learning', 'Deep Learning', 'Pandas', 'Scikit-Learn'],
    // TODO: Replace SVG with an actual notebook/dashboard screenshot if available
    image: '/projects/crime-analysis.svg',
    // TODO: Replace with exact repository URL for Crime Data Analysis & Prediction
    github: 'https://github.com/lohith2605',
    demo: null,
  },
];

export const youtubeData: YoutubeData = {
  channelName: 'Lohith Tech • Tanglish',
  languageTag: 'Tanglish (Tamil + English)',
  tagline: 'Demystifying DSA in Java & Full Stack Web Dev for B.Tech Students',
  description:
    'I run a Tanglish YouTube channel built for B.Tech students—breaking down Data Structures & Algorithms in Java, MERN stack architecture, and placement preparation without overwhelming jargon.',
  // TODO: Replace with your exact YouTube channel URL or featured playlist URL
  channelUrl: 'https://www.youtube.com/@lohithbasetti',
  featuredTitle: 'DSA in Java & MERN Stack — Zero to Placement Ready',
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
      'Sustained academic performance alongside full-stack projects, Java DSA practice, and Tanglish tech mentoring.',
  },
];

export const contactConfig = {
  heading: "Let's Build Something Together.",
  subheading:
    'Whether you are hiring for a Software Engineering / MERN internship, collaborating on a build, or reaching out about my YouTube tutorials, drop a note below.',
  // TODO: Add your Formspree endpoint (e.g. "https://formspree.io/f/yourFormId")
  // When empty, the form safely falls back to opening your email client and still shows confirmation feedback.
  formspreeEndpoint: '',
};
