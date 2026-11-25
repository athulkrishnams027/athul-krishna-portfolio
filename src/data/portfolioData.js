export const personalInfo = {
  name: "Athul Krishna",
  fullName: "Athul Krishna M S",
  shortName: "Athul",
  title: "Java Full Stack Developer",
  animatedRoles: [
    "Java Developer",
    "Full Stack Developer",
    "Backend Developer",
    "Software Engineer"
  ],
  location: "Trivandrum, Kerala, India",
  email: "athulkrishnams027@gmail.com",
  linkedIn: "https://linkedin.com/in/athulkrishnams",
  github: "https://github.com/athulkrishnams027",
  whatsappUrl: "https://wa.me/919207591476",
  resumePath: "/Athul_Krishna_Resume.pdf",
  profileImage: "/images/athul-profile.png",
  profileImageWebp: "/images/athul-profile.webp",
  availabilityStatus: "Available for freelance projects",
  headline: "Building Scalable Backend Systems & Modern Web Interfaces",
  introduction:
    "I build scalable backend applications, modern web interfaces, and practical software solutions using Java, Spring Boot, React, and modern technologies.",
  supportingText:
    "Software Apprentice at Keltron ITBG with hands-on experience developing and supporting enterprise Kerala Government applications using Java, Spring Boot, microservices, PostgreSQL, and React.",
  bio: [
    "I am a Java Full Stack Developer with over a year of hands-on experience designing, developing, and maintaining enterprise applications. My work primarily revolves around building robust RESTful APIs, scalable microservices, and secure relational database architectures using Java, Spring Boot, Spring Data JPA, Hibernate, PostgreSQL, and MySQL.",
    "During my tenure with the Java Team at Keltron ITBG, I contributed to high-impact enterprise systems for the Kerala Government—including the Animal Husbandry Management System and the Analytical Laboratory Management System. I resolved 80+ development and production support tasks, implementing registration workflows, inventory systems, document verification pipelines, and administrative dashboards.",
    "In addition to strong server-side engineering, I bring hands-on React frontend experience to build cohesive full-stack solutions. I value clean code principles, modular architecture, disciplined version control, and continuous learning to deliver dependable software."
  ],
  stats: [
    { label: "Hands-on Experience", value: "1+ Year" },
    { label: "Govt Enterprise Systems", value: "2 Systems" },
    { label: "Enterprise Tasks Resolved", value: "80+ Tasks" },
    { label: "Core Backend Stack", value: "Java & Spring Boot" }
  ]
};

export const technicalInterests = [
  {
    title: "Enterprise Microservices",
    description: "Distributed service architectures using Spring Cloud, API Gateway, Eureka Service Registry, and centralized configuration."
  },
  {
    title: "High-Performance REST APIs",
    description: "Designing RESTful web services with strict HTTP semantics, defensive validation, and structured error handling."
  },
  {
    title: "Relational Persistence & SQL",
    description: "Database modeling, transaction boundaries (@Transactional), indexing, and query optimization with PostgreSQL and MySQL."
  },
  {
    title: "Modern React Full-Stack",
    description: "Dynamic single-page interfaces, component-driven UI architecture, and seamless RESTful client integrations."
  }
];

