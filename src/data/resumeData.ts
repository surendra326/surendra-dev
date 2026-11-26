export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  isCurrent?: boolean;
  highlights: string[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  domain?: string;
  url?: string;
  description: string;
  category: 'ERP & DMS' | 'CRM' | 'EdTech' | 'E-Commerce' | 'Real Estate' | 'Healthcare' | 'Social & B2B' | 'AgriTech & Fintech' | 'Hospitality' | 'All';
  impact?: string;
  techStack: string[];
  featured?: boolean;
  isEnterprise?: boolean;
  statusBadge?: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level?: number; icon?: string }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  tags: string[];
  features: string[];
  color: string;
}

export const resumeData = {
  personal: {
    name: 'Surendra Kumar',
    title: 'Senior Full Stack & Mobile App Developer',
    subtitle: 'Enterprise ERPs • Custom CRMs • Mobile Apps • Full Stack Web Systems',
    experienceYears: '4+',
    location: 'Lucknow • Bhadohi • Varanasi, India',
    phone: '+91 6307220490',
    email: 'surendrakr1212@gmail.com',
    linkedin: 'https://www.linkedin.com/in/surendra-kumar-b47599218?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    github: 'https://github.com/surendrakumar',
    education: {
      degree: 'BCA (Bachelor of Computer Applications)',
      year: '2018',
      status: 'Graduated'
    },
    bio: 'Senior Full Stack & Mobile App Engineer with 4+ years of hands-on expertise building enterprise-grade software. Specialized in developing robust Enterprise ERP systems (HRMS, Inventory, School/College, Hospital HMS), Custom CRMs, and Cross-Platform Mobile Applications in React Native (iOS & Android), alongside modern web applications using PHP Laravel, Next.js, Inertia.js, React.js, and Node.js.',
    summary: 'Accomplished Senior Full Stack Developer & Mobile App Engineer based in Lucknow, Bhadohi & Varanasi (Uttar Pradesh). Proven track record leading end-to-end engineering of high-scale Enterprise ERPs (HRMS, Inventory & Warehouse Management, School/College ERP, Hospital HMS), Custom Real Estate & Sales CRMs, cross-platform mobile apps using React Native, and live production web platforms like TutorInCity, TuitionMentor, Lawrence Classes, and Pakka DMS with Stripe & AI integrations.',
    stats: [
      { label: 'Years Experience', value: '4+' },
      { label: 'Projects Delivered', value: '35+' },
      { label: 'Manual Effort Reduced', value: '40%' },
      { label: 'Client Satisfaction', value: '100%' },
    ]
  },

  services: [
    {
      id: 'enterprise-erp',
      title: 'Enterprise ERP Systems',
      subtitle: 'Automated Operations & Multi-Branch Workflows',
      description: 'End-to-end custom ERP solutions engineered to streamline complex business workflows, multi-warehouse stock management, employee lifecycle & billing.',
      iconName: 'Layers',
      tags: ['HRMS & Payroll', 'Inventory & Warehouse', 'School & College ERP', 'Hospital HMS (OPD/IPD)', 'Distribution DMS'],
      features: [
        'Multi-branch real-time data sync & role-based access control (RBAC)',
        'Automated invoicing, accounting ledgers & tax compliance',
        'Biometric & GPS geo-attendance tracking with automated payroll',
        'Real-time stock audit, batch tracking & barcode/QR scanner integration'
      ],
      color: 'from-indigo-500 to-cyan-500'
    },
    {
      id: 'custom-crm',
      title: 'Custom CRM & Sales Pipelines',
      subtitle: 'High-Conversion Lead & Client Management',
      description: 'Tailored CRM platforms designed to capture leads across multi-channel campaigns, automate sales pipelines, and power proactive customer relationships.',
      iconName: 'Users',
      tags: ['Real Estate CRM', 'Sales Automation', 'WhatsApp & Email Triggers', 'Broker Networks', 'Deal Pipelines'],
      features: [
        'Automated multi-channel lead ingestion (Meta Ads, Google, Website forms)',
        'WhatsApp Cloud API automated follow-up sequences & chat triggers',
        'Site visit scheduling, client meeting logs & deal stage tracking',
        'Performance analytics, sales representative quotas & commissions'
      ],
      color: 'from-cyan-500 to-emerald-500'
    },
    {
      id: 'mobile-apps',
      title: 'Mobile App Development',
      subtitle: 'Cross-Platform iOS & Android with React Native',
      description: 'High-performance mobile applications built with React Native and Expo, engineered with smooth 60fps UI, native device integrations, push notifications, and offline data sync.',
      iconName: 'Smartphone',
      tags: ['React Native', 'Expo', 'iOS & Android', 'Offline SQLite', 'Push Notifications', 'Native Hardware APIs'],
      features: [
        'Cross-platform mobile apps for ERP, CRM & field workforce tracking',
        'Integrated device camera scanning (Barcode/QR code) & GPS geo-fencing',
        'Offline-first local storage architecture with cloud REST API synchronization',
        'Fluid animations, responsive mobile design & cross-platform publishing'
      ],
      color: 'from-amber-500 to-rose-500'
    },
    {
      id: 'web-apps',
      title: 'Modern Web Apps & SaaS',
      subtitle: 'High-Concurrency Next.js & Laravel Architecture',
      description: 'Scalable, secure, and lightning-fast web applications built with Next.js, React, Inertia.js, and PHP Laravel backed by AI APIs and payment systems.',
      iconName: 'Globe',
      tags: ['Next.js 15 & React 19', 'PHP Laravel', 'Inertia.js SPA', 'AI APIs (Gemini/OpenAI)', 'Stripe & Razorpay'],
      features: [
        'Microservices & RESTful API architecture built for high concurrency',
        'AI-driven features using OpenAI, Claude, and Gemini API endpoints',
        'Stripe & Razorpay international payment gateway integrations',
        'Modern responsive UI with Tailwind CSS, SSR, and dynamic caching'
      ],
      color: 'from-purple-500 to-indigo-500'
    }
  ] as ServiceItem[],

  experiences: [
    {
      company: 'Jamtech Technologies Pvt. Ltd.',
      role: 'Senior Full-Stack & AI Developer',
      period: '2024 – Present',
      location: 'Lucknow, India',
      isCurrent: true,
      highlights: [
        'Building Enterprise ERPs, SaaS platforms, AI tools, and React Native mobile applications end to end.',
        'Developing AI-driven features using OpenAI, Claude, and Gemini APIs.',
        'Working across the full stack in Next.js, Laravel, Inertia.js, React, and React Native.',
        'Developing and maintaining Laravel-based applications with scalable backend architectures.',
        'Implemented complex role-based authentication and authorization systems (RBAC).',
        'Optimized database schemas and queries, significantly improving application performance.'
      ],
      skills: ['Laravel', 'Next.js', 'React Native (iOS & Android)', 'Inertia.js', 'AI APIs', 'React.js', 'PHP', 'REST APIs', 'RBAC', 'MySQL']
    },
    {
      company: 'Wismad Consulting Pvt. Ltd.',
      role: 'Software Engineer',
      period: 'May 2023 – Jun 2024',
      location: 'India',
      highlights: [
        'Enhanced Laravel projects for Real Estate, E-Learning, and E-Commerce domains.',
        'Built comprehensive admin dashboards, reporting modules, and backend management systems.',
        'Integrated secure Stripe payment systems and third-party APIs.',
        'Designed and optimized MySQL schemas for high-concurrency environments.'
      ],
      skills: ['Laravel', 'Stripe Integration', 'Real Estate Platforms', 'E-Learning LMS', 'MySQL']
    },
    {
      company: 'WebVire Software Solutions',
      role: 'Software Engineer',
      period: 'Mar 2022 – May 2023',
      location: 'India',
      highlights: [
        'Developed Laravel and CodeIgniter applications using MVC architecture.',
        'Built core backend modules and responsive UI pages using JavaScript/jQuery.',
        'Supported production deployment workflows and version control management using Git.'
      ],
      skills: ['CodeIgniter', 'Laravel', 'JavaScript', 'jQuery', 'Git', 'MVC']
    }
  ] as ExperienceItem[],

  projects: [
    // --- 1. ENTERPRISE ERPs & CRMs (Client Systems - No Public URL) ---
    {
      id: 'hrms-erp',
      title: 'HRMS – Human Resource Management System',
      description: 'Comprehensive Enterprise HRMS engineered for workforce operations. Features biometric & GPS geo-fencing attendance tracking, multi-tier leave approval hierarchies, automated monthly payroll engine with tax calculations & payslips, employee lifecycle onboarding, and department analytics.',
      category: 'ERP & DMS',
      impact: 'Automated end-to-end payroll & attendance tracking for 500+ employees',
      techStack: ['Laravel', 'React.js', 'MySQL', 'REST APIs', 'Tailwind CSS', 'PDF & Excel Export'],
      featured: true,
      isEnterprise: true,
      statusBadge: 'Enterprise HRMS'
    },
    {
      id: 'inventory-warehouse-erp',
      title: 'Inventory & Warehouse Management ERP',
      description: 'Enterprise multi-warehouse ERP system for real-time inventory visibility. Includes automated minimum-stock reorder triggers, batch/lot tracking, barcode & QR scanner support, vendor purchase orders, dispatch logistics, and multi-location transfer auditing.',
      category: 'ERP & DMS',
      impact: 'Reduced stock discrepancies by 40% & automated multi-branch stock audits',
      techStack: ['Laravel', 'Inertia.js', 'React.js', 'MySQL', 'Redis', 'REST APIs'],
      featured: true,
      isEnterprise: true,
      statusBadge: 'Enterprise ERP'
    },
    {
      id: 'school-college-erp',
      title: 'School & College Management ERP',
      description: 'Unified campus management ERP for K-12 schools and higher education institutes. Covers online student admissions, automated fee payment processing with digital receipts, timetable & examination grading engine, student-parent communication, and attendance logging.',
      category: 'ERP & DMS',
      impact: 'Digitized academic operations & fee collections across multi-branch campuses',
      techStack: ['Laravel', 'React.js', 'MySQL', 'Payment Gateway', 'REST APIs', 'RBAC'],
      featured: true,
      isEnterprise: true,
      statusBadge: 'Institutional ERP'
    },
    {
      id: 'hospital-management-erp',
      title: 'Hospital Management ERP (HMS)',
      description: 'Robust Healthcare & Hospital Management System (HMS). Features OPD/IPD patient registration, digital prescription & EMR management, doctor appointment scheduling, bed occupancy allocation, pharmacy inventory, laboratory test reporting, and insurance/TPA billing workflows.',
      category: 'Healthcare',
      impact: 'Integrated patient care lifecycle with zero-paperwork digital workflows',
      techStack: ['Laravel', 'React.js', 'MySQL', 'WebSockets', 'REST APIs', 'RBAC Security'],
      featured: true,
      isEnterprise: true,
      statusBadge: 'Healthcare HMS'
    },
    {
      id: 'real-estate-crm',
      title: 'Real Estate CRM & Property Management',
      description: 'High-conversion real estate CRM and sales pipeline solution for property builders, developers, and brokerages. Includes automated multi-portal lead capture, lead scoring, automated WhatsApp/SMS nurture sequences, site visit calendar scheduling, inventory tracking, and broker commission management.',
      category: 'CRM',
      impact: 'Accelerated lead conversion rate by 45% with automated WhatsApp follow-ups',
      techStack: ['Laravel', 'Next.js', 'MySQL', 'WhatsApp Cloud API', 'REST APIs', 'RBAC'],
      featured: true,
      isEnterprise: true,
      statusBadge: 'Enterprise CRM'
    },

    // --- 2. LIVE PRODUCTION WEB APPS & SAAS ---
    {
      id: 'lawrence-classes',
      title: 'Lawrence Classes',
      domain: 'lawrenceclasses.in',
      url: 'https://lawrenceclasses.in',
      description: 'Built an EdTech LMS featuring a real-time examination engine, student portal, and comprehensive results analytics dashboard for K-12 students.',
      category: 'EdTech',
      impact: 'Real-time examination engine & live analytics',
      techStack: ['Laravel', 'MySQL', 'REST APIs', 'Tailwind CSS', 'JavaScript'],
      featured: true
    },
    {
      id: 'tutor-in-city',
      title: 'TutorInCity',
      domain: 'tutorincity.com',
      url: 'https://tutorincity.com',
      description: 'Premier EdTech & Home Tutor Discovery Portal. Enables parents and students to find verified home tutors, request custom subject tuition, explore expert tutors across cities, and manage bookings.',
      category: 'EdTech',
      impact: 'Multi-city tutor matching & verified tutor booking engine',
      techStack: ['Laravel', 'MySQL', 'REST APIs', 'Tailwind CSS', 'JavaScript'],
      featured: true
    },
    {
      id: 'tuition-mentor',
      title: 'TuitionMentor',
      domain: 'tuitionmentor.com',
      url: 'https://tuitionmentor.com',
      description: 'Comprehensive 1-on-1 EdTech mentorship & home tuition management platform. Engineered tutor verification workflows, automated session scheduling, parent-teacher tracking, and student performance metrics.',
      category: 'EdTech',
      impact: '1-on-1 mentorship platform & automated lesson scheduler',
      techStack: ['Laravel', 'MySQL', 'Stripe API', 'REST APIs', 'JavaScript'],
      featured: true
    },
    {
      id: 'pakka-portal',
      title: 'Pakka Portal',
      domain: 'portal.pakka.com',
      url: 'https://portal.pakka.com',
      description: 'Developed a comprehensive Distribution Management System (DMS) and ERP. Automated invoicing workflows, significantly reducing manual administrative effort.',
      category: 'ERP & DMS',
      impact: 'Automated invoicing, reducing manual efforts by 35%',
      techStack: ['Laravel', 'Inertia.js', 'React.js', 'MySQL', 'REST APIs'],
      featured: true
    },
    {
      id: 'wynconnect-crm',
      title: 'Wynconnect CRM',
      domain: 'wynconnect.in',
      url: 'https://wynconnect.in',
      description: 'Developed a custom CRM for enterprise operations using CodeIgniter. Implemented lead management pipelines, automated follow-up sequences, and sales productivity tracking.',
      category: 'CRM',
      impact: 'Enterprise lead tracking & sales workflow automation',
      techStack: ['CodeIgniter', 'PHP', 'MySQL', 'RBAC', 'jQuery'],
      featured: true
    },
    {
      id: 'vyapar-network',
      title: 'Vyapar Network',
      domain: 'vyaparnetwork.com',
      url: 'https://vyaparnetwork.com',
      description: 'B2B business networking and listing directory platform for Indian MSMEs. Built directory search engines, verified business profiles, and lead matching.',
      category: 'Social & B2B',
      impact: 'B2B business directory & verified lead matching',
      techStack: ['Laravel', 'MySQL', 'REST APIs', 'JavaScript', 'Bootstrap'],
      featured: true
    },
    {
      id: 'agri-raise',
      title: 'AgriRaise',
      domain: 'agriraise.in',
      url: 'https://agriraise.in',
      description: 'AgriTech and agriculture investment portal connecting farmers with digital funding, crop management tools, and investor yield analytics.',
      category: 'AgriTech & Fintech',
      impact: 'Agritech investment platform & farmer funding engine',
      techStack: ['Laravel', 'MySQL', 'REST APIs', 'Payment Gateway', 'JavaScript'],
      featured: true
    },
    {
      id: 'broker-dunia',
      title: 'BrokerDunia',
      domain: 'brokerdunia.com',
      url: 'https://brokerdunia.com',
      description: 'Real estate brokerage network & listing marketplace. Built broker lead management, property verification, and regional search tools.',
      category: 'Real Estate',
      impact: 'B2B real estate brokerage network & property listing portal',
      techStack: ['Laravel', 'MySQL', 'Google Maps API', 'REST APIs', 'JavaScript'],
      featured: true
    },
    {
      id: 'orbosis-reality',
      title: 'Orbosis Reality',
      domain: 'orbosisreality.com',
      url: 'https://orbosisreality.com',
      description: 'Next-generation real estate showcase platform featuring virtual property tours, floor plan visualizations, and buyer consultation booking.',
      category: 'Real Estate',
      impact: 'Realty showcase platform with virtual tour integration',
      techStack: ['Laravel', 'MySQL', 'Three.js / WebGL', 'REST APIs', 'JavaScript'],
      featured: true
    },
    {
      id: 'zanzi-palms',
      title: 'Zanzi Palms',
      domain: 'zanzipalms.com',
      url: 'https://zanzipalms.com',
      description: 'Luxury resort, hospitality & beach villa rental reservation portal. Engineered live room availability calendar, online booking, and payment processing.',
      category: 'Hospitality',
      impact: 'Luxury resort reservation engine & property booking',
      techStack: ['Laravel', 'Stripe API', 'MySQL', 'Alpine.js', 'Tailwind CSS'],
      featured: true
    },
    {
      id: 'thesharepage',
      title: 'The Share Page',
      domain: 'thesharepage.com',
      url: 'https://thesharepage.com',
      description: 'A global social marketplace and community platform connecting users for sharing, buying, selling, and social networking with high-concurrency feeds.',
      category: 'Social & B2B',
      impact: 'High-traffic social marketplace platform with dynamic feeds',
      techStack: ['Laravel', 'React.js', 'MySQL', 'WebSockets', 'REST APIs'],
      featured: true
    },
    {
      id: 'below-valuation',
      title: 'Below Valuation Singapore',
      domain: 'belowvaluation.com.sg',
      url: 'https://belowvaluation.com.sg',
      description: 'Premier Singapore real estate portal listing properties below market valuation. Integrated advanced filters, property calculation tools, and lead capture.',
      category: 'Real Estate',
      impact: 'Singapore property portal with valuation search engines',
      techStack: ['Laravel', 'MySQL', 'JavaScript', 'Google Maps API', 'Bootstrap'],
      featured: false
    },
    {
      id: 'flexistay',
      title: 'FlexiStay Singapore',
      domain: 'flexistay.com.sg',
      url: 'https://flexistay.com.sg',
      description: 'Flexible short & long term rental property management platform in Singapore. Engineered booking management, calendar sync, and payment workflows.',
      category: 'Real Estate',
      impact: 'Streamlined booking engine & property management',
      techStack: ['Laravel', 'Stripe API', 'MySQL', 'Alpine.js', 'Bootstrap'],
      featured: false
    },
    {
      id: 'educert-global',
      title: 'EduCert Global',
      domain: 'educertglobal.com',
      url: 'https://educertglobal.com',
      description: 'International IT training & digital certification platform. Built course enrollment modules, automated certificate generation, and payment checkout.',
      category: 'EdTech',
      impact: 'Automated certification engine & LMS enrollment',
      techStack: ['Laravel', 'Razorpay / Stripe', 'MySQL', 'REST APIs', 'jQuery'],
      featured: false
    },
    {
      id: 'edubheem',
      title: 'Edubheem',
      domain: 'edubheem.com',
      url: 'https://edubheem.com',
      description: 'Interactive K-12 learning portal with live classes, study materials, student performance tracking, and parent communication dashboards.',
      category: 'EdTech',
      impact: 'Interactive LMS platform for students & educators',
      techStack: ['Laravel', 'React.js', 'MySQL', 'REST APIs', 'Tailwind CSS'],
      featured: false
    },
    {
      id: 'isel-global',
      title: 'ISEL Global',
      domain: 'iselglobal.com',
      url: 'https://iselglobal.com',
      description: 'Developed backend admin tools and content management systems for professional course structures (Six Sigma, Agile, Project Management).',
      category: 'EdTech',
      impact: 'Optimized course organization & backend efficiency',
      techStack: ['Laravel', 'CodeIgniter', 'MySQL', 'jQuery', 'Bootstrap'],
      featured: false
    },
    {
      id: 'box-factory',
      title: 'Box Factory',
      domain: 'boxfactory.in',
      url: 'https://boxfactory.in',
      description: 'Custom packaging & corrugated box e-commerce manufacturing platform. Developed dynamic pricing calculator based on box dimensions and custom cart checkout.',
      category: 'E-Commerce',
      impact: 'Custom dimensional pricing engine & instant quotes',
      techStack: ['Laravel', 'MySQL', 'JavaScript', 'Razorpay API', 'Bootstrap'],
      featured: false
    },
    {
      id: 'naree-by-geet',
      title: 'Naree By Geet',
      domain: 'nareebygeet.in',
      url: 'https://nareebygeet.in',
      description: 'E-commerce boutique platform for designer ethnic wear. Built responsive product catalog, filter system, cart management, and payment gateway.',
      category: 'E-Commerce',
      impact: 'Seamless shopping experience & payment integration',
      techStack: ['Laravel', 'MySQL', 'Razorpay API', 'jQuery', 'Bootstrap'],
      featured: false
    },
    {
      id: 'precision-uro',
      title: 'Precision Uro',
      domain: 'precisionuro.com',
      url: 'https://precisionuro.com',
      description: 'Engineered a professional medical services platform with streamlined appointment scheduling, patient portal, and secure consultation workflows.',
      category: 'Healthcare',
      impact: 'Streamlined patient appointments & consultation workflows',
      techStack: ['Laravel', 'MySQL', 'JavaScript', 'HTML5 / CSS3', 'Bootstrap'],
      featured: false
    }
  ] as ProjectItem[],

  skillCategories: [
    {
      title: 'Backend & Enterprise Architecture',
      skills: [
        { name: 'PHP & Laravel Framework', level: 98 },
        { name: 'Enterprise ERP & CRM Architecture', level: 95 },
        { name: 'Next.js & Node.js Backend', level: 90 },
        { name: 'Inertia.js (Laravel SPA Adapter)', level: 95 },
        { name: 'AI APIs (OpenAI, Claude, Gemini)', level: 88 },
        { name: 'RESTful APIs & Microservices', level: 95 }
      ]
    },
    {
      title: 'Mobile App Development (React Native)',
      skills: [
        { name: 'React Native (iOS & Android)', level: 92 },
        { name: 'Expo Framework & CLI', level: 90 },
        { name: 'Native Hardware APIs & Push Notifications', level: 88 },
        { name: 'Offline SQLite & Local Storage Sync', level: 90 },
        { name: 'Mobile UI/UX & Tailwind / NativeWind', level: 92 },
        { name: 'State Management (Redux / Zustand)', level: 90 }
      ]
    },
    {
      title: 'Frontend & Modern Web',
      skills: [
        { name: 'React.js', level: 95 },
        { name: 'Next.js 15 & SSR', level: 90 },
        { name: 'Tailwind CSS & Modern CSS3', level: 95 },
        { name: 'JavaScript (ES6+) & TypeScript', level: 92 },
        { name: 'Alpine.js & jQuery', level: 90 },
        { name: 'Responsive Web Design', level: 96 }
      ]
    },
    {
      title: 'ERP & Business Systems Engineering',
      skills: [
        { name: 'HRMS & Automated Payroll Systems', level: 95 },
        { name: 'Multi-Warehouse Inventory & Logistics', level: 92 },
        { name: 'Real Estate & Sales CRM Pipelines', level: 95 },
        { name: 'Hospital Management Systems (HMS)', level: 90 },
        { name: 'School & College Campus ERP', level: 92 },
        { name: 'Role-Based Access Control (RBAC)', level: 98 }
      ]
    },
    {
      title: 'Databases, Caching & Performance',
      skills: [
        { name: 'MySQL (Query Optimization & Indexing)', level: 95 },
        { name: 'Redis (Caching & Queues)', level: 88 },
        { name: 'High-Concurrency Database Schemas', level: 94 },
        { name: 'MongoDB & NoSQL', level: 82 }
      ]
    },
    {
      title: 'DevOps & Development Tools',
      skills: [
        { name: 'Git / GitHub / GitLab / Bitbucket', level: 95 },
        { name: 'Stripe & Razorpay Payment Gateways', level: 94 },
        { name: 'Docker & Server Deployment (Linux/Nginx)', level: 85 },
        { name: 'Composer, NPM & Mobile Build Pipelines', level: 92 }
      ]
    }
  ] as SkillCategory[]
};
