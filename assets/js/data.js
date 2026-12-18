export const INTERNSHIP_TRACKS = [
  {
    id: 'fullstack-mern',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & Web Dev',
    title: 'Full-Stack Web Engineering (MERN + Next.js)',
    badge: 'Most Popular',
    badgeTone: 'indigo',
    duration: '6 / 8 / 12 Weeks',
    mode: '100% Remote • Live + Recorded',
    eligibility: 'B.Tech CSE / IT (2nd–4th Year)',
    outcome: 'Production SaaS Capstone + GitHub Portfolio + LOR',
    summary:
      'Build scalable REST/GraphQL APIs, React/Next.js interfaces, JWT authentication, and cloud-deployed full-stack web apps with weekly mentor code reviews.',
    stack: ['HTML5 / CSS3', 'JavaScript ES6+', 'React / Next.js', 'Node.js', 'MongoDB'],
    syllabus: [
      { week: 'Week 1', topic: 'Semantic HTML5, Modern CSS Grid/Flexbox, Responsive Architecture & Git Flow' },
      { week: 'Week 2', topic: 'Modern JavaScript ES6+, Async/Await, Fetch APIs & Browser Performance' },
      { week: 'Week 3', topic: 'React Components, Hooks, State Management & Accessible UI Patterns' },
      { week: 'Week 4', topic: 'Node.js, Express REST APIs, MongoDB Schema Design & JWT Auth' },
      { week: 'Week 5–6', topic: 'Capstone Build: Role-Based Student/Enterprise Web App + Live Deployment' },
      { week: 'Week 7–8 (Ext)', topic: 'Testing, CI/CD, Performance Optimization & Mock Technical Interviews' }
    ]
  },
  {
    id: 'java-springboot',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & Web Dev',
    title: 'Enterprise Java & Spring Boot Backend',
    badge: 'MNC Hiring Track',
    badgeTone: 'emerald',
    duration: '6 / 8 Weeks',
    mode: '100% Remote • Mentor-Led',
    eligibility: 'B.Tech CSE / IT / ECE (2nd–4th Year)',
    outcome: 'Microservices Project + SQL Mastery + Certificate',
    summary:
      'Master Core Java, OOPs, JDBC, Spring Boot REST APIs, MySQL/PostgreSQL, and clean backend architecture targeted at top Indian IT recruiters.',
    stack: ['Core Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Postman'],
    syllabus: [
      { week: 'Week 1', topic: 'Java OOPs, Collections Framework, Exception Handling & Streams' },
      { week: 'Week 2', topic: 'Relational Database Design, Complex SQL Queries & Indexing' },
      { week: 'Week 3', topic: 'Spring Boot Architecture, Dependency Injection & Spring Data JPA' },
      { week: 'Week 4', topic: 'Spring Security, Role-Based Access & Input Validation' },
      { week: 'Week 5–6', topic: 'Capstone Build: E-Commerce / Campus Placement Portal Backend + Swagger Docs' }
    ]
  },
  {
    id: 'mobile-app-dev',
    category: 'fullstack',
    categoryLabel: 'Apps & Web Dev',
    title: 'Mobile App Development (Android, iOS & Flutter)',
    badge: 'Apps & Play Store',
    badgeTone: 'indigo',
    duration: '1–3 Months',
    mode: '100% Remote • Live + Recorded',
    eligibility: 'B.Tech CSE / IT / ECE (1st–4th Year)',
    outcome: 'Live Android/iOS App Build + API Integration + Certificate',
    summary:
      'Build cross-platform Android & iOS mobile applications using Flutter / React Native, REST APIs, Firebase auth, and Play Store release workflows.',
    stack: ['Flutter / Dart', 'React Native', 'Firebase', 'REST APIs', 'Play Store'],
    syllabus: [
      { week: 'Week 1', topic: 'Mobile UI Layouts, Navigation, Widgets & Responsive Screen Architecture' },
      { week: 'Week 2', topic: 'State Management, Local Storage & Form Validation' },
      { week: 'Week 3', topic: 'Firebase Auth, Push Notifications & Live REST API Integration' },
      { week: 'Week 4–6', topic: 'Capstone Build: E-Commerce / Service Booking Mobile App + APK/Store Release' }
    ]
  },
  {
    id: 'ai-ml-python',
    category: 'ai-data',
    categoryLabel: 'AI, ML & Data Science',
    title: 'AI, Machine Learning & GenAI Applications',
    badge: 'High Demand',
    badgeTone: 'indigo',
    duration: '6 / 8 / 12 Weeks',
    mode: '100% Remote • Live Labs',
    eligibility: 'B.Tech CSE / AI-DS / IT / ECE',
    outcome: '3 ML Models + Deployed AI Web App + Certificate',
    summary:
      'Go from Python & NumPy/Pandas fundamentals to supervised/unsupervised ML models, NLP pipelines, and modern LLM-powered web integrations.',
    stack: ['Python', 'Scikit-Learn', 'Pandas', 'FastAPI', 'GenAI APIs'],
    syllabus: [
      { week: 'Week 1', topic: 'Python for Data Science, NumPy Vectorization & Pandas Data Cleaning' },
      { week: 'Week 2', topic: 'Exploratory Data Analysis, Feature Engineering & Visualization' },
      { week: 'Week 3', topic: 'Supervised Learning: Regression, Trees, Random Forests & Model Evaluation' },
      { week: 'Week 4', topic: 'NLP Basics, Vector Embeddings & Prompt Engineering Workflows' },
      { week: 'Week 5–6', topic: 'Capstone Build: Predictive Analytics / AI Resume Screener via FastAPI' }
    ]
  },
  {
    id: 'data-analytics',
    category: 'ai-data',
    categoryLabel: 'AI, ML & Data Science',
    title: 'Data Analytics, SQL & Business Intelligence',
    badge: 'Beginner Friendly',
    badgeTone: 'emerald',
    duration: '4 / 6 Weeks',
    mode: '100% Remote • Guided Cohort',
    eligibility: 'B.Tech All Branches (1st–4th Year)',
    outcome: 'Interactive BI Dashboard + SQL Case Study',
    summary:
      'Learn practical SQL querying, Python data wrangling, Excel automation, and executive Power BI / dashboard storytelling using real business datasets.',
    stack: ['SQL', 'Python', 'Power BI', 'Excel', 'Statistics'],
    syllabus: [
      { week: 'Week 1', topic: 'Descriptive Statistics, Data Cleaning & Advanced Excel Modeling' },
      { week: 'Week 2', topic: 'SQL Joins, Window Functions, CTEs & Query Optimization' },
      { week: 'Week 3', topic: 'Python Pandas EDA & Automated Reporting Scripts' },
      { week: 'Week 4–6', topic: 'Capstone Build: End-to-End Sales & Operations Intelligence Dashboard' }
    ]
  },
  {
    id: 'dsa-placement',
    category: 'dsa-prep',
    categoryLabel: 'DSA & Placement Prep',
    title: 'DSA, C/C++/Java & Placement Readiness (Code2Crack)',
    badge: 'Campus Placement',
    badgeTone: 'amber',
    duration: '6 / 8 / 12 Weeks',
    mode: '100% Remote • Auto-Graded Labs',
    eligibility: 'B.Tech 2nd–4th Year (Placement Aspirants)',
    outcome: '150+ Solved Problems + Mock Drives + Certificate',
    summary:
      'Structured problem-solving roadmap covering Arrays, Trees, Graphs, Dynamic Programming, Aptitude, and company-specific coding assessments.',
    stack: ['C++ / Java / Python', 'DSA', 'SQL', 'Aptitude', 'Mock Interviews'],
    syllabus: [
      { week: 'Week 1', topic: 'Time/Space Complexity, Recursion, Arrays, Strings & Two-Pointer Patterns' },
      { week: 'Week 2', topic: 'Linked Lists, Stacks, Queues, Hashing & Sliding Window Mastery' },
      { week: 'Week 3', topic: 'Binary Trees, BSTs, Heaps & Priority Queues' },
      { week: 'Week 4', topic: 'Graphs (BFS/DFS/Shortest Path) & Dynamic Programming Foundations' },
      { week: 'Week 5–6', topic: 'Quantitative Aptitude, CS Fundamentals (OS/DBMS/CN) & Live Mock Drives' }
    ]
  },
  {
    id: 'cloud-cyber',
    category: 'cloud-cyber',
    categoryLabel: 'Cloud, Cyber & Networking',
    title: 'Cloud Infrastructure, Linux & Network Security',
    badge: 'Enterprise Backed',
    badgeTone: 'indigo',
    duration: '6 / 8 Weeks',
    mode: '100% Remote • Virtual Labs',
    eligibility: 'B.Tech CSE / IT / Cyber / ECE',
    outcome: 'Hardened Cloud Deployment + Security Audit Report',
    summary:
      'Backed by Techno Vision’s Pan-India IT infrastructure practice: learn Linux admin, TCP/IP networking, firewalls, endpoint security, and cloud deployment.',
    stack: ['Linux', 'AWS / Cloud', 'TCP/IP', 'Firewalls', 'Docker'],
    syllabus: [
      { week: 'Week 1', topic: 'Linux Administration, Shell Scripting, Permissions & Process Management' },
      { week: 'Week 2', topic: 'Enterprise Networking: Subnetting, DNS, Routing & Firewall Policies' },
      { week: 'Week 3', topic: 'Cloud Compute, Storage, IAM Security & Virtualization Concepts' },
      { week: 'Week 4', topic: 'Vulnerability Assessment, OWASP Top 10 & Endpoint Hardening' },
      { week: 'Week 5–6', topic: 'Capstone Build: Containerized Web App Deployment with SSL & Security Audit' }
    ]
  },
  {
    id: 'iot-embedded',
    category: 'iot-core',
    categoryLabel: 'IoT & Core Engineering',
    title: 'IoT, Embedded Systems & Smart Automation',
    badge: 'ECE / EEE / Mech',
    badgeTone: 'emerald',
    duration: '4 / 6 Weeks',
    mode: '100% Remote • Simulator + Cloud',
    eligibility: 'B.Tech ECE / EEE / EIE / Mechanical',
    outcome: 'Simulated IoT Telemetry Dashboard + Certificate',
    summary:
      'Designed for non-CS & core engineering B.Tech students: interface virtual sensors, MQTT/HTTP telemetry, and cloud dashboards without expensive lab hardware.',
    stack: ['Embedded C', 'ESP32 / Arduino Sim', 'MQTT', 'Node-RED', 'Cloud Dashboards'],
    syllabus: [
      { week: 'Week 1', topic: 'Microcontroller Architecture, Embedded C & Digital/Analog Interfacing' },
      { week: 'Week 2', topic: 'Sensor Protocols (I2C, SPI, UART) & Wokwi/Virtual Simulation Labs' },
      { week: 'Week 3', topic: 'IoT Networking with MQTT, Wi-Fi Telemetry & JSON Payloads' },
      { week: 'Week 4–6', topic: 'Capstone Build: Smart Energy / Environmental Monitoring Dashboard' }
    ]
  }
];