export const skillCategories = [
  {
    id: "backend",
    name: "Backend",
    icon: "Server",
    description: "Enterprise Java server-side development, RESTful APIs, and relational persistence frameworks.",
    skills: [
      { name: "Java", level: "Primary", tag: "Language" },
      { name: "Spring Boot", level: "Core", tag: "Framework" },
      { name: "Spring Data JPA", level: "Core", tag: "ORM" },
      { name: "Hibernate", level: "Core", tag: "ORM" },
      { name: "Spring Security", level: "Proficient", tag: "Security" },
      { name: "REST APIs", level: "Core", tag: "Web Services" }
    ]
  },
  {
    id: "frontend",
    name: "Frontend",
    icon: "Layout",
    description: "Modern, responsive web interfaces with component-driven state and semantic styling.",
    skills: [
      { name: "React.js", level: "Proficient", tag: "SPA Framework" },
      { name: "JavaScript", level: "Proficient", tag: "ES6+" },
      { name: "HTML5", level: "Proficient", tag: "Markup" },
      { name: "CSS3", level: "Proficient", tag: "Styling" },
      { name: "Bootstrap", level: "Working", tag: "UI Framework" },
      { name: "jQuery", level: "Basic", tag: "Library" }
    ]
  },
  {
    id: "database",
    name: "Database",
    icon: "Database",
    description: "Relational schema design, ACID transactions, complex queries, and data integrity.",
    skills: [
      { name: "PostgreSQL", level: "Core", tag: "RDBMS" },
      { name: "MySQL", level: "Core", tag: "RDBMS" },
      { name: "SQL", level: "Proficient", tag: "Queries & DDL" }
    ]
  },
  {
    id: "architecture",
    name: "Architecture",
    icon: "Layers",
    description: "Distributed system patterns, modular domain design, and cloud service coordination.",
    skills: [
      { name: "Microservices", level: "Applied", tag: "Architecture" },
      { name: "MVC", level: "Applied", tag: "Design Pattern" },
      { name: "Layered Architecture", level: "Applied", tag: "Design Pattern" },
      { name: "API Gateway", level: "Applied", tag: "Spring Cloud" },
      { name: "Service Registry", level: "Applied", tag: "Eureka" },
      { name: "Config Server", level: "Applied", tag: "Spring Cloud" }
    ]
  },
  {
    id: "tools",
    name: "Tools and DevOps",
    icon: "Wrench",
    description: "Containerization, dependency build management, version control, and development IDEs.",
    skills: [
      { name: "Git", level: "Daily", tag: "VCS" },
      { name: "GitHub", level: "Daily", tag: "Collaboration" },
      { name: "Docker", level: "Working", tag: "Containers" },
      { name: "Maven", level: "Daily", tag: "Build Tool" },
      { name: "Postman", level: "Daily", tag: "API Testing" },
      { name: "IntelliJ IDEA", level: "IDE", tag: "Development" },
      { name: "STS", level: "IDE", tag: "Spring Tool Suite" },
      { name: "VS Code", level: "IDE", tag: "Editor" },
      { name: "DBeaver", level: "Database GUI", tag: "SQL Client" }
    ]
  }
];

export const skills = skillCategories;

export const experiences = [
  {
    id: "keltron",
    company: "Keltron ITBG",
    role: "Software Apprentice, Java Team",
    period: "February 2026 – Present",
    location: "Vellayambalam, Trivandrum",
    type: "Enterprise Engineering",
    description:
      "Contributing to large-scale enterprise applications for the Government of Kerala, focusing on backend microservices, database transactions, and live production stability.",
    highlights: [
      "Completed 80+ development and support tasks across two enterprise projects for the Kerala Government.",
      "Animal Husbandry System: developed Java backend features for pet shop and animal breeder registrations.",
      "Analytical Lab System: worked on purchase and inventory management of chemical-based lab items.",
      "Debugged issues and resolved support requests in live enterprise applications; supported frontend work.",
      "Engineered secure REST APIs with Spring Boot, Spring Data JPA, Hibernate, PostgreSQL, and Spring Cloud microservices."
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "Microservices",
      "Spring Cloud",
      "React.js"
    ]
  },
  {
    id: "kompetenzen",
    company: "Kompetenzen Technologies",
    role: "Full Stack Development Intern",
    period: "June 2025 – February 2026",
    location: "Trivandrum",
    type: "Internship",
    description:
      "Trained and developed full-stack web applications using the Java, Spring Boot, MySQL, and React technology stack.",
    highlights: [
      "Developed a CRUD Movie Watchlist application end to end using Spring Boot REST APIs, MySQL and a React.js frontend.",
      "Managed frontend state with React Hooks and used Git for version control throughout the project.",
      "Designed relational schemas and wrote parameterized SQL queries using Spring Data JPA."
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "React.js",
      "MySQL",
      "Git"
    ]
  },
  {
    id: "techmagi",
    company: "TechMagi",
    role: "Campus Ambassador",
    period: "January 2022 – March 2025",
    location: "Kochi",
    type: "Leadership & Community",
    description:
      "Led student outreach and developer community engagement, bridging technical education and student communities.",
    highlights: [
      "Promoted technical workshops, certifications and internship programs to students for over 3 years, supporting 50+ events.",
      "Coordinated campus tech initiatives and represented student developer interests."
    ],
    technologies: ["Technical Workshops", "Certifications", "Student Outreach", "Event Coordination"]
  }
];

