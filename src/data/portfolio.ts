// Everything the site says about Nishtha lives here, so content edits never
// need to touch layout code. The resume PDF is generated from this file too
// (`npm run resume`), so the site and the resume can't drift apart.

export const profile = {
  name: "Nishtha Pant",
  role: "Software Engineer · Full-Stack & AI",
  location: "Nainital, India",
  email: "nishthapnt@gmail.com",
  github: "https://github.com/nishthapnt",
  linkedin: "https://www.linkedin.com/in/nishtha-pant-4a8748268/",
  website: "https://nishthapnt-portfolio.vercel.app/",
  resume: "/nishthapnt_resume.pdf",
  formspree: "https://formspree.io/f/mykdeovq",
  // Resume-only: the one-paragraph summary at the top of the PDF.
  summary:
    "Full-stack and AI software engineer building production web apps in TypeScript, React, Next.js, Node.js and PostgreSQL. Ships LLM features end to end: embeddings-based semantic search, structured outputs and event-driven workflows (Inngest, n8n), from design through testing, deployment and production debugging.",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "designs", label: "Designs" },
  { id: "contact", label: "Contact" },
];

export const skillGroups = [
  {
    title: "Languages",
    color: "var(--color-sun)",
    skills: [
      "TypeScript",
      "JavaScript",
      "Python",
      "SQL",
      "Java",
      "C++ (foundational)",
    ],
  },
  {
    title: "Frontend",
    color: "var(--color-leaf)",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Zustand",
      "HTML & CSS",
    ],
  },
  {
    title: "Backend & Databases",
    color: "var(--color-sky)",
    skills: [
      "Node.js",
      "Express",
      "Fastify",
      "Bun",
      "GraphQL Yoga",
      "Socket.IO",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Drizzle ORM",
      "Supabase",
    ],
  },
  {
    title: "AI & LLM",
    color: "var(--color-coral)",
    skills: [
      "LLM APIs",
      "AI Agents",
      "Embeddings & Semantic Search",
      "Structured Outputs",
      "Prompt Engineering",
      "LangChain",
      "Transformers.js",
      "Groq",
    ],
  },
  {
    title: "Integration & Automation",
    color: "var(--color-pink)",
    skills: [
      "REST APIs",
      "Webhooks",
      "WebSockets",
      "n8n",
      "Inngest",
      "Async Processing",
      "FFmpeg",
    ],
  },
  {
    title: "DevOps & Tools",
    color: "var(--color-hoodie)",
    skills: [
      "Git",
      "GitHub Actions CI",
      "Docker",
      "Vitest",
      "Unit & E2E Testing",
      "Vercel",
      "Render",
      "Capacitor",
    ],
  },
];

export const experience = [
  {
    role: "AI Automation & Full-Stack Developer Intern",
    company: "OptiServ Consulting Private Limited",
    period: "Aug 2026 to Nov 2026",
    color: "var(--color-coral)",
    points: [
      "Shipped full-stack features in Next.js, React, TypeScript and Node.js across FreshCAN, Kinetix and Kangrooo.",
      "Built AI content-generation services on LLM, image, video and voice APIs, including an FFmpeg video pipeline.",
      "Designed n8n and Inngest workflows with webhooks, polling, retries and API orchestration.",
      "Owned deployment, production debugging and end-to-end feature delivery.",
    ],
    tags: ["Next.js", "TypeScript", "Node.js", "LLM APIs", "n8n", "Inngest"],
  },
  {
    role: "Software Engineering Intern",
    company: "PIdust Technologies",
    period: "Nov 2025 to Aug 2026",
    color: "var(--color-sky)",
    points: [
      "Built and shipped full-stack web apps with React and Express.",
      "Diagnosed and fixed performance bottlenecks with targeted optimizations.",
      "Built the company website with responsive, fast-loading interfaces.",
    ],
    tags: ["React", "Express", "Performance", "Git"],
  },
];

export type Project = {
  title: string;
  kind: string;
  description: string;
  points?: string[];
  tags: string[];
  link?: string;
  image: string;
  /** include this project in the generated resume */
  resume?: boolean;
  color: string;
};