export const SAMPLE_CERTIFICATES = {
  'ATI-2026-BTECH-1042': {
    id: 'ATI-2026-BTECH-1042',
    studentName: 'Aarav Kumar Sharma',
    college: 'B.Tech CSE (6th Sem) • BIT Sindri / Pan-India Remote Cohort',
    track: 'Full-Stack Web Engineering (MERN + Next.js)',
    duration: '8 Weeks (May 2026 – July 2026)',
    grade: 'A+ (Distinction • Capstone Verified)',
    project: 'Remote Campus Placement & Assessment Tracker',
    issuedOn: '15 July 2026',
    signatory: 'Nikee Singh (CEO, Agile Tech Indian)'
  },
  'ATI-2026-BTECH-2089': {
    id: 'ATI-2026-BTECH-2089',
    studentName: 'Priya Nair',
    college: 'B.Tech AI & Data Science (4th Sem) • Bengaluru Remote Cohort',
    track: 'AI, Machine Learning & GenAI Applications',
    duration: '6 Weeks (June 2026 – July 2026)',
    grade: 'A (Verified Project Submission)',
    project: 'Smart Resume & Skill Gap Analyzer using Python & FastAPI',
    issuedOn: '28 July 2026',
    signatory: 'Nikee Singh (CEO, Agile Tech Indian)'
  },
  'ATI-2026-BTECH-3115': {
    id: 'ATI-2026-BTECH-3115',
    studentName: 'Rohan Verma',
    college: 'B.Tech ECE (6th Sem) • NIT Jamshedpur Remote Cohort',
    track: 'Cloud Infrastructure, Linux & Network Security',
    duration: '6 Weeks (May 2026 – June 2026)',
    grade: 'A+ (Distinction)',
    project: 'Hardened Multi-Tier Cloud App & Firewall Policy Audit',
    issuedOn: '30 June 2026',
    signatory: 'Nikee Singh (CEO, Agile Tech Indian)'
  }
};