export const projects = [
  {
    id: "animal-husbandry",
    title: "Animal Husbandry Management System",
    subtitle: "Kerala Government Enterprise Application",
    role: "Java Developer",
    badge: "Government Enterprise",
    client: "Kerala State Department / Keltron ITBG",
    isGovernment: true,
    repoAvailable: false,
    demoAvailable: false,
    image: "/images/project-animal-husbandry.webp",
    imageAlt: "Realistic animal husbandry management and veterinary administration workstation with digital registry dashboard",
    shortDescription:
      "Microservices-based government application for animal husbandry registration and management across citizen, pet shop, and dog breeder domains.",
    fullDescription:
      "Developed and maintained a mission-critical, microservices-based government application for the Department of Animal Husbandry. The system handles citizen registrations, commercial pet shop licensing, and dog breeder certifications across Kerala. Contributed to core RESTful services, database layer design, status tracking, document uploads, and React UI components.",
    modules: [
      {
        name: "Citizen Module",
        desc: "Public-facing portal for pet registration, vaccination tracking, and ownership certification."
      },
      {
        name: "Pet Shop Module",
        desc: "Commercial pet shop licensing, compliance verification, and renewal management."
      },
      {
        name: "Dog Breeder Module",
        desc: "Breeder registration workflows, inspection status, and animal pedigree records."
      }
    ],
    features: [
      "Registration workflows with multi-step validation",
      "Application verification and administrative approval tiers",
      "Document and certificate upload handling",
      "Real-time application status tracking",
      "Administrative dashboard and reports",
      "Dependent dropdowns for administrative hierarchy (District, Taluk, Local Body)"
    ],
    responsibilities: [
      "Developed and maintained a microservices-based government application for animal husbandry services, including Citizen, Pet Shop, and Dog Breeder modules.",
      "Built RESTful APIs with Java, Spring Boot, Spring Data JPA, and Hibernate for registration, verification, approval, and status-tracking workflows.",
      "Developed React-based registration forms, dependent dropdowns, document uploads, and dashboard components.",
      "Integrated PostgreSQL and Spring Cloud (API Gateway, Service Registry, Config Server) to support distributed architecture.",
      "Applied Spring Security for authorization across citizen and departmental administrative tiers."
    ],
    architecture: [
      "Microservices architecture with Spring Cloud API Gateway",
      "Service Registry (Eureka) & centralized configuration management (Config Server)",
      "PostgreSQL relational database with JPA/Hibernate ORM and strict @Transactional boundaries",
      "React client interfacing with secure REST endpoints"
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "PostgreSQL",
      "Hibernate",
      "Spring Security",
      "Spring Cloud",
      "Microservices",
      "REST APIs"
    ]
  },
  {
    id: "analytical-lab",
    title: "Analytical Laboratory Management System",
    subtitle: "Enterprise Procurement & Asset Management",
    role: "Java Developer",
    badge: "Government Enterprise",
    client: "Kerala State Department / Keltron ITBG",
    isGovernment: true,
    repoAvailable: false,
    demoAvailable: false,
    image: "/images/project-analytical-lab.webp",
    imageAlt: "Modern analytical chemistry laboratory with precision spectrometry instrumentation and digital LIMS interface",
    shortDescription:
      "Enterprise application for analytical laboratory procurement, chemical inventory, asset tracking, and maintenance service workflows.",
    fullDescription:
      "Engineered backend services and frontend interfaces for an analytical laboratory enterprise platform. The system coordinates complex laboratory operations including requisition indent management, chemical and equipment stock receipts/issues, asset tracking, calibration scheduling, and multi-tier hierarchy approvals.",
    modules: [
      {
        name: "Indent Management",
        desc: "Departmental purchase requisitions, chemical specifications, and approval workflows."
      },
      {
        name: "Chemical Stock Management",
        desc: "Precision inventory tracking, batch expiry management, and receipt/issue logs."
      },
      {
        name: "Asset & Equipment Registry",
        desc: "Laboratory instrument tracking, maintenance service requests, and calibration schedules."
      }
    ],
    features: [
      "Requisition indent creation and hierarchical approval workflows",
      "Chemical stock receipt, allocation, and threshold warning alerts",
      "Asset lifecycle management and maintenance service requests",
      "Strict transactional integrity across chemical stock inventories",
      "Role-based access control for lab technicians, procurement officers, and directors",
      "React-based analytics dashboards and audit logs"
    ],
    responsibilities: [
      "Developed and maintained a microservices-based enterprise application for laboratory procurement, inventory, asset management, and service workflows.",
      "Built and supported backend services using Java, Spring Boot, Spring Data JPA, and Hibernate for indent management, stock management, asset registration, service requests, and approval workflows.",
      "Developed React-based modules for indent management, stock receipt and issue, asset registration, dashboards, and reports.",
      "Integrated PostgreSQL and Spring Cloud (API Gateway, Service Registry, Config Server) to support the architecture.",
      "Enforced strict transactional integrity across chemical stock receipts and requisitions."
    ],
    architecture: [
      "Layered microservice domain architecture (Procurement, Inventory, Assets)",
      "Centralized Spring Cloud Config and Service Discovery",
      "PostgreSQL database with strict transactional boundaries (@Transactional)",
      "React SPA dashboard with real-time inventory and status views"
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "PostgreSQL",
      "Hibernate",
      "Microservices",
      "Spring Security",
      "Spring Cloud",
      "REST APIs"
    ]
  },
  {
    id: "student-tracker",
    title: "Student Tracker Application",
    subtitle: "Full-Stack Record Management & Containerization",
    role: "Java Developer",
    badge: "Full-Stack & DevOps",
    client: "Personal / Academic Project",
    isGovernment: false,
    repoAvailable: true,
    githubUrl: "https://github.com/athulkrishnams027",
    demoAvailable: false,
    image: "/images/project-student-tracker.webp",
    imageAlt: "Academic student record management and attendance tracking dashboard on developer workstation",
    shortDescription:
      "Full Stack application for student record management with Spring Boot REST APIs, React client, custom exception handling, and Docker containerization.",
    fullDescription:
      "Designed and implemented a full-stack student management application providing complete CRUD operations, record filtering, and chronological sorting. Containerized the entire backend using multi-stage Docker builds to streamline deployment across environments.",
    modules: [
      {
        name: "Student Record Engine",
        desc: "Complete CRUD management for student profiles, contact details, and academic enrollment."
      },
      {
        name: "REST API & Validation",
        desc: "Spring Boot RESTful endpoints with bean validation and custom exception handlers."
      },
      {
        name: "Docker Containerization",
        desc: "Multi-stage Dockerfile bundling OpenJDK 17 and Maven for reproducible deployments."
      }
    ],
    features: [
      "Full Student CRUD operations with REST API integration",
      "Custom exception handling (ResourceNotFoundException) and global handler",
      "Dynamic sorting by creation timestamp and keyword filtering",
      "Responsive React interface with Axios and React Router",
      "Multi-stage Docker containerization for production portability",
      "PostgreSQL relational persistence with Hibernate ORM"
    ],
    responsibilities: [
      "Built a student record management application with Spring Boot REST APIs, Spring Data JPA, Hibernate and PostgreSQL, and a React.js frontend.",
      "Implemented REST endpoints to create, view, update and delete student records, with custom exception handling for missing records and sorted listing by creation time.",
      "Built React UI for add, view, edit and delete workflows using React Router, Axios and Bootstrap.",
      "Containerized the backend with a multi-stage Dockerfile (Maven build, OpenJDK 17) for portable deployments."
    ],
    architecture: [
      "Layered Spring Boot architecture (Controller -> Service -> Repository)",
      "Spring Data JPA repository patterns and custom JPQL queries",
      "PostgreSQL database containerized with persistent volumes",
      "Client-side routing and asynchronous HTTP client with Axios"
    ],
    technologies: [
      "Java 17",
      "Spring Boot",
      "React",
      "PostgreSQL",
      "Hibernate",
      "Docker",
      "Maven",
      "REST APIs",
      "Bootstrap",
      "Axios",
      "Git"
    ]
  },
  {
    id: "movie-watchlist",
    title: "Movie Watchlist CRUD System",
    subtitle: "Full-Stack CRUD Application",
    role: "Full-Stack Intern",
    badge: "Full-Stack",
    client: "Kompetenzen Technologies",
    isGovernment: false,
    repoAvailable: true,
    githubUrl: "https://github.com/athulkrishnams027",
    demoAvailable: false,
    image: "/images/project-movie-watchlist.webp",
    imageAlt: "Full stack Java Spring Boot and React development environment with code syntax display",
    shortDescription:
      "A responsive full-stack movie tracker built with Spring Boot REST APIs, MySQL persistence, and dynamic React Hooks state management.",
    fullDescription:
      "Built during full-stack internship training to master end-to-end web engineering. Facilitates creating, reviewing, rating, and managing personal movie collections with real-time UI state updates.",
    modules: [
      {
        name: "Movie Catalog",
        desc: "Dynamic listing, search, genre categorization, and personal watch status."
      },
      {
        name: "REST Controller",
        desc: "Clean HTTP API contracts with JSON serialization and MySQL persistence."
      }
    ],
    features: [
      "Complete CRUD functionality for movie catalog items",
      "Real-time UI updates powered by React Hooks (useState, useEffect)",
      "Spring Boot RESTful controllers adhering to HTTP standards",
      "Relational data persistence using MySQL and JPA"
    ],
    responsibilities: [
      "Developed a CRUD Movie Watchlist application end to end using Spring Boot REST APIs, MySQL and a React.js frontend.",
      "Managed frontend state with React Hooks and used Git for version control throughout the project.",
      "Constructed clean Spring Boot REST controllers following RESTful conventions and HTTP status semantics.",
      "Implemented relational database persistence using MySQL and Spring Data JPA."
    ],
    architecture: [
      "Standard MVC design pattern with decoupled React frontend",
      "RESTful API communication with JSON payloads",
      "MySQL relational database schema"
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "MySQL",
      "REST APIs",
      "Git"
    ]
  }
];

