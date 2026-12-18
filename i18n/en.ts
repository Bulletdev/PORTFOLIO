import type { Translations } from "./types";

export const en: Translations = {
  nav: {
    resume: "Resume",
    toggleLang: "PT",
  },
  profile: {
    subtitle: "Software Engineer • Security & Identity • Elixir/Phoenix • Ruby • Go",
    bioSegments: [
      { text: "Software Engineer", highlight: true },
      { text: " focused on ", highlight: false },
      { text: "Security and Identity", highlight: true },
      { text: ". Building ", highlight: false },
      { text: "resilient and scalable systems with Elixir/OTP, Ruby, and Go", highlight: true },
      { text: ", advocating for best practices and ", highlight: false },
      { text: "open-source technologies", highlight: true },
      { text: ".", highlight: false },
    ],
    copyTelegram: "Copy Telegram",
    copyEmail: "Copy Email",
    copiedTelegram: "Telegram username copied to clipboard!",
    copiedEmail: "Email copied to clipboard!",
    openTelegram: "Open Telegram",
    copyTelegramTitle: "Copy Telegram username",
    copyEmailTitle: "Copy email",
  },
  experience: {
    sectionTitle: "Professional Experience",
    yearsExp: "+7 years of experience",
    showDescriptions: "Show descriptions",
    hideDescriptions: "Hide descriptions",
    shuffle: "Shuffle",
    originalOrder: "Original order",
    jobs: [
      {
        companyName: "Swap Financial",
        positionTitle: "Software Architect (Security & Core Engineering)",
        date: "June 2026 - Present",
        tech: ["Elixir", "OTP", "Phoenix", "BEAM", "Kafka", "PostgreSQL", "OAuth2", "mTLS", "Docker", "AWS"],
        trivia: "Swap processes transactions for over 150 B2B ecosystems across Brazil - every corporate payment that flows through the platform is real engineering responsibility.",
        description: [
          "Embedded security gates into the architecture of financial systems (Elixir/BEAM), running threat modeling (STRIDE) and architecture reviews to catch design-level flaws before deploy.",
          "Led application-layer code review across squads, tying each finding to its OWASP Top 10 root cause and pairing with developers on concrete, code-specific fixes.",
          "Validated SAST/SCA scanner findings through data-flow analysis to separate exploitable issues from false positives, assessing whether proposed mitigations reduced risk adequately.",
          "Designed identity, session, and crypto layers: OAuth2 + mTLS authentication/authorization, encryption at rest and in transit, session hardening, and secure error handling.",
          "Aligned controls to payment-industry standards (PCI-DSS) and documented risk decisions traceably.",
          "Architected BEAM/OTP fault isolation and high-availability patterns to absorb transaction spikes.",
        ],
      },
      {
        companyName: "Plathanus Software & Design",
        positionTitle: "Full Stack Engineer Mid-Level/Senior",
        date: "December 2025 - June 2026",
        tech: ["Ruby on Rails", "Sidekiq", "Redis", "PostgreSQL", "Open Finance", "mTLS", "OAuth 2.0", "SOAP", "XML", "RBAC", "Docker"],
        trivia: "The PIX integration here handles real financial transactions - every QR code scanned by a real customer runs through this code.",
        description: [
          "Designed and implemented full Recurring Automatic PIX integration with Itau's Open Finance API, including mTLS/OAuth 2.0 authentication, QR code generation, webhook processing, automatic retries, and financial reconciliation in compliance with Central Bank regulations.",
          "Built from scratch an NFSe issuance middleware via the National Sefin API, with XML format conversion (ABRASF to DPS), A1 digital certificate signing, and async processing pipeline via Sidekiq.",
          "Modernized legacy Rails 2.x codebase spanning a decade of technical debt, decoupling business logic to support modern API integrations.",
          "Bridged legacy SOAP services with a modern UI for a condominium management portal, implementing granular RBAC dashboards (Syndic, Finance, HR).",
          "Provided technical leadership and mentoring, acting as a bridge between developers and Engineering Managers to ensure technical alignment and delivery excellence.",
        ],
      },
      {
        companyName: "Effecti",
        positionTitle: "Full Stack Mid-Level Developer",
        date: "January 2025 - December 2025",
        tech: ["Java", "Golang", "AWS Lambda", "SQS", "API Gateway", "Sidekiq", "Redis", "PostgreSQL"],
        trivia: "The scrapers ran 24/7 and in one year processed over 500 million public tender records. That's more documents than most government archives.",
        description: [
          "Developed and optimized microservices in Ruby on Rails and Java for public tender scraping and automation, processing >1.5M records/day, reducing average extraction time by 42% (from ~4s to <2.4s per page).",
          "Led migration of 4 critical services from Java monolith to Golang + Serverless (Lambda + SQS + API Gateway), cutting p95 latency by 78% (1.4s → 310ms) and reducing monthly infrastructure costs by 40%.",
          "Implemented resilient background jobs with Sidekiq + Redis, processing +85K records/day with >99.8% success rate and average retry time <5s on transient failures.",
        ],
      },
      {
        companyName: "Accenture",
        positionTitle: "Mid-Level Backend Developer",
        date: "March 2020 - March 2022",
        tech: ["Java", "Spring Boot", "JUnit", "Mockito", "REST APIs", "SOAP", "Oracle DB"],
        trivia: "Reviewed code from 15+ junior developers and helped onboard 3 new team members. Teaching others is how you truly solidify your own knowledge.",
        description: [
          "Developed microservices with Spring Boot",
          "Integration with third-party APIs and legacy Ruby on Rails systems",
          "Unit and integration testing with JUnit and Mockito",
          "Participated in sprint planning and refinement meetings",
          "Collaboration with multidisciplinary teams",
          "Code review and mentoring of junior developers",
        ],
      },
      {
        companyName: "Accenture",
        positionTitle: "Junior Backend Developer",
        date: "February 2019 - March 2020",
        tech: ["Java", "Spring Boot", "SQL", "REST APIs", "Git", "Jira"],
        trivia: "This was the first professional job. The very first commit pushed here marked the start of the journey from zero to full-stack.",
        description: [
          "Development of features in enterprise systems",
          "Bug fixing and maintenance of Java applications",
          "Participated in dailies and retrospectives",
          "Collaboration with agile development teams",
          "Learning software development best practices",
        ],
      },
      {
        companyName: "Pirelli Pneus",
        positionTitle: "Junior Developer",
        date: "October 2017 - October 2018",
        tech: ["Ruby on Rails", "PHP", "SQL Server", "Crystal Reports", "VBA", "Excel"],
        trivia: "Pirelli supplies tires to Formula 1. Some of the production dashboards built here tracked batches that ended up on F1 cars.",
        description: [
          "Development of internal systems for production control",
          "Creation of reports and dashboards",
          "End-user support",
          "Technical documentation of systems",
        ],
      },
      {
        companyName: "Gotemburgo - Volvo Trucks",
        positionTitle: "Intern",
        date: "February 2015 - August 2016",
        tech: ["SQL Server", "Java", "JUnit", "Mockito", "Jest", "Web API"],
        trivia: "Contributed to achieving gold/platinum classification in the 100% VOLVO process, earning recognition from headquarters in Sweden and a formal letter of recommendation.",
        description: [
          "Development of solutions for stock recording and organisation, implementing systems that optimised control and reduced operational errors.",
          "Creation and maintenance of administrative tools, integrating reception, invoicing and data management routines to improve the efficiency of internal processes.",
          "Automation of tasks in Microsoft Excel and other Office tools, using macros and scripts to generate reports and performance analyses.",
          "Collaboration on internal and external audits, developing monitoring systems to ensure compliance and the achievement of strategic goals.",
          "Member of CIPA (Internal Accident Prevention Commission).",
        ],
      },
    ],
  },
  projects: {
    recentProjects: "Recent Projects",
    otherProjects: "Other Projects",
    items: [
      {
        title: "Effront",
        description:
          "Offensive security company specialized in gaming platforms, tournaments and studios. Platform pentesting, game-logic auditing, exploit simulation, and infra resilience testing for the layer where cheating and fraud actually happen.",
        tech: ["Platform Pentesting", "Game Logic Audit", "Exploit Simulation", "Infra Resilience", "Incident Response"],
      },
      {
        title: "ProStaff API",
        description:
          "Robust Ruby on Rails API for e-sports team management. Modular monolithic architecture with dedicated modules for scouting, analytics, scheduling, and Riot Games API integration. Includes JWT authentication, async processing with Sidekiq, Redis cache, and automated tests with RSpec.",
        tech: ["Ruby on Rails", "PostgreSQL", "Redis", "Sidekiq", "Riot Games API"],
      },
      {
        title: "ProStaff Riot Gateway",
        description:
          "High-performance API gateway in Go centralizing Riot Games API access for the ProStaff ecosystem. Implements global rate limiting with token buckets, dual-layer caching (LRU + Redis), circuit breakers per region, automatic regional routing, and service-level JWT authentication. Graceful degradation, exponential backoff retry, and structured JSON logging. Deployed as a <20MB Docker container.",
        tech: ["Go", "Redis", "JWT", "Docker", "Circuit Breaker"],
      },
      {
        title: "Clube do Java E-commerce",
        description:
          "E-commerce platform built with Vue.js and Java, with payment API integration, shipping, chatbot, and SEO optimization.",
        tech: ["Vue.js", "Java", "Payment API", "SEO", "Chatbot"],
      },
      {
        title: "ProStaff Scrims",
        description:
          "Web platform for League of Legends esports teams to manage scrimmages. Dashboard for scheduling, analytics, matchmaking suggestions by region/tier, inhouse sessions with tier-based balancing, public team lobbies, and scrim invites. Built with Next.js 15, Zustand, TanStack Query, and Recharts.",
        tech: ["Next.js", "TypeScript", "Zustand", "TanStack Query", "Tailwind CSS"],
      },
      {
        title: "ArenaBR",
        description:
          "Platform for managing amateur League of Legends tournaments in Brazil. Handles championship registration, team enrollment, player rosters, double-elimination brackets, match reporting, and Pix payment processing. Retro HUD design system with gold/teal palette.",
        tech: ["Next.js", "TypeScript", "TanStack Query", "Zustand", "Framer Motion"],
      },
      {
        title: "Kings Lendas Cup",
        description:
          "League of Legends tournament platform with live standings, match schedule, team and player profiles, KDA tracking, and draft analysis. Integrated with the Leaguepedia API for automatic data synchronization.",
        tech: ["Ruby on Rails", "TailwindCSS", "Hotwire", "SQLite", "Docker", "Redis"],
      },
      {
        title: "API REST Golang",
        description:
          "Scalable RESTful API built with Golang for complete e-commerce management. Clean architecture with layer separation, Docker support, and PostgreSQL for robust data persistence. Includes JWT auth, Swagger docs, and high-performance endpoints.",
        tech: ["Golang", "REST API", "Docker", "PostgreSQL"],
      },
      {
        title: "Fabmed Distribuidora",
        description:
          "Visual rebranding of Fabmed Distribuidora, focused on usability and modern design. Front-end with React.js and back-end with Node.js, plus Intranet integration, chatbot, and SEO optimization.",
        tech: ["React.js", "Node.js", "Intranet", "Chatbot", "SEO"],
      },
      {
        title: "Arremate Certo",
        description:
          "Automation platform for public tender processes. Hybrid architecture with Java Spring Boot and Go Gin backends, offering automated bids with custom rules, detailed participation reports, and integration with public and private portals.",
        tech: ["Java Spring Boot", "Go", "PostgreSQL", "Apache Kafka", "Vue.js"],
      },
      {
        title: "Personal Portfolio",
        description:
          "Responsive and modern portfolio with Spotify-inspired design, built with Next.js and Tailwind CSS. Features projects, skills, and experience in an elegant way.",
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      },
      {
        title: "📐 Calculus for Devs",
        description:
          "Educational platform with practical code examples organized by modules, teaching fundamental calculus concepts applied to programming. Ideal for developers who want to master math in software development.",
        tech: ["Python", "JavaScript", "Markdown", "Git"],
      },
      {
        title: "Pipeline Automator",
        description:
          "Desktop tool with an intuitive interface for automated CI/CD pipeline creation. Eliminates complex manual configuration by integrating with Jenkins and Docker for simplified deployment.",
        tech: ["Java", "JavaFX", "Docker", "Jenkins", "Shell Script"],
      },
      {
        title: "DevInterviewSimulator",
        description:
          "Interactive tool for personalized technical interview preparation. Generates dynamic questions based on the developer's technologies and frameworks, simulating real interviews.",
        tech: ["Python", "AI", "FastAPI", "React"],
      },
      {
        title: "ShortMe",
        description:
          "Bio link platform that centralizes multiple links in a single personalized page. Ideal for content creators and companies who need to share social media, websites, stores, and media in an organized way.",
        tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      },
    ],
  },
  openedProjects: {
    title: "Projects",
    viewOnGithub: "View on GitHub",
    subtitle: (count) => `${count} completed projects • Updated October 2025`,
    items: [
      {
        title: "ProStaff API",
        description:
          "Robust Ruby on Rails API for e-sports team management. Modular architecture with dedicated modules for scouting, analytics, scheduling, and Riot Games API integration. Includes JWT auth, Sidekiq, Redis cache, and RSpec tests.",
      },
      {
        title: "ProStaff Riot Gateway",
        description:
          "Go API gateway centralizing Riot Games API access with rate limiting, dual-layer caching (LRU + Redis), circuit breakers, regional routing, and JWT auth between services.",
      },
      {
        title: "Clube do Java E-commerce",
        description:
          "E-commerce platform with Vue.js and Java, payment API integration, shipping, chatbot, and SEO optimization.",
      },
      {
        title: "ProStaff Scrims",
        description:
          "Scrimmage management platform for LoL esports teams. Scheduling, analytics, matchmaking, inhouse sessions, and public lobbies built with Next.js 15 and TanStack Query.",
      },
      {
        title: "ArenaBR",
        description:
          "Amateur LoL tournament platform with double-elimination brackets, team enrollment, match reporting, and Pix payment. Retro HUD design with gold/teal palette.",
      },
      {
        title: "Kings Lendas Cup",
        description:
          "League of Legends tournament platform with live standings, match schedule, team and player profiles, and champion stats. Integrated with the Leaguepedia API.",
      },
      {
        title: "API REST Golang",
        description:
          "Modular RESTful API for e-commerce management built in Golang. Clean architecture, Docker support, and PostgreSQL.",
      },
      {
        title: "Fabmed Distribuidora",
        description:
          "Visual rebranding focused on usability and modern design. Front-end with React.js and back-end with Node.js, Intranet integration, chatbot, and SEO.",
      },
      {
        title: "Personal Portfolio ♺",
        description:
          "Responsive and modern portfolio with Spotify-inspired design, built with Next.js and Tailwind CSS.",
      },
    ],
  },
  tutorial: {
    title: "Interactive Portfolio!",
    sectionRef: "Professional Experience",
    explore: "Also explore projects and technologies",
    closeLabel: "Close tutorial",
  },
  cvUrl: "https://drive.google.com/file/d/18H7pqTMjzGJY1LrAeYyDf_0jKI0uPemU/view",
  links: {
    tagline: "Software Architect • AppSec • DevSecOps",
    portfolio: "Portfolio",
    blog: "Blog",
    linkedin: "LinkedIn",
    github: "GitHub",
    instagram: "Instagram",
    x: "X (Twitter)",
    telegram: "Telegram",
    youtube: "YouTube",
  },
};