export const SOFTWARE_SOLUTIONS = [
  {
    badge: 'Android & iOS Apps',
    badgeTone: 'indigo',
    title: 'Mobile App Development (Android & iOS)',
    description:
      'Custom native and cross-platform mobile apps for startups, retail, delivery, booking, education, and enterprise field teams.',
    deliverables: ['Flutter, React Native & Kotlin Apps', 'Payment Gateway, Maps & Push Alerts', 'Google Play & App Store Deployment']
  },
  {
    badge: 'Websites & Portals',
    badgeTone: 'emerald',
    title: 'Business Websites, E-Commerce & Web Apps',
    description:
      'Modern, mobile-first websites, custom web portals, online stores, and SEO-ready platforms built on React, Next.js, Node.js, Java, and Python.',
    deliverables: ['Corporate, Portfolio & E-Commerce Sites', 'Admin Dashboards & Booking Portals', 'Core Web Vitals & Technical SEO']
  },
  {
    badge: 'ERP, CRM & Payroll',
    badgeTone: 'indigo',
    title: 'CRM, Payroll, School & Business ERP',
    description:
      'All-type business management software tailored for schools, colleges, clinics, distributors, and multi-branch offices across India.',
    deliverables: ['Lead CRM, Attendance & HR Payroll', 'School / Hospital / Retail ERP Modules', 'Role-Based Multi-Branch Reporting']
  },
  {
    badge: 'Billing & Desktop',
    badgeTone: 'amber',
    title: 'Desktop, POS & GST Billing Software',
    description:
      'Fast offline-first and cloud-synced desktop billing, barcode inventory, and accounting software tailored for Indian retail and wholesale workflows.',
    deliverables: ['GST Invoicing & POS Billing Systems', 'Barcode Inventory & Stock Alerts', 'Windows / Cross-Platform Desktop Apps']
  },
  {
    badge: 'Cloud, APIs & AI',
    badgeTone: 'emerald',
    title: 'Cloud Migration, Custom APIs & AI Tools',
    description:
      'Connect apps, websites, and legacy tools with secure REST/GraphQL APIs, AI chatbots, BI analytics dashboards, and automated cloud backups.',
    deliverables: ['AWS / Linux Cloud Hosting & SSL', 'AI Chatbots & Automated Reports', 'NAS Virtualization & Disaster Backup']
  },
  {
    badge: 'All Licensed Software',
    badgeTone: 'amber',
    title: 'Commercial & Licensed Software Suite',
    description:
      'Genuine multi-brand software procurement, installation, licensing, and renewal support for offices, institutions, and remote teams.',
    deliverables: ['Microsoft 365, Windows & Adobe', 'Tally Prime & Busy Accounting', 'Total & Endpoint Antivirus Security']
  }
];

