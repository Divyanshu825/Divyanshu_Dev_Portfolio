export const personalData = {
  name: "Divyanshu Gupta",
  initials: "DG",
  role: "Full Stack MERN Developer & Mobile App Developer",
  status: "Available for Freelance / Projects",
  headline: "Crafting Digital Experiences That Inspire.",
  subtitle: "I'm a Full Stack MERN Developer & Mobile App Developer, building scalable web applications and beautiful mobile experiences.",
  email: "divygupta825@gmail.com",
  whatsappNumber: "+919876543210",
  whatsappLink: "https://wa.me/919876543210?text=Hi%20Divyanshu,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!",
  location: "New Delhi, India (Available Worldwide / Remote)",
  experienceYears: "4+",
  completedProjects: "35+",
  satisfiedClients: "99%",
  codeCommits: "2,800+",
  technologiesMastered: "20+",
  rolesRotator: [
    "MERN Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Mobile App Developer",
    "UI/UX Enthusiast"
  ],
  socials: {
    github: "https://github.com",
    linkedin: "https://www.linkedin.com/in/divyanshu-gupta-771360285?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/divyanshu__gupta__?fqnt=bW5iOW03OG1wZndl",
    twitter: "https://twitter.com",
    whatsapp: "https://wa.me/919876543210",
    email: "mailto:divygupta825@gmail.com"
  },
  aboutBio: [
    "I am an enthusiastic, detail-oriented Full Stack MERN and Mobile Application Developer with a deep passion for designing and engineering high-impact digital products. With 4+ years of hands-on experience, I bridge the gap between aesthetic 3D design and scalable backend engineering.",
    "My expertise spans modern JavaScript ecosystems—from developing high-frequency responsive web applications using React, Next.js, and Node.js to architecting native-grade cross-platform mobile apps with React Native and Expo.",
    "Whether it's building complex enterprise dashboards, lightning-fast e-commerce platforms, or intuitive consumer mobile apps, I focus on performance, clean code architecture, smooth animations, and unforgettable user experiences."
  ],
  stats: [
    { label: "Years Experience", value: 4, suffix: "+", description: "Continuous production experience" },
    { label: "Projects Completed", value: 35, suffix: "+", description: "Web & mobile applications launched" },
    { label: "Technologies Mastered", value: 20, suffix: "+", description: "Across frontend, backend & cloud" },
    { label: "Client Satisfaction", value: 99, suffix: "%", description: "Positive feedback & long-term retention" }
  ]
};

export const skillsData = {
  frontend: [
    { name: "React.js", level: 95, icon: "Atom", tag: "Library", color: "#61DAFB" },
    { name: "Next.js", level: 90, icon: "Boxes", tag: "Framework", color: "#FFFFFF" },
    { name: "JavaScript", level: 95, icon: "FileCode2", tag: "Language", color: "#F7DF1E" },
    { name: "Tailwind CSS", level: 96, icon: "Palette", tag: "Styling", color: "#38BDF8" },
    { name: "Redux / Toolkit", level: 88, icon: "Layers", tag: "State Management", color: "#764ABC" },
    { name: "HTML5", level: 98, icon: "Code", tag: "Markup", color: "#E34F26" },
    { name: "CSS3", level: 94, icon: "Sparkles", tag: "Styling", color: "#1572B6" }
  ],
  backend: [
    { name: "Node.js", level: 92, icon: "Server", tag: "Runtime", color: "#339933" },
    { name: "Express.js", level: 90, icon: "Cpu", tag: "Framework", color: "#A855F7" },
    { name: "REST APIs", level: 95, icon: "Network", tag: "Architecture", color: "#06B6D4" },
    { name: "JWT Authentication", level: 90, icon: "KeyRound", tag: "Security", color: "#EC4899" }
  ],
  database: [
    { name: "MongoDB", level: 92, icon: "Database", tag: "NoSQL", color: "#47A248" },
    { name: "MySQL", level: 85, icon: "HardDrive", tag: "Relational", color: "#4479A1" }
  ],
  mobile: [
    { name: "React Native", level: 90, icon: "Smartphone", tag: "Mobile Framework", color: "#61DAFB" },
    { name: "Expo", level: 92, icon: "Zap", tag: "Platform & Tooling", color: "#A855F7" },
    { name: "Android Development", level: 84, icon: "Bot", tag: "Native Ecosystem", color: "#3DDC84" }
  ],
  tools: [
    { name: "Git", level: 92, icon: "GitBranch", tag: "Version Control", color: "#F05032" },
    { name: "GitHub", level: 94, icon: "Github", tag: "Collaboration", color: "#94A3B8" },
    { name: "Postman", level: 90, icon: "Send", tag: "API Testing", color: "#FF6C37" },
    { name: "VS Code", level: 96, icon: "Terminal", tag: "IDE", color: "#007ACC" },
    { name: "Figma", level: 85, icon: "Figma", tag: "UI/UX Design", color: "#F24E1E" }
  ]
};