export const freelanceServices = [
  {
    id: "business-web",
    title: "Business Website Development",
    tagline: "Scalable, high-performance web platforms for growing businesses & startups.",
    description: "Architecting reliable, responsive, and SEO-optimized business websites using modern React and semantic web standards. Focused on fast load speeds, professional design, cross-device responsiveness, and clean maintainable code.",
    image: "/images/service-business-web.webp",
    imageAlt: "Enterprise business web development and analytics dashboard on screen",
    priceEstimate: "Est. from ₹12,000",
    features: [
      "Custom React Architecture",
      "Enterprise Responsive Layouts (Mobile, Tablet, Desktop)",
      "Technical SEO & Core Web Vitals Optimization",
      "Brand-aligned Dark & Modern Theme Styling",
      "Fast Static Deployment on Vercel / Netlify"
    ],
    technologies: ["React", "HTML5/CSS3", "JavaScript (ES6+)", "Vite"]
  },
  {
    id: "portfolio-web",
    title: "Personal Portfolio Development",
    tagline: "Bespoke personal and developer portfolios designed to convert opportunities.",
    description: "Designing modern, high-impact portfolios for developers, engineers, and professionals. Features interactive code snippet viewers, project case studies, embedded resume downloads, and seamless mobile UX.",
    image: "/images/service-portfolio-web.webp",
    imageAlt: "Developer portfolio workstation displaying responsive portfolio layout",
    priceEstimate: "Est. from ₹8,000",
    features: [
      "Interactive Code Showcases & Snippet Viewers",
      "Zero-Overflow Mobile & Touch Optimization",
      "Case Study Modals & Deep Project Breakdowns",
      "Embedded Resume Download & Socials Integration",
      "Subtle Developer & Tech Aesthetics"
    ],
    technologies: ["React", "CSS Grid & Flexbox", "Lucide Icons", "Vercel"]
  },
  {
    id: "landing-page",
    title: "Landing Page Development",
    tagline: "Conversion-optimized landing pages that turn visitors into clients and users.",
    description: "Building fast-loading, single-page landing experiences with compelling typography, high-contrast calls to action, clear product narratives, and frictionless direct contact pipelines.",
    image: "/images/service-landing-page.webp",
    imageAlt: "High conversion landing page UI UX engineering on monitor",
    priceEstimate: "Est. from ₹6,000",
    features: [
      "High-Impact Above-the-Fold Engagement",
      "Direct Email & WhatsApp Lead Capture Pipelines",
      "Micro-animations & Smooth Scroll Traversal",
      "Ultra-Fast Core Web Vitals & Accessibility (a11y)",
      "Contact Form Integration (Formspree / Mailto)"
    ],
    technologies: ["React", "Vite", "Modern CSS", "Accessibility (a11y)"]
  },
  {
    id: "react-frontend",
    title: "React Frontend Development",
    tagline: "Dynamic, component-driven web interfaces built with modern React.js.",
    description: "Developing clean, reusable React component systems, predictable state management with React Hooks, responsive layouts with CSS Grid/Flexbox, and seamless RESTful API data integrations.",
    image: "/images/service-react-frontend.webp",
    imageAlt: "Modern frontend software engineering workstation and user interface code",
    priceEstimate: "Est. from ₹10,000",
    features: [
      "Modular React 18 Component Architecture",
      "RESTful API & Axios Client Integration",
      "Responsive Layouts with CSS Grid & Flexbox",
      "Custom Interactive Modals, Tabs & Drawers",
      "Clean Cross-Browser & Cross-Device Compatibility"
    ],
    technologies: ["React", "JavaScript (ES6+)", "CSS3", "Axios", "Vite"]
  },
  {
    id: "backend-dev",
    title: "Java Spring Boot Backend Development",
    tagline: "Robust, secure REST APIs and microservice backends built with Java & Spring Boot.",
    description: "Engineering dependable server-side architectures, RESTful API endpoints, Spring Data JPA / Hibernate persistence, transactional security, and PostgreSQL/MySQL relational database schemas.",
    image: "/images/service-backend-dev.webp",
    imageAlt: "Java Spring Boot server code on monitor with dark terminal and backend architecture",
    priceEstimate: "Est. from ₹15,000",
    features: [
      "Spring Boot 3.x RESTful Web Services",
      "Spring Data JPA & Hibernate ORM Persistence",
      "Relational Database Modeling (PostgreSQL / MySQL)",
      "Declarative Transactions (@Transactional) & Error Handling",
      "API Testing with Postman & Clear Documentation"
    ],
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "REST APIs"]
  },
  {
    id: "web-app",
    title: "Custom Web Applications",
    tagline: "Full-stack web applications with robust backend APIs and dynamic interfaces.",
    description: "End-to-end full-stack web applications pairing Java Spring Boot backends and RESTful APIs with dynamic React interfaces, secure relational database persistence, and containerized deployment.",
    image: "/images/service-web-app.webp",
    imageAlt: "Full stack web application and REST API dashboard on dual monitors",
    priceEstimate: "Est. from ₹20,000",
    features: [
      "Full-Stack Architecture (Spring Boot Backend + React Frontend)",
      "Custom Business Domain Logic & Multi-Module Workflows",
      "Relational Data Persistence with PostgreSQL / MySQL",
      "Docker Multi-Stage Containerization",
      "Role-Based Access Control & Secure Authorization"
    ],
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker"]
  }
];

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "MG College of Engineering",
    location: "Vandithadam, Trivandrum",
    period: "2021 – 2025",
    focus: "Core Computer Science, Data Structures & Algorithms, OOP, Software Engineering, Database Management Systems."
  },
  {
    degree: "Higher Secondary (HSE) — Computer Science & Mathematics",
    institution: "St Joseph's HSS General Hospital",
    location: "General Hospital Jn., Trivandrum",
    period: "2019 – 2021",
    focus: "Mathematics, Computer Science, Physics, Chemistry."
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "St Mary's HSS Pattom",
    location: "Pattom, Trivandrum",
    period: "2018 – 2019",
    focus: "General Secondary Education with distinction in Mathematics and Sciences."
  }
];