export const TECH_SUPPORT_CATEGORIES = {
  remote: {
    label: 'Remote & Managed IT',
    items: [
      {
        title: 'Pan-India Remote & Same-Day IT Support',
        desc: 'Rapid troubleshooting for OS issues, software errors, email/domain configuration, and remote workforce enablement across India.',
        tags: ['Remote Helpdesk', 'Same-Day Resolution', 'SLA Support']
      },
      {
        title: 'Deployment & System Integration',
        desc: 'End-to-end rollout of office workstations, printers, domain controllers, and business software with minimal downtime.',
        tags: ['Workstation Rollout', 'OS & Driver Setup', 'Backup Engineer']
      },
      {
        title: 'Managed IT & AMC Contracts',
        desc: 'Proactive preventive maintenance, asset health checks, patch management, and dedicated backup engineer coverage.',
        tags: ['Annual Maintenance', 'Preventive Audits', 'Priority Desk']
      }
    ]
  },
  network: {
    label: 'Networking & Cybersecurity',
    items: [
      {
        title: 'Structured Networking & Domains',
        desc: 'Simple, reliable LAN/WAN routing, Wi-Fi coverage design, switching, and corporate domain management for offices and campuses.',
        tags: ['LAN / Wi-Fi', 'Routers & Switches', 'Domain Management']
      },
      {
        title: 'Firewalls & Endpoint Security',
        desc: 'Perimeter firewall policies, malware defense, and endpoint security hardening to safeguard critical business & client data.',
        tags: ['Firewall Rules', 'Endpoint Security', 'Zero-Trust Basics']
      },
      {
        title: 'Datacenter, Virtualization & Backup',
        desc: 'Server/rack consolidation, NAS storage configuration, virtualization, and automated disaster-recovery backup pipelines.',
        tags: ['NAS Storage', 'Virtualization', 'Automated Backups']
      }
    ]
  },
  hardware: {
    label: 'Hardware, Servers & Power',
    items: [
      {
        title: 'Laptops, Desktops & Assembled PCs',
        desc: 'Multi-brand procurement, custom workstation builds, thin clients, and component upgrades tailored to team budgets.',
        tags: ['Laptops & Desktops', 'Custom PCs', 'Thin Clients']
      },
      {
        title: 'Servers, Racks & Office Peripherals',
        desc: 'Enterprise servers, rack mounting, printers, scanners, copiers, and multi-function office hardware support.',
        tags: ['Servers & Racks', 'Printers & Scanners', 'Copiers & FAX']
      },
      {
        title: 'Online / Offline UPS & Power Continuity',
        desc: 'Uninterrupted power backup sizing and support to keep critical servers, networking gear, and workstations online.',
        tags: ['Online UPS', 'Offline UPS', 'Power Resilience']
      }
    ]
  }
};