export const projectsData = [
  {
    id: "ecommerce-platform",
    title: "NexusStore - Full-Stack E-Commerce Platform",
    category: "Full Stack",
    tagline: "High-performance headless e-commerce with real-time stock sync & payment gateway",
    description: "An enterprise-grade e-commerce application built with the MERN stack. Features comprehensive product catalogs, faceted search, user reviews, Stripe checkout, automated invoice generation, and a powerful merchant analytics dashboard.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit", "Tailwind CSS", "Stripe API"],
    stats: { users: "12k+ Active Users", speed: "98/100 Lighthouse", sales: "$150k+ Processed" },
    liveUrl: "https://nexus-store-demo.vercel.app",
    githubUrl: "https://github.com/divyanshu/nexusstore-mern",
    featured: true,
    highlights: [
      "Secured Stripe webhook integration for instant order processing",
      "Optimized MongoDB indexing resulting in under 40ms query latency",
      "Dynamic admin inventory management and sales charts"
    ]
  },
  {
    id: "grocery-app",
    title: "FreshCart - Instant Grocery Shopping Application",
    category: "Web & Mobile",
    tagline: "Hyperlocal grocery ordering platform with live courier tracking & cart recommendations",
    description: "Real-time grocery shopping web and hybrid mobile platform. Users can browse fresh produce, customize delivery slots, track delivery partners in real time using interactive maps, and receive push notifications on order state transitions.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React.js", "React Native", "Node.js", "MongoDB", "Socket.io", "Leaflet Maps"],
    stats: { deliveries: "45k+ Orders", rating: "4.9/5 Stars", latency: "<50ms Realtime" },
    liveUrl: "https://freshcart-app-demo.vercel.app",
    githubUrl: "https://github.com/divyanshu/freshcart-grocery",
    featured: true,
    highlights: [
      "WebSockets powered live order status and driver location tracking",
      "Intelligent smart cart recommendation engine",
      "Responsive design tailored for both web desktop and mobile viewports"
    ]
  },
  {
    id: "admin-dashboard",
    title: "ApexCore - Admin Dashboard & Management System",
    category: "Full Stack",
    tagline: "Data-dense enterprise command center with 3D telemetry, user RBAC & real-time analytics",
    description: "Modern analytics & enterprise resource platform featuring role-based access control (RBAC), multi-tenant tenant isolation, interactive 3D visualizers, real-time KPI streaming, customizable widget grids, and exportable data reports.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MySQL", "JWT Auth", "Chart.js"],
    stats: { metrics: "50+ Metrics", tenants: "120+ Orgs", uptime: "99.98%" },
    liveUrl: "https://apexcore-dashboard.vercel.app",
    githubUrl: "https://github.com/divyanshu/apexcore-admin",
    featured: true,
    highlights: [
      "Granular role-based permissions system with JWT token refresh rotation",
      "Custom drag-and-drop widget layout with persistence",
      "Automated CSV/PDF reports generation engine"
    ]
  },
  {
    id: "real-estate",
    title: "EstateVibe - Luxury Real Estate Platform",
    category: "Full Stack",
    tagline: "Immersive architectural real estate portal with virtual tours & interactive map filtering",
    description: "High-end real estate portal allowing prospective buyers and agents to list, discover, and virtually tour premium properties. Features geo-spatial spatial filtering, booking scheduler, mortgage calculators, and direct agent messaging.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React.js", "Node.js", "MongoDB", "Cloudinary", "Framer Motion", "Tailwind CSS"],
    stats: { listings: "1,500+ Properties", tours: "10k+ Virtual Tours", inquiries: "8k+" },
    liveUrl: "https://estatevibe-luxury.vercel.app",
    githubUrl: "https://github.com/divyanshu/estatevibe-mern",
    featured: true,
    highlights: [
      "Cloudinary image transformation pipeline for ultra-crisp responsive previews",
      "Map integration with neighborhood amenities and transit ratings",
      "Integrated appointment booking calendar with automated email confirmations"
    ]
  },
  {
    id: "task-management",
    title: "TaskFlow Pro - Collaborative Task Management",
    category: "Full Stack",
    tagline: "Agile workspace suite with real-time Kanban boards, sprint telemetry & team chat",
    description: "A collaborative productivity and agile management suite inspired by Linear and Trello. Supports nested tasks, sprint planning, file attachments, automated task workflows, live multi-cursor updates, and markdown documentation.",
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "WebSockets", "Tailwind CSS"],
    stats: { tasks: "250k+ Tasks Managed", teams: "400+ Teams", sync: "Real-time" },
    liveUrl: "https://taskflow-pro-demo.vercel.app",
    githubUrl: "https://github.com/divyanshu/taskflow-pro",
    featured: true,
    highlights: [
      "Fluid drag-and-drop Kanban boards with optimistic UI updates",
      "Live user presence indicators and instant comments feed",
      "Keyboard shortcut workflow system for power users"
    ]
  },
  {
    id: "mobile-fitness",
    title: "PulseFit - React Native Mobile Application",
    category: "Mobile",
    tagline: "AI-assisted mobile workout tracker, biometric telemetry & nutritional meal planner",
    description: "Cross-platform iOS and Android fitness application built with React Native and Expo. Integrates device pedometer and accelerometer sensors, custom interval workout timers, progress graphs, offline mode, and audio cues.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React Native", "Expo", "Redux Toolkit", "Node.js", "Express.js", "MongoDB"],
    stats: { downloads: "50k+ Installs", rating: "4.8/5 on App Store", sessions: "300k+ Workouts" },
    liveUrl: "https://pulsefit-app.expo.dev",
    githubUrl: "https://github.com/divyanshu/pulsefit-react-native",
    featured: true,
    highlights: [
      "Native 60fps animations utilizing React Native Reanimated",
      "Full offline sync capability with local caching and background synchronization",
      "Custom interactive audio workout metronome and speech synthesis"
    ]
  }
];

