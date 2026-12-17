import type {
  Information,
  Service,
  Skill,
  Review,
  Project,
  WorkExperience,
  EducationExperience,
  ContactInfo,
} from "./types";

export const information: Information = {
  name: "Abenezer Tamene",
  title: "Software Development Specialist | Full-Stack Software Engineer",
  tagline:
    "Full-Stack Software Development Specialist at Ethio Telecom — designing, developing, integrating, and deploying production platforms, including teleSIM with 344,982 customer registrations and the live Ethio Travel eSIM platform.",
  aboutContent:
    "Full-Stack Software Development Specialist with hands-on experience designing, developing, integrating, and deploying production-grade web applications for telecom and enterprise environments. Delivered four production platforms, including a digital SIM sales and activation platform, a travel eSIM solution, a workforce attendance management system serving 17,000+ employees, and a Huawei AAA support portal handling 5,000+ daily searches. Strong expertise in Next.js, React, TypeScript, NestJS, Node.js, PostgreSQL, Prisma, enterprise integrations, payment systems, authentication, and production deployment.",
  phone: "+251 935 990 020",
  email: "abenita.777@gmail.com",
  address: "Addis Ababa, Ethiopia",
  nationality: "Ethiopian",
  language: "English, Amharic, Afan Oromo",
  freelanceStatus: "Available",
  socialLinks: {
    facebook: "https://www.facebook.com/abenezer.tamene.7",
    twitter: "https://twitter.com/abenita77",
    linkedin: "https://www.linkedin.com/in/abenezer-tamene-a80a31184/",
    github: "https://github.com/abenezer7777",
    website: "https://www.abenezertamene.com",
  },
  cvfile: "/files/Abenezer_Tamene_Software_Engineering_CV.docx",
};

export const impactStats = [
  { label: "teleSIM customers", value: "344,982" },
  { label: "teleSIM revenue", value: "ETB 13M+" },
  { label: "Daily PPPoE searches", value: "5,000+" },
  { label: "Employees reached", value: "17,000+" },
];

export const services: Service[] = [
  {
    title: "Enterprise Full-Stack Development",
    icon: "code",
    details:
      "Design, build, and deploy enterprise full-stack applications end-to-end using Next.js, React, TypeScript, NestJS, PostgreSQL, and Prisma — covering architecture, database design, integrations, security, and production deployment.",
  },
  {
    title: "Telecom & Third-Party Integrations",
    icon: "network",
    details:
      "Integrate complex enterprise systems including Telebirr payments, Ethio Telecom CRM/eCAF, Fayda e-KYC, Huawei BSS/AAA over SOAP/XML, ERP, HR APIs, and LDAP/Active Directory authentication.",
  },
  {
    title: "Security, Auth & DevOps",
    icon: "shield",
    details:
      "Implement JWT/NextAuth authentication, LDAP/AD, RBAC with CASL, rate limiting, audit logging, and AES-128-CBC encryption — with Dockerized multi-stage builds, cron jobs, and health checks for production hardening.",
  },
];

export const skills: Skill[] = [
  { title: "TypeScript", value: 92 },
  { title: "Next.js", value: 93 },
  { title: "React", value: 92 },
  { title: "NestJS", value: 88 },
  { title: "Node.js", value: 88 },
  { title: "PostgreSQL", value: 90 },
  { title: "Prisma ORM", value: 90 },
  { title: "Tailwind CSS", value: 90 },
  { title: "shadcn/ui", value: 88 },
  { title: "REST APIs", value: 90 },
  { title: "SOAP/XML", value: 85 },
  { title: "Redis", value: 80 },
  { title: "Docker", value: 85 },
  { title: "JWT / NextAuth", value: 88 },
  { title: "LDAP / Active Directory", value: 85 },
  { title: "RBAC / CASL", value: 85 },
  { title: "TanStack Query", value: 85 },
  { title: "React Hook Form", value: 85 },
  { title: "Zod", value: 88 },
  { title: "Recharts", value: 80 },
  { title: "Leaflet", value: 80 },
  { title: "Git / GitHub", value: 90 },
  { title: "Jest", value: 80 },
  { title: "ESLint / Prettier", value: 85 },
];