export const FAQS = [
  {
    q: 'What software solutions and tech support services does Agile Tech Indian provide?',
    a: 'Backed by Techno Vision (GST & MSME registered), we deliver custom Website Development, SEO, CRM, Payroll & ERP systems, Cloud & NAS backup solutions, licensed software (Microsoft, Adobe, Tally, Busy), and all-type Pan-India tech support including laptops/desktops, servers, networking, firewalls, endpoint security, UPS, and managed IT AMC.'
  },
  {
    q: 'Do you also provide B.Tech remote internships and verified certificates?',
    a: 'Yes! Alongside our software and IT support operations, we provide 1–3 Months Remote / Work From Home Internships for B.Tech students across India (starting at just ₹499 one-time registration) with official Offer Letters, LMS training, live project evaluation, and ID-verifiable Completion Certificates.'
  },
  {
    q: 'How do the 2 phases and stipend eligibility work in the internship program?',
    a: 'In Phase 1, you complete assigned LMS training modules and submit a dummy project for technical verification. Once our team approves your dummy project, Phase 2 assigns live client project work — performance-based stipend (up to ₹18,500/month) applies only after verified real client work completion (not during the training module), along with certificate eligibility.'
  },
  {
    q: 'How can businesses or colleges request tech support, custom software, or a bulk internship MoU?',
    a: 'Contact CEO Nikee Singh and our support desk directly at +91 9304879698 or technovisionjsr@gmail.com, or submit the Quick Request form on this page for same-day callback and quotation.'
  },
  {
    q: 'How can recruiters or colleges verify an Agile Tech Indian certificate?',
    a: 'Every certificate carries a unique verification ID (for example, ATI-2026-BTECH-1042). Enter the ID in the Certificate Verification section on this page to view the authenticated intern name, track, project, issue date, and signatory.'
  },
  {
    q: 'What are the official payment / bank transfer details?',
    a: 'All official fee and enterprise IT transfers use our verified Union Bank of India corporate account (Account Name: TECHNOVISION, A/c No: 505901010001926, Branch & IFSC: SSI Jamshedpur, UBIN0550591).'
  }
];