export const certifications = [
  {
    name: "Microservices with Java Spring Cloud",
    issuer: "Udemy",
    tag: "Microservices & Cloud"
  },
  {
    name: "Full Stack Java Development",
    issuer: "Kompetenzen Technologies",
    tag: "Full Stack Java"
  },
  {
    name: "Data Science with Python",
    issuer: "TechMagi",
    tag: "Data Science"
  },
  {
    name: "Python Django Framework",
    issuer: "Cadpoint",
    tag: "Web Development"
  }
];

export const achievements = [
  {
    title: "Sports Vice President",
    organization: "MG College of Engineering",
    description:
      "Elected to student leadership to coordinate athletic meets, inter-college sports tournaments, and team logistics for hundreds of participating students."
  },
  {
    title: "Head Boy for Class 10",
    organization: "St Mary's HSS Pattom",
    description:
      "Selected as Head Boy for Class 10 at St Mary's HSS Pattom; served the school leadership for one year."
  }
];

export const codeBroData = {
  brand: "CODE BRO",
  tagline: "Build. Innovate. Elevate.",
  summary:
    "Professional freelance web development, modern frontend engineering, and custom web applications for businesses, startups, and individuals.",
  whatsappUrl: "https://wa.me/919207591476?text=Hi%20Athul,%20I'm%20interested%20in%20CODE%20BRO%20web%20development%20services.",
  email: "athulkrishnams027@gmail.com",
  packages: [
    {
      id: "starter",
      name: "Starter Website",
      price: "₹7,999",
      period: "One-time",
      badge: "Best for Portfolios & Individuals",
      description: "Clean, fast, high-converting responsive website for professionals, portfolios, or small businesses.",
      deliveryTime: "4 - 7 Business Days",
      popular: false,
      features: [
        "1 to 5 Bespoke Responsive Pages",
        "Modern Component UI (React / HTML5 / CSS3)",
        "Mobile-first, Zero Horizontal Overflow",
        "Direct Contact Form & WhatsApp Integration",
        "Technical SEO & Social Media Preview Tags",
        "Free Fast Hosting Setup on Vercel / Netlify",
        "1 Month Free Bug Fixing Support"
      ]
    },
    {
      id: "professional",
      name: "Professional Website",
      price: "₹17,999",
      period: "One-time",
      badge: "Most Popular for Businesses",
      description: "Feature-rich website with bespoke design, animations, dynamic sections, and lead capture systems.",
      deliveryTime: "7 - 14 Business Days",
      popular: true,
      features: [
        "Up to 10 Tailored Responsive Pages",
        "Custom UI/UX Designed for High Conversions",
        "Interactive Animations & Micro-interactions",
        "Lead Capture Funnels & Email Notifications",
        "Dynamic Content / Gallery / Blog Modules",
        "Speed & Core Web Vitals Optimization",
        "Domain & DNS Configuration Assistance",
        "2 Months Dedicated Bug & Revision Support"
      ]
    },
    {
      id: "premium",
      name: "Premium Web Application",
      price: "₹34,999+",
      period: "Custom Scope",
      badge: "Full-Stack Enterprise Solution",
      description: "End-to-end full-stack web application with backend REST APIs, secure database, user authentication, and admin control panel.",
      deliveryTime: "15 - 30 Business Days",
      popular: false,
      features: [
        "Full-Stack Architecture (Spring Boot Backend + React Frontend)",
        "Secure User Authentication & RBAC Access Control",
        "Relational Database Schema (PostgreSQL / MySQL)",
        "Custom Administrative Control Dashboard",
        "REST API Layer with Robust Validation & Error Handling",
        "Docker Containerization & Production Cloud Deployment",
        "Comprehensive API Documentation & Postman Collections",
        "3 Months Enterprise Maintenance & Priority SLA"
      ]
    }
  ],
  maintenancePlans: [
    {
      id: "basic-care",
      name: "Basic Care",
      price: "₹499",
      period: "/ month",
      description: "Essential upkeep to keep your website secure, running, and updated.",
      features: [
        "Monthly Security & Dependency Updates",
        "Automated Monthly Cloud Backups",
        "24/7 Uptime Monitoring & Alerts",
        "Minor Text & Image Content Updates (1 hr/mo)",
        "Email Support within 48 Hours"
      ]
    },
    {
      id: "standard-support",
      name: "Standard Support",
      price: "₹999",
      period: "/ month",
      badge: "Recommended",
      description: "Proactive maintenance, performance tuning, and regular content adjustments.",
      features: [
        "Bi-weekly Security & Dependency Audits",
        "Weekly Cloud Backups & Instant Restore",
        "Speed & Core Web Vitals Optimization",
        "Up to 3 Hours Monthly Development Tweaks",
        "Form & Integration Diagnostics",
        "Priority Support Response within 24 Hours"
      ]
    },
    {
      id: "premium-retainer",
      name: "Premium Retainer",
      price: "₹1,999",
      period: "/ month",
      description: "Dedicated developer on call for continuous feature development and high uptime.",
      features: [
        "Weekly Health Audits & Continuous Updates",
        "Daily Cloud Backups & Zero-Downtime Rollbacks",
        "Up to 8 Hours Monthly Feature Engineering",
        "New Page Creation & Major Layout Updates",
        "Database Maintenance & API Health Checks",
        "Dedicated WhatsApp & Priority Support"
      ]
    }
  ],
  addOns: [
    {
      title: "Payment Gateway Integration",
      price: "₹3,999",
      desc: "Razorpay / Stripe integration with instant webhook payment verification."
    },
    {
      title: "Custom Domain & DNS Setup",
      price: "₹1,499",
      desc: "Complete domain registration assistance, Cloudflare SSL setup, and email routing."
    },
    {
      title: "Interactive Admin Dashboard",
      price: "₹7,999",
      desc: "Password-protected administrative panel to view inquiries, manage content, and export leads."
    },
    {
      title: "Multi-Language Localization",
      price: "₹4,999",
      desc: "Dual-language support (English + Regional/Global Language) with instant toggle."
    },
    {
      title: "WhatsApp Live Chat Widget",
      price: "₹999",
      desc: "Floating interactive WhatsApp chat trigger with custom pre-filled message."
    },
    {
      title: "Advanced Google Analytics 4 & Meta Pixel",
      price: "₹1,999",
      desc: "Custom conversion events, form submission tracking, and traffic analytics."
    }
  ]
};