export const experienceData = [
  {
    period: "2023 - Present",
    role: "Senior Full Stack & Mobile Engineer",
    company: "TechMatrix Digital Labs",
    location: "Remote / Hybrid",
    description: "Leading the development of high-load enterprise web applications and hybrid React Native mobile apps. Driving technical architecture, code reviews, and microservice REST APIs.",
    skills: ["React.js", "Node.js", "React Native", "MongoDB", "Tailwind CSS", "Architecture"],
    achievements: [
      "Architected core MERN services handling over 1.2M monthly API requests with 99.9% uptime",
      "Reduced mobile app cold start time by 42% via optimized bundle splitting and Hermes engine",
      "Mentored a squad of 6 junior and mid-level developers in testing and modern React patterns"
    ]
  },
  {
    period: "2022 - 2023",
    role: "Full Stack MERN Developer",
    company: "Vanguard Innovations",
    location: "New Delhi, India",
    description: "Engineered scalable client and internal software products. Developed RESTful backend APIs with Express and designed responsive frontends in React and Tailwind CSS.",
    skills: ["React.js", "Express.js", "MongoDB", "REST APIs", "Redux", "JWT"],
    achievements: [
      "Delivered 14 bespoke commercial client web projects on time and within budget",
      "Built automated JWT authentication pipelines with granular RBAC permissions",
      "Integrated third-party payment gateways, CRM integrations, and AWS S3 storage"
    ]
  },
  {
    period: "2021 - 2022",
    role: "Frontend & Mobile Application Developer",
    company: "PixelCraft Solutions",
    location: "India",
    description: "Designed pixel-perfect user interfaces, implemented component design systems, and built cross-platform mobile prototypes using React Native and Expo.",
    skills: ["JavaScript", "React.js", "React Native", "HTML5/CSS3", "Git", "Figma"],
    achievements: [
      "Transformed complex Figma wireframes into production React components with 100% fidelity",
      "Created reusable UI component library adopted across 5 separate company products",
      "Improved Lighthouse performance scores from 64 to 96+ across all web properties"
    ]
  },
  {
    period: "2020 - 2021",
    role: "Junior Web Developer & Open Source Contributor",
    company: "Indie Dev Journey",
    location: "Self-Directed",
    description: "Mastered the full modern web stack, built over 20+ portfolio prototypes, contributed to popular GitHub repositories, and worked on freelance client websites.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Git"],
    achievements: [
      "Built foundational expertise in algorithms, asynchronous programming, and RESTful architectures",
      "Contributed documentation and bug fixes to open-source UI libraries"
    ]
  }
];