export const OFFICE_GALLERY = [
  {
    src: 'assets/images/office/office-11.jpg',
    alt: 'Agile Tech Indian and Techno Vision reception desk and visitor lounge in Indiranagar, Bengaluru',
    caption: 'Indiranagar HQ Reception & Lounge'
  },
  {
    src: 'assets/images/office/office-04.jpg',
    alt: 'Modern conference and technical interview room with ergonomic seating',
    caption: 'Technical Review & Mock Interview Room'
  },
  {
    src: 'assets/images/office/office-08.jpg',
    alt: 'Engineering workstations with blue acoustic privacy partitions and natural daylight',
    caption: 'Core Engineering & Mentor Floor'
  },
  {
    src: 'assets/images/office/office-09.jpg',
    alt: 'Co-working innovation wall featuring modern monochrome tech illustration',
    caption: 'Co-Working & Sprint Collaboration Zone'
  },
  {
    src: 'assets/images/office/office-10.jpg',
    alt: 'Bright yellow creative lightbulb network mural beside glass conference partition',
    caption: 'Creative Innovation Hub — Indiranagar'
  },
  {
    src: 'assets/images/office/office-02.jpg',
    alt: 'Private mentorship and counseling cabin overlooking trees in Bengaluru',
    caption: '1-on-1 Mentorship & Counseling Cabin'
  }
];

export const PORTAL_QUIZ = [
  {
    id: 1,
    category: 'DSA & Complexity',
    question: 'What is the worst-case time complexity of searching for an element in a balanced Binary Search Tree (such as an AVL tree) with N nodes?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    answerIndex: 1,
    explanation: 'A balanced BST keeps height logarithmic (h = O(log N)), so search compares one node per level in O(log N) worst-case time.'
  },
  {
    id: 2,
    category: 'Web & HTTP',
    question: 'Which HTTP status code is most appropriate when a REST API successfully creates a new internship application resource?',
    options: ['200 OK', '201 Created', '204 No Content', '302 Found'],
    answerIndex: 1,
    explanation: '201 Created indicates that the request succeeded and led to the creation of one or more new resources.'
  },
  {
    id: 3,
    category: 'SQL & Databases',
    question: 'Which SQL clause filters grouped aggregate results (such as COUNT(*) > 3) after GROUP BY is evaluated?',
    options: ['WHERE', 'ORDER BY', 'HAVING', 'DISTINCT'],
    answerIndex: 2,
    explanation: 'WHERE filters individual rows before grouping; HAVING filters groups produced by GROUP BY.'
  },
  {
    id: 4,
    category: 'Networking & Security',
    question: 'Which protocol operates at the Transport Layer (Layer 4) and guarantees ordered, reliable delivery using acknowledgments?',
    options: ['UDP', 'IP', 'TCP', 'ICMP'],
    answerIndex: 2,
    explanation: 'TCP (Transmission Control Protocol) provides reliable, ordered, error-checked delivery via handshakes and acknowledgments.'
  },
  {
    id: 5,
    category: 'Python & AI',
    question: 'In machine learning, which metric is most informative when evaluating a binary classifier on a heavily imbalanced fraud dataset?',
    options: ['Raw Accuracy alone', 'Precision, Recall & F1-Score', 'Training Loss only', 'Number of features'],
    answerIndex: 1,
    explanation: 'On imbalanced datasets, predicting the majority class yields high accuracy while failing minority detection; Precision, Recall, and F1-Score capture the real tradeoff.'
  }
];