export const reviews: Review[] = [
  {
    id: 1,
    content:
      "Abenezer is an exceptional full stack developer with outstanding skills in React and Node.js. He quickly understood our requirements and delivered high-quality code for our complex web application. His communication was excellent, keeping us informed throughout the process. I highly recommend Abenezer to anyone in need of a top-notch full stack developer.",
    author: {
      name: "Adugna Bekele",
      designation: "EvangadiTech FOUNDER, a digital marketing company.",
    },
  },
  {
    id: 2,
    content:
      "Abenezer is an exceptional full stack developer. He turned my startup idea into a fully functional web application with remarkable attention to detail and problem-solving skills. I highly recommend him to anyone seeking a reliable and efficient developer.",
    author: { name: "Ashalew Gashew", designation: "Client" },
  },
  {
    id: 3,
    content:
      "Abenezer is a highly skilled React developer and full stack developer who helped us build a custom web application for our business. He was able to take our requirements and turn them into a functional and user-friendly application that exceeded our expectations. His professionalism and communication skills were also top-notch, making the entire process seamless.",
    author: { name: "Seife Sheferaw", designation: "Client" },
  },
];

export const projects: Project[] = [
  {
    id: 5,
    slug: "ethio-travel-esim",
    title: "Ethio Travel eSIM",
    subtitle:
      "Live travel-eSIM platform for Ethiopian travelers — destination packages, Telebirr SuperApp checkout, QR install, usage and top-up, plus an RBAC admin console. 222 sales, ETB 385,459 revenue, and 6,748 active customers in the first 15 days.",
    techStack: [
      "NestJS 11",
      "Next.js 16",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Telebirr",
      "Airalo",
      "Docker",
    ],
    imageUrl: "/images/travel-esim-front-page.jpg",
    accent: "#65a30d",
    liveUrl: "https://travel-esim.ethiotelecom.et/",
    githubUrl: "https://github.com/abenezer7777",
    featured: true,
    detail: {
      overview:
        "A production travel eSIM platform for Ethio Telecom that lets customers browse local, regional, and global packages, pay with Telebirr, install an eSIM by QR, track usage, and top up. Includes a customer web/SuperApp client, NestJS API, and operations admin console. Live at travel-esim.ethiotelecom.et.",
      role: "Full-Stack Developer",
      techStackTable: [
        {
          layer: "Backend",
          technologies:
            "NestJS 11, TypeScript, Prisma, PostgreSQL, JWT + refresh tokens, Redis, BullMQ",
        },
        {
          layer: "Customer app",
          technologies:
            "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Redux Toolkit, Telebirr SuperApp JSBridge",
        },
        {
          layer: "Admin portal",
          technologies:
            "Next.js 16, React 19, TanStack Query, Recharts, permission-based route guards",
        },
        {
          layer: "Integrations",
          technologies:
            "Telebirr Fabric payments, Airalo partner adapter, SMS OTP, Active Directory admin login",
        },
        {
          layer: "Security",
          technologies:
            "Phone OTP, optional 2FA, hashed refresh tokens, RBAC permissions, rate limiting, audit logs",
        },
        {
          layer: "DevOps",
          technologies:
            "Docker Compose (API, client, admin, Redis), Jest, Swagger, Prometheus queue metrics",
        },
      ],
      keyFeatures: [
        "Destination catalog: popular, local, regional, and global travel packages with eSIM device-compatibility check",
        "Customer auth with phone OTP, optional SMS/email 2FA, and Telebirr SuperApp silent login",
        "Telebirr checkout on web and SuperApp, with webhook handling and payment reconciliation",
        "eSIM provisioning with QR code, Apple install URL, usage tracking, receipts, and top-up",
        "Admin console for customers, orders, eSIMs, packages, partners, staff, roles, and audit logs",
        "Configurable pricing: Ethio Telecom margin, excise, VAT, and NDFR with history",
      ],
      architectureHighlights: [
        "Partner adapter contract so Airalo can be swapped without rewriting orders, catalog, or usage",
        "BullMQ queues for provision, top-up, notify, usage sync, catalog sync, and payment reconcile — retries, dead-letter queues, and replay",
        "Idempotent order keys so retries and SuperApp callbacks do not double-charge or double-provision",
        "Dockerized API, customer app, and admin portal behind nginx for production hosting",
      ],
      scaleMetrics: [
        { label: "eSIM Sales (15 days)", value: "222" },
        { label: "Revenue (15 days)", value: "ETB 385,459" },
        { label: "Active Customers (15 days)", value: "6,748" },
        { label: "Prisma Models", value: "20" },
        { label: "API Modules", value: "14" },
        { label: "Background Queues", value: "6" },
        { label: "Admin Areas", value: "10" },
        { label: "Checkout Channels", value: "Web + SuperApp" },
      ],
      deploymentUrl: "https://travel-esim.ethiotelecom.et/",
    },
  },
  {
    id: 1,
    slug: "telesim-choose-your-own-number",
    title: "teleSIM (Choose Your Own Number)",
    subtitle:
      "Live at telesim.ethiotelecom.et. Telecom e-commerce and SIM/eSIM activation platform integrating Telebirr, CRM/eCAF, Fayda e-KYC, and Huawei BSS. Since launch: 344,982 customer registrations, 50,366 orders, and ETB 13,000,000+ gross revenue.",
    techStack: [
      "NestJS 11",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Telebirr",
      "CRM/eCAF",
      "Fayda",
      "Huawei BSS",
      "Docker",
    ],
    imageUrl: "/images/telesim-front-page.jpg",
    accent: "#0d9488",
    liveUrl: "https://telesim.ethiotelecom.et/",
    githubUrl: "https://github.com/abenezer7777",
    featured: true,
    detail: {
      overview:
        "A full-stack telecommunications e-commerce platform that lets customers select, purchase, and activate their own mobile phone numbers (physical SIM & eSIM), with a complete operations/admin backend for stock, orders, payments, deliveries, and SIM lifecycle management. Since launch, the platform has recorded 344,982 customer registrations, 50,366 orders, and ETB 13,000,000+ in gross revenue. Live online at https://telesim.ethiotelecom.et/.",
      role: "Full-Stack Developer",
      techStackTable: [
        {
          layer: "Backend",
          technologies:
            "NestJS 11, TypeScript, Prisma ORM, PostgreSQL, JWT + Refresh Tokens, Passport, bcrypt",
        },
        {
          layer: "Frontend",
          technologies:
            "Next.js 15 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, shadcn/ui + Radix UI",
        },
        {
          layer: "State & Data",
          technologies:
            "TanStack React Query, Jotai, React Context, TanStack Table, React Hook Form + Zod",
        },
        {
          layer: "Auth & RBAC",
          technologies:
            "NextAuth, CASL (attribute-based access control), custom Guards & Permissions",
        },
        {
          layer: "Integrations",
          technologies:
            "Telebirr Payment Gateway, Ethio Telecom CRM (SOAP/XML), Huawei BSS SOAIF, SMS, Nodemailer, Active Directory, ERP stock import, OSRM routing",
        },
        {
          layer: "Maps & Viz",
          technologies: "Leaflet, React-Leaflet, Google Maps, Recharts",
        },
        {
          layer: "DevOps",
          technologies:
            "Docker, Docker Compose, Jest (unit + e2e), ESLint, Prettier, Cron scheduling",
        },
        {
          layer: "i18n",
          technologies:
            "6 languages: Amharic, English, Oromo, Somali, Tigrinya, Afar",
        },
      ],
      keyFeatures: [
        "Multi-step number-purchase wizard: Service type → KYC → Choose number → Order summary → Review → Telebirr payment → SIM activation",
        "Number tiering & search: Platinum, Gold, Silver, Bronze, Normal with searchable picker",
        "SIM & eSIM support: Physical SIM (shop pickup) and eSIM (QR-code delivery) flows",
        "Telebirr payment: RSA-signed Fabric token requests, H5/InApp checkout, webhook reconciliation, per-shop merchant credentials",
        "Shop selection via interactive Leaflet maps with geo-coordinates",
        "Home delivery & pickup with delivery-fee calculation, logistics tracking, and OTP confirmation",
        "Self-service SIM activation & network upgrade (2G/3G/4G/5G) via Huawei SOAP APIs",
        "Customer support tickets & feedback with messaging and ratings",
        "6-language internationalization with custom language context",
        "Admin console (20+ modules): dashboard, orders, stock/ICCID inventory, payments, employees/RBAC, deliveries, notifications, audit logging",
        "Stock-distribution waybill system (warehouse → hub → service center) with reverse logistics and append-only audit trails",
        "RBAC with 6 roles and fine-grained permissions, shop/region scoping",
      ],
      architectureHighlights: [
        "Modular NestJS architecture: 30+ feature modules with global JWT guard, user-aware rate limiting (Throttler), global exception filters, logging interceptor",
        "Robust data model: 25+ Prisma models with rich enums, relational integrity, composite indexes, partial indexes, soft deletes, denormalized counters",
        "Secure auth: Hashed refresh tokens in DB sessions, JWT access tokens, optional AD password validation, account lockout on failed attempts",
        "Idempotent & resilient payments: Webhook rate-limiting per order, unpaid-order lifecycle cron, late-webhook handling via previousOutTradeNo rotation",
        "Background jobs: Cron services for unpaid-order cleanup, CRM pickup-status polling, rate-limit cleanup",
        "Typed end-to-end: Zod + class-validator DTOs on backend; Zod schemas + typed React Query hooks on frontend",
        "Dockerized both services with multi-stage builds and compose orchestration",
      ],
      scaleMetrics: [
        { label: "Customer Registrations", value: "344,982" },
        { label: "Orders", value: "50,366" },
        { label: "Gross Revenue", value: "ETB 13M+" },
        { label: "Retail Locations", value: "30" },
        { label: "Active Personnel", value: "158" },
        { label: "Backend Modules", value: "30+" },
        { label: "Admin Console Modules", value: "20+" },
        { label: "Languages", value: "6" },
      ],
      deploymentUrl: "https://telesim.ethiotelecom.et/",
    },
  },
  {
    id: 2,
    slug: "pppoe-customer-account-search",
    title: "Customer Account Search Portal (PPPoE / AAA)",
    subtitle:
      "Internal PPPoE support portal via Huawei AAA SOAP/XML — used by 3,000+ frontline staff for 5,000+ account searches per day, with AES-128-CBC credential decryption, LDAP/AD auth, and full audit logging.",
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "SOAP/XML",
      "Huawei AAA",
      "LDAP/AD",
      "Docker",
    ],
    imageUrl: "/images/ppoe-front-page.jpg",
    accent: "#c2410c",
    liveUrl: "https://pppoe.ethiotelecom.et",
    githubUrl: "https://github.com/abenezer7777",
    featured: true,
    detail: {
      overview:
        "An internal Next.js 14 web application for Ethio Telecom staff to search customer broadband/PPPoE accounts by querying a Huawei AAA SOAP web service, decrypting account passwords, and managing users/audit logs — secured with LDAP (Active Directory) authentication and role-based access control. Scaled to 3,000+ frontline staff and 5,000+ searches per day at pppoe.ethiotelecom.et.",
      role: "Full-Stack Developer",
      techStackTable: [
        {
          layer: "Frontend",
          technologies:
            "Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui (Radix UI), Lucide icons",
        },
        {
          layer: "Data Layer",
          technologies:
            "TanStack React Query, TanStack React Table, React Hook Form, Zod, Recharts",
        },
        {
          layer: "Backend",
          technologies:
            "Next.js Route Handlers, NextAuth.js (JWT), Prisma ORM, PostgreSQL",
        },
        {
          layer: "Auth",
          technologies:
            "LDAP / Active Directory (ldapjs-client), NextAuth Credentials Provider, bcryptjs",
        },
        {
          layer: "Integration",
          technologies:
            "SOAP/XML (Huawei AAA), fast-xml-parser, strong-soap, manual XML envelope crafting, Axios",
        },
        {
          layer: "Security",
          technologies:
            "AES-128-CBC decryption (Node.js crypto), RBAC, JWT sessions, IP-based audit tracking",
        },
        {
          layer: "Dev/Deploy",
          technologies:
            "Docker (multi-stage), docker-compose, ESLint, ts-node, CSV seeding, mock SOAP servers",
        },
      ],
      keyFeatures: [
        "Customer Account Search: Query Huawei AAA by account code via SOAP/XML (QueryAAASubscriberBriefInfo); display account code, subscriber type, status with color-coded badges, and decrypted PPPoE password",
        "Password Decryption: AES-128-CBC decryption (Node.js crypto) for Huawei-format encrypted passwords ({X,Y} prefix + IV + ciphertext hex)",
        "LDAP/Active Directory Authentication via ldapjs-client with NextAuth.js (JWT, 10-minute session expiry) — no local password storage",
        "RBAC: ADMIN and STAFF roles with server-side route protection and automatic redirects for unauthorized users",
        "Admin User Management (CRUD): Full create/read/update/delete with Zod validation, paginated tables, search/filter, safeguards (prevents deleting last admin or self-deletion)",
        "Audit Logging: Every search, login attempt, and admin action persisted to PostgreSQL with actor ID, IP, timestamp, severity (INFO/WARN/ERROR)",
        "Data Seeding: CSV-driven bulk import (csv-parse + Prisma upsert) from corporate employee export",
        "Performance & UX: TanStack React Query caching (5-min stale, 10-min GC), React.memo memoization, 48 reusable UI components, dark/light theme",
        "Two SOAP integration strategies — library-based client (strong-soap) and hand-crafted XML envelope with fast-xml-parser",
        "Transactional user deletion — prisma.$transaction to nullify log foreign keys before deleting, preserving audit history",
      ],
      architectureHighlights: [
        "Two SOAP integration strategies for full control over Huawei AAA namespace structure",
        "Defensive admin safeguards — prevents demoting/deleting last admin and blocks self-deletion",
        "Transactional user deletion — prisma.$transaction to preserve audit history",
        "Query caching tuned for audit correctness — retry: false to avoid duplicate audit-log entries",
        "Production-grade config — secrets via env files, NextAuth secret, decryption key, telemetry disabled in Docker image",
      ],
      scaleMetrics: [
        { label: "Frontline Staff", value: "3,000+" },
        { label: "Searches / Day", value: "5,000+" },
        { label: "UI Components", value: "48" },
        { label: "Subscriber Base", value: "~60M+" },
      ],
      deploymentUrl: "https://pppoe.ethiotelecom.et",
    },
  },
  {
    id: 3,
    slug: "geofenced-attendance-system",
    title: "Geofenced Attendance Management System",
    subtitle:
      "Enterprise geofenced attendance platform for 17,000+ Ethio Telecom employees — GPS/Haversine check-in, LDAP/AD auth, CASL ABAC (7 roles), HR sync, and automated reporting. 33 API endpoints, 13 models, 49 UI components.",
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "LDAP/AD",
      "CASL",
      "Redis",
      "Docker",
    ],
    imageUrl: "/images/attendance-front-page.jpg",
    accent: "#2563eb",
    liveUrl: "https://attendance.ethiotelecom.et/",
    githubUrl: "https://github.com/abenezer7777",
    featured: true,
    detail: {
      overview:
        "A full-stack, enterprise-grade geofenced employee attendance tracking system built for Ethio Telecom (national telecom operator), featuring GPS-based check-in/out, LDAP/Active Directory authentication, role-based access control, automated reporting, and HR-system synchronization. Accessible to 17,000+ employees.",
      role: "Full-Stack Developer",
      techStackTable: [
        {
          layer: "Frontend",
          technologies:
            "Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui (49 components), Radix UI, MUI, Recharts, Leaflet",
        },
        {
          layer: "Backend",
          technologies:
            "Next.js Route Handlers (33 API endpoints), Node.js cron workers (node-cron)",
        },
        {
          layer: "Database",
          technologies: "PostgreSQL, Prisma ORM (14 migrations, 13 models)",
        },
        {
          layer: "Auth & Security",
          technologies:
            "NextAuth (JWT), LDAP/Active Directory, CASL ABAC, Redis-backed rate limiting",
        },
        {
          layer: "Caching/Infra",
          technologies: "Redis (ioredis), Node Cache, Pino structured logging",
        },
        {
          layer: "Data/Export",
          technologies:
            "Zod, React Hook Form, TanStack Query, jsPDF, Excel (xlsx), CSV (papaparse)",
        },
        {
          layer: "DevOps",
          technologies:
            "Docker (multi-stage, standalone), Docker Compose, PM2, health checks",
        },
        {
          layer: "Timezone",
          technologies:
            "Ethiopia timezone (Africa/Addis_Ababa) via date-fns-tz",
        },
      ],
      keyFeatures: [
        "GPS-based check-in/check-out using Haversine formula with configurable per-building geofence radius enforcement",
        "Interactive Leaflet map UI for building visualization with auto-checkout and missing-checkout detection",
        "LDAP/Active Directory integration (ethio.local domain) with fallback credentials for dev/test",
        "7-tier role hierarchy: Admin, Chief Executive, Executive, Officer, Manager, Supervisor, Employee",
        "CASL attribute-based access control with database-driven abilities (dynamic, not hardcoded)",
        "Delegation system — temporary permission transfer between users with start/end dates",
        "Daily cron job generates attendance reports with office-hours calculation (9 AM–5 PM Ethiopia time), Present/Early Leave/Absent classification with grace periods",
        "Monthly reports with working-days calculation (excludes weekends + holidays, supports recurring holidays)",
        "Dashboard analytics: total employees, present-today, attendance overview, department/section stats, role distribution",
        "Audit trail tracking all report edits with old/new values, changed-by, and reason",
        "Automated employee sync from external HR API via paginated cron job (daily at 2 AM) with retry/backoff and idempotent upserts",
        "Leave management (9 types) and shift scheduling with effective date ranges",
        "Organizational hierarchy: Division → Department → Section → Group with role-scoped data access",
        "Rate limiting (Redis-backed with in-memory fallback, 10 req/min) and structured Pino logging",
      ],
      architectureHighlights: [
        "Geofencing math — implemented Haversine great-circle distance from scratch",
        "Timezone correctness — all calculations in Ethiopia timezone (UTC storage, local display) to avoid off-by-one errors",
        "Dynamic authorization — abilities stored in DB, merged with delegated abilities at runtime via CASL",
        "Resilient sync — paginated HR sync with retry, time-boxing, idempotent upserts, Promise.allSettled for partial-failure tolerance",
        "Production Docker — multi-stage build, standalone Next.js output, non-root nextjs user, health checks, cron scripts bundled into image",
      ],
      scaleMetrics: [
        { label: "Employees Supported", value: "17,000+" },
        { label: "Database Models", value: "13" },
        { label: "API Endpoints", value: "33" },
        { label: "Migrations", value: "14" },
        { label: "UI Components", value: "49" },
        { label: "Role Levels", value: "7" },
        { label: "Leave Types", value: "9" },
      ],
      deploymentUrl: "https://attendance.ethiotelecom.et/",
    },
  },
  {
    id: 4,
    slug: "evangadi-forum",
    title: "Evangadi Forum",
    subtitle:
      "A questions and answers platform inspired by Stack Overflow. Developed with React.js, Node.js, Express, and MySQL.",
    techStack: ["React", "Node.js", "Express", "MySQL"],
    imageUrl: "/images/portfolio-img-5.jpg",
    accent: "#64748b",
    liveUrl: "https://forum-frontend-dpm.pages.dev/login",
    githubUrl: "https://github.com/abenezer7777/Forum-FrontEnd",
    featured: false,
  },
];