export const servicesData = [
  {
    id: "full-stack-web",
    title: "Full Stack Web Development",
    icon: "Globe",
    shortDesc: "End-to-end modern web applications built for high performance, scalability, and security.",
    features: [
      "Custom React / Next.js single page applications",
      "Robust Node.js and Express server backends",
      "Database schema architecture & optimization",
      "Full cloud deployment on AWS / Vercel"
    ],
    accent: "from-purple-500/20 to-indigo-500/20",
    borderGlow: "group-hover:border-purple-500/50"
  },
  {
    id: "mern-stack",
    title: "MERN Stack Development",
    icon: "Layers",
    shortDesc: "Specialized engineering with MongoDB, Express.js, React.js, and Node.js.",
    features: [
      "Clean MVC and modular repository pattern",
      "JWT-based authorization & security sanitization",
      "High throughput MongoDB aggregations",
      "State management with Redux Toolkit or Zustand"
    ],
    accent: "from-cyan-500/20 to-blue-500/20",
    borderGlow: "group-hover:border-cyan-500/50"
  },
  {
    id: "mobile-app",
    title: "Mobile App Development",
    icon: "Smartphone",
    shortDesc: "Cross-platform mobile applications for iOS & Android with native feel and smooth 60fps animations.",
    features: [
      "React Native & Expo cross-platform apps",
      "Native device sensor & camera integrations",
      "Offline-first synchronization with SQLite/AsyncStorage",
      "App Store & Google Play Store release pipeline"
    ],
    accent: "from-pink-500/20 to-purple-500/20",
    borderGlow: "group-hover:border-pink-500/50"
  },
  {
    id: "api-development",
    title: "API Development & Integration",
    icon: "Network",
    shortDesc: "Scalable, secure, and well-documented RESTful & GraphQL APIs with third-party connectivity.",
    features: [
      "Restful API architecture & Swagger documentation",
      "Stripe, PayPal, Razorpay payment integrations",
      "WebSockets & Socket.io for real-time messaging",
      "Rate limiting, caching, and security hardening"
    ],
    accent: "from-emerald-500/20 to-teal-500/20",
    borderGlow: "group-hover:border-emerald-500/50"
  },
  {
    id: "admin-dashboards",
    title: "Admin Dashboard Development",
    icon: "LayoutDashboard",
    shortDesc: "Sophisticated data-dense dashboards with real-time analytics, user management, and reporting.",
    features: [
      "Interactive data charts, heatmaps, and tables",
      "Role-Based Access Control (RBAC) systems",
      "Exportable CSV, Excel, and PDF reporting tools",
      "Custom dark / light theme UI controls"
    ],
    accent: "from-amber-500/20 to-orange-500/20",
    borderGlow: "group-hover:border-amber-500/50"
  },
  {
    id: "responsive-ui",
    title: "Responsive UI/UX Development",
    icon: "Sparkles",
    shortDesc: "Award-winning design aesthetics with fluid 3D elements, micro-interactions, and accessibility.",
    features: [
      "Tailwind CSS responsive design systems",
      "Framer Motion & Three.js 3D web graphics",
      "Mobile-first touch-friendly interfaces",
      "Strict WCAG accessibility & Lighthouse 95+ score"
    ],
    accent: "from-blue-500/20 to-purple-500/20",
    borderGlow: "group-hover:border-blue-500/50"
  }
];

export const processData = [
  {
    step: "01",
    title: "Understanding Requirements",
    icon: "Compass",
    desc: "In-depth project analysis, defining user personas, feature scopes, deliverables, and technical feasibility.",
    details: ["Stakeholder discussions", "Requirement specifications", "Technical roadmap", "Scope boundary setup"]
  },
  {
    step: "02",
    title: "Planning & Architecture",
    icon: "Network",
    desc: "Structuring clean database schemas, selecting optimal tech stacks, API contracts, and security models.",
    details: ["Entity relationship diagrams", "API endpoint contracts", "Security architecture", "State management plan"]
  },
  {
    step: "03",
    title: "UI/UX Design",
    icon: "Palette",
    desc: "Crafting wireframes, responsive UI prototypes, design systems, and interactive micro-animations.",
    details: ["Figma prototypes", "Component style guide", "3D asset exploration", "Accessibility standards"]
  },
  {
    step: "04",
    title: "Development",
    icon: "Code2",
    desc: "Writing clean, modular, maintainable code across the frontend and backend with continuous validation.",
    details: ["Reusable React components", "Robust REST/Express services", "Database indexing", "Version controlled sprints"]
  },
  {
    step: "05",
    title: "Testing & Optimization",
    icon: "ShieldCheck",
    desc: "Rigorous cross-browser, cross-device testing, load profiling, responsive checks, and security audits.",
    details: ["Performance audits (95+ score)", "Cross-browser validation", "Security vulnerability scans", "Mobile touch ergonomics"]
  },
  {
    step: "06",
    title: "Deployment",
    icon: "Rocket",
    desc: "Automated CI/CD deployment pipelines, DNS configuration, SSL certification, and post-launch telemetry.",
    details: ["CI/CD automated pipeline", "Production server provisioning", "Database backups", "Ongoing performance monitoring"]
  }
];