export const codeSample = {
  filename: "PetShopController.java",
  language: "java",
  code: `@RestController
@RequestMapping("/api/v1/pet-shops")
@RequiredArgsConstructor
public class PetShopController {

    private final PetShopRegistrationService registrationService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<RegistrationResponse> registerPetShop(
            @Valid @RequestBody PetShopRegistrationRequest request) {
        RegistrationResponse response = registrationService.processRegistration(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/{id}/status")
    public ResponseEntity<VerificationStatusDto> getApplicationStatus(
            @PathVariable("id") Long id) {
        return ResponseEntity.ok(registrationService.fetchStatus(id));
    }
}`
};

export const homeCodeTabs = [
  {
    id: "java",
    label: "Java 17",
    filename: "AnimalService.java",
    badge: "Core Backend",
    code: `package com.athul.animalhusbandry.service;

import com.athul.animalhusbandry.model.AnimalRecord;
import com.athul.animalhusbandry.repository.AnimalRepository;
import com.athul.animalhusbandry.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class AnimalService {

    private final AnimalRepository animalRepository;

    public AnimalService(AnimalRepository animalRepository) {
        this.animalRepository = animalRepository;
    }

    @Transactional
    public AnimalRecord registerAnimal(AnimalRecord record) {
        record.setRegistrationTimestamp(LocalDateTime.now());
        record.setVaccinationStatus("SCHEDULED");
        return animalRepository.save(record);
    }

    public List<AnimalRecord> findPendingHealthChecks() {
        return animalRepository.findAll().stream()
            .filter(a -> "PENDING".equalsIgnoreCase(a.getHealthCheckStatus()))
            .sorted((a, b) -> a.getRegistrationTimestamp().compareTo(b.getRegistrationTimestamp()))
            .toList();
    }
}`
  },
  {
    id: "spring",
    label: "Spring Boot",
    filename: "SecurityConfig.java",
    badge: "Security & Auth",
    code: `package com.athul.platform.config;

import com.athul.platform.security.JwtAuthenticationFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthFilter) {
        this.jwtAuthFilter = jwtAuthFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/auth/**", "/actuator/health").permitAll()
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
            .build();
    }
}`
  },
  {
    id: "sql",
    label: "SQL / PostgreSQL",
    filename: "schema_analytics.sql",
    badge: "Database",
    code: `-- Animal Husbandry & Analytical Lab Relational Schema
CREATE TABLE IF NOT EXISTS sample_batches (
    batch_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    facility_id BIGINT NOT NULL REFERENCES facilities(id) ON DELETE CASCADE,
    batch_code VARCHAR(32) UNIQUE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'RECEIVED',
    sample_count INTEGER NOT NULL CHECK (sample_count > 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sample_batches_facility_status 
    ON sample_batches (facility_id, status);

-- Analytical aggregation with window functions
SELECT 
    f.name AS facility_name,
    COUNT(sb.batch_id) AS total_batches,
    COUNT(CASE WHEN sb.status = 'COMPLETED' THEN 1 END) AS completed_batches,
    ROUND(AVG(sb.sample_count), 2) AS avg_samples_per_batch
FROM facilities f
LEFT JOIN sample_batches sb ON f.id = sb.facility_id
GROUP BY f.id, f.name
ORDER BY total_batches DESC;`
  },
  {
    id: "react",
    label: "React",
    filename: "SystemMetrics.jsx",
    badge: "Full Stack UI",
    code: `import React, { useState, useEffect } from 'react';
import { Activity, Database, ShieldCheck } from 'lucide-react';

export default function SystemMetrics({ serviceId }) {
  const [metrics, setMetrics] = useState({ latency: 42, uptime: '99.98%', status: 'HEALTHY' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchHealth = async () => {
      try {
        const res = await fetch(\`/api/v1/metrics/\${serviceId}\`);
        if (res.ok && mounted) {
          const data = await res.json();
          setMetrics(data);
        }
      } catch (err) {
        console.error("Metric polling paused:", err);
      }
    };
    fetchHealth();
    return () => { mounted = false; };
  }, [serviceId]);

  return (
    <div className="metrics-card">
      <div className="status-indicator online">
        <ShieldCheck size={16} /> <span>{metrics.status}</span>
      </div>
      <div className="metric-row">
        <span>Latency: <strong>{metrics.latency} ms</strong></span>
        <span>Uptime: <strong>{metrics.uptime}</strong></span>
      </div>
    </div>
  );
}`
  }
];