export const workingExperience: WorkExperience[] = [
  {
    id: 1,
    year: "Jun 2024 - Present",
    position: "Software Development Specialist — Full-Stack Development",
    company: "Ethio Telecom",
    details:
      "Developed and launched TeleSIM (Choose Your Own Number). Since launch, the platform has recorded 344,982 customer registrations, 50,366 orders, and ETB 13,000,000+ in gross revenue. Developed and launched Ethio Travel eSIM. Delivered a PPPoE/AAA portal used by 3,000+ staff for 5,000+ daily searches and a geofenced attendance platform serving 17,000+ employees. Worked with payment, KYC, CRM, and network stakeholders to integrate Telebirr, Fayda e-KYC, CRM/eCAF, and Huawei BSS/AAA. Owned end-to-end delivery across architecture, frontend and backend development, database design, integrations, security, Docker deployment, and post-launch support.",
  },
  {
    id: 2,
    year: "Aug 2022 - Jun 2024",
    position: "Procurement Support Specialist",
    company: "Ethio Telecom",
    details:
      "Provided administrative and technical procurement support, including supplier research and qualification, purchase orders, shipment tracking, and supplier relationship coordination.",
  },
  {
    id: 3,
    year: "Aug 2019 - Jul 2022",
    position: "Sourcing Administrator",
    company: "Ethio Telecom",
    details:
      "Managed sourcing and tender activities, including tender documentation, supplier evaluation, approvals, negotiations, and compliant purchasing processes.",
  },
  {
    id: 4,
    year: "Feb 2015 - Aug 2019",
    position: "Data Encoder & Customer Filing Agent",
    company: "Ethio Telecom",
    details:
      "Supported data entry, customer information processing, and customer-file management.",
  },
  {
    id: 5,
    year: "Mar 2010 - Feb 2015",
    position: "IT Professional — Health Management Information System (HMIS)",
    company: "Shenan Gibe Hospital",
    details:
      "Provided IT support for hospital information systems and HMIS-related operations.",
  },
];

export const educationExperience: EducationExperience[] = [
  {
    id: 1,
    year: "2022 - 2023",
    graduation: "Certificate in Full Stack Application Development (MERN)",
    university: "Evangadi Networks, Silver Spring, MD, USA",
    details:
      "Full-stack application development covering both front-end and back-end using the MERN stack (MongoDB, Express, React, Node.js).",
  },
  {
    id: 2,
    year: "2014 - 2018",
    graduation: "B.Sc. in Computer Science",
    university: "Jimma University, Jimma, Ethiopia",
    details:
      "Computer science applying principles of mathematics, engineering, and logic to algorithm formulation, software and hardware development, and artificial intelligence.",
  },
  {
    id: 3,
    year: "2009",
    graduation: "Diploma in Information Technology",
    university: "Agaro TVET College, Agaro, Oromia, Ethiopia",
    details:
      "Information technology fundamentals including computer systems, networking, software applications, and technical support.",
  },
];

export const contactInfo: ContactInfo = {
  phoneNumbers: ["+251 935 990 020"],
  emailAddress: ["abenita.777@gmail.com"],
  address: "Addis Ababa, Ethiopia",
};