export const featuredProjects: Project[] = [
  {
    title: "Tracebase",
    kind: "AI-powered error monitoring platform",
    description:
      "SDKs capture errors from Node.js and browser apps, an async pipeline groups them into issues, and an LLM suggests the probable cause and fix.",
    points: [
      "Multi-tenant backend: JWT auth, RBAC, project-level authorization and API keys",
      "Node.js and browser SDKs with stack-trace normalization and SHA-256 fingerprinting",
      "Inngest event pipeline with batching, retries and email alerts",
      "MiniLM embeddings to group similar errors; LLM root-cause analysis and fix suggestions",
    ],
    tags: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "Inngest", "Groq", "React", "Drizzle", "Transformers.js"],
    link: "https://tracebase-app.vercel.app/",
    image: "/images/projects/tracebase.webp",
    color: "var(--color-coral)",
    resume: true,
  },
  {
    title: "TypeSpeed",
    kind: "Full-stack web & Android app",
    description:
      "Typing-speed app with a global leaderboard, personal dashboards and game history, on the web and Android.",
    points: [
      "TypeScript monorepo: Next.js frontend, Bun and GraphQL Yoga backend, Prisma and PostgreSQL",
      "JWT and bcrypt auth with server-side verification; API tests with Bun's test runner",
      "Android build with Capacitor; cold-start handling and retries for the Render backend",
    ],
    tags: ["Next.js", "TypeScript", "GraphQL Yoga", "Bun", "Prisma", "PostgreSQL", "Docker", "Capacitor"],
    image: "/images/projects/typespeed.webp",
    link: "https://typing-game-tawny-beta.vercel.app/",
    color: "var(--color-sun)",
    resume: true,
  },
  {
    title: "SyncSpace",
    kind: "Real-time collaboration platform",
    description:
      "Real-time rooms with chat, a shared whiteboard and synchronized video watching. No sign-up: create a room and share the link.",
    points: [
      "Express, Socket.IO and MongoDB server with password-protected rooms, rate limiting and Helmet",
      "Shared whiteboard (fabric.js) with live cursors, undo/redo and saved boards; synced video queue",
      "Unit tests (Vitest, node:test) and end-to-end browser tests running in GitHub Actions CI",
    ],
    tags: ["React", "Node.js", "Express", "Socket.IO", "MongoDB", "GitHub Actions"],
    link: "https://sync-space-iota.vercel.app/",
    image: "/images/projects/syncspace.webp",
    color: "var(--color-sky)",
    resume: true,
  },
];

export const moreProjects: Project[] = [
  {
    title: "Bookly",
    kind: "Appointment scheduling",
    description:
      "Appointment booking platform with an interactive calendar and JWT authentication.",
    tags: ["Next.js", "TypeScript", "MongoDB", "JWT Auth", "Tailwind CSS"],
    link: "https://bookly-three-orcin.vercel.app/",
    image: "/images/projects/bookly.webp",
    color: "var(--color-leaf)",
  },
  {
    title: "PIdust.tech",
    kind: "Company website",
    description:
      "Responsive, performance-focused company website for PIdust Technologies.",
    tags: ["Next.js", "Tailwind CSS", "Responsive Design"],
    link: "https://www.pidust.tech/",
    image: "/images/projects/pidust.webp",
    color: "var(--color-hoodie)",
  },
  {
    title: "Warung Laisan",
    kind: "Restaurant website",
    description:
      "Responsive restaurant website with clear navigation and menu presentation.",
    tags: ["React", "CSS", "Responsive Design"],
    link: "https://www.laisanseafoodrestorant.com/",
    image: "/images/projects/warung.webp",
    color: "var(--color-pink)",
  },
];

export const achievement = {
  title: "NASA Space Apps Challenge",
  place: "2nd Place",
  year: "2025",
  project: "AI/GenAI Satellite Imagery Processing System",
  points: [
    "Built a generative AI pipeline that processes and annotates large-scale NASA satellite imagery for scientific analysis.",
  ],
};

export const education = [
  {
    school: "Birla Institute of Applied Sciences",
    degree: "B.Tech in Computer Science and Engineering",
    period: "Aug 2023 to Aug 2027",
  },
  {
    school: "D.A.V. Centenary Public School",
    degree: "Higher Secondary (Class XII)",
    period: "Mar 2021 to Mar 2023",
  },
];

export const designs = [
  {
    src: "/images/designs/creation.webp",
    title: "Creation",
    description:
      "Illustration concept using a quadratic color scheme.",
    width: 1400,
    height: 1680,
  },
  {
    src: "/images/designs/pencil.webp",
    title: "Pencil",
    description:
      "Illustration and typography study using a complementary color scheme.",
    width: 1400,
    height: 1680,
  },
];
