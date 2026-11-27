// Everything the site says about Nishtha lives here, so content edits never
// need to touch layout code. Sources: docs/resume-info.md + the old portfolio.

export const profile = {
  name: "Nishtha Pant",
  role: "Full-Stack Engineer",
  location: "Nainital, India",
  email: "nishthapnt@gmail.com",
  github: "https://github.com/nishthapnt",
  linkedin: "https://www.linkedin.com/in/nishtha-pant-4a8748268/",
  resume:
    "https://drive.google.com/file/d/1HeJUAvJeSAGdExvFAa2N0fIcM_fFCVVJ/view?usp=sharing",
  formspree: "https://formspree.io/f/mykdeovq",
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
    skills: ["Python", "TypeScript", "JavaScript (ES6+)", "SQL", "Java", "C++"],
  },
  {
    title: "Integration & Data",
    color: "var(--color-pink)",
    skills: [
      "REST APIs",
      "Webhooks",
      "Third-party APIs",
      "Data Mapping & Transformation",
      "n8n",
      "Inngest",
      "Async Processing",
      "WebSockets",
      "FFmpeg",
    ],
  },
  {
    title: "Backend & Databases",
    color: "var(--color-sky)",
    skills: [
      "Node.js",
      "Express.js",
      "Fastify",
      "Bun",
      "GraphQL Yoga",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Neon",
      "Prisma",
      "Drizzle ORM",
    ],
  },
  {
    title: "AI & LLM",
    color: "var(--color-coral)",
    skills: [
      "LLM APIs",
      "Structured Outputs",
      "Prompt & Context Design",
      "Embeddings",
      "Semantic Search",
      "RAG Pipelines",
      "AI Agents",
      "LangChain",
      "ChromaDB",
      "Transformers.js",
      "Sentence Transformers",
      "Groq",
    ],
  },
  {
    title: "Tools & Deployment",
    color: "var(--color-hoodie)",
    skills: ["Git", "GitHub", "Docker", "CI/CD", "Vercel", "Render", "Capacitor"],
  },
  {
    title: "Frontend",
    color: "var(--color-leaf)",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Zustand"],
  },
];

export const experience = [
  {
    role: "AI Automation & Full-Stack Developer Intern",
    company: "OptiServ Consulting Private Limited",
    period: "Aug 2026 to Nov 2026",
    color: "var(--color-coral)",
    points: [
      "Integrated third-party services and managed data flows across products including FreshCAN, Kinetix and Kangrooo, owning deployment, production debugging and end-to-end feature delivery.",
      "Designed n8n and Inngest workflows with webhooks, async processing, polling, retries and API orchestration across third-party services.",
      "Shipped full-stack features with Next.js, React, TypeScript, Node.js and database integrations.",
      "Connected LLM, image and video generation and voice synthesis APIs into production apps, including an automated video pipeline from script and storyboard through narration and FFmpeg composition.",
    ],
    tags: ["API Integrations", "n8n", "Inngest", "Node.js", "Next.js", "TypeScript", "LLM APIs"],
  },
  {
    role: "Software Engineering Intern",
    company: "PIdust Technologies",
    period: "Nov 2025 to Aug 2026",
    color: "var(--color-sky)",
    points: [
      "Developed and shipped full-stack web apps with React.js and Express.js using a component-based, maintainable architecture.",
      "Found and fixed performance bottlenecks through debugging and targeted optimizations.",
      "Built responsive, fast UIs and the company website with structured content layouts.",
      "Collaborated through Git and GitHub across the whole development lifecycle.",
    ],
    tags: ["React.js", "Express.js", "Performance", "Git"],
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
  color: string;
};

export const featuredProjects: Project[] = [
  {
    title: "Tracebase",
    kind: "Error monitoring platform",
    description:
      "Drop-in SDKs capture crashes from Node.js and browser apps; an async pipeline groups them into issues and sends alerts, and an LLM explains the probable cause with a suggested fix.",
    points: [
      "LLM analysis of every captured error: probable cause, explanation and suggested fix",
      "MiniLM embeddings + cosine similarity to group semantically similar errors, beyond exact fingerprints",
      "Custom JS SDKs with stack-trace normalization and SHA-256 fingerprinting",
      "Inngest pipelines for batching, retries, background jobs and email alerts",
      "Multi-tenant: JWT auth, role-based access, project-level authorization and API keys",
    ],
    tags: ["TypeScript", "Fastify", "React", "PostgreSQL", "Drizzle", "Inngest", "Transformers.js", "Groq"],
    link: "https://tracebase-app.vercel.app/",
    image: "/images/projects/tracebase.webp",
    color: "var(--color-coral)",
  },
  {
    title: "TypeSpeed",
    kind: "Full-stack web & Android app",
    description:
      "A typing-speed application with a global leaderboard, personal dashboards and game history, shipped on the web and as a native Android app.",
    points: [
      "TypeScript monorepo: Next.js frontend + Bun-powered GraphQL Yoga backend",
      "JWT auth with bcrypt and server-side identity checks on every submitted result",
      "Packaged for Android with Capacitor, solving CORS, API connectivity and keyboard issues",
      "Cold-start handling and progressive retries for the Render-hosted backend",
      "Automated API tests with Bun's test runner",
    ],
    tags: ["Next.js", "TypeScript", "GraphQL Yoga", "Bun", "Prisma", "PostgreSQL", "Capacitor"],
    image: "/images/projects/typespeed.webp",
    link: "https://typing-game-tawny-beta.vercel.app/",
    color: "var(--color-sun)",
  },
  {
    title: "SyncSpace",
    kind: "Real-time collaboration",
    description:
      "A real-time collaboration platform with video chat, synchronized YouTube watch parties and a collaborative drawing canvas.",
    points: [
      "WebSocket sync of interactions and app state across concurrent users",
      "Collaborative drawing built on the HTML Canvas API",
      "Video chat rooms and watch parties kept in sync across all participants",
    ],
    tags: ["React", "Node.js", "WebSockets", "Canvas API"],
    link: "https://sync-space-iota.vercel.app/",
    image: "/images/projects/syncspace.webp",
    color: "var(--color-sky)",
  },
];

export const moreProjects: Project[] = [
  {
    title: "Bookly",
    kind: "Appointment scheduling",
    description:
      "Full-stack scheduling platform where customers book appointments through an interactive calendar.",
    tags: ["Next.js", "TypeScript", "MongoDB", "JWT Auth", "Tailwind CSS"],
    link: "https://bookly-three-orcin.vercel.app/",
    image: "/images/projects/bookly.webp",
    color: "var(--color-leaf)",
  },
  {
    title: "PIdust.tech",
    kind: "Company website",
    description:
      "Responsive, performance-focused website for PIdust Technologies with clean, well-structured content.",
    tags: ["Next.js", "Tailwind CSS", "Responsive Design"],
    link: "https://www.pidust.tech/",
    image: "/images/projects/pidust.webp",
    color: "var(--color-hoodie)",
  },
  {
    title: "Warung Laisan",
    kind: "Restaurant website",
    description:
      "Website for a seafood restaurant, focused on clear navigation and strong visual presentation.",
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
    "Built an AI-powered pipeline for automated processing and annotation of large-scale NASA satellite imagery.",
    "Applied generative AI techniques to improve interpretation and analysis of complex scientific datasets.",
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
