import { FaGithub, FaLinkedin, FaXTwitter, FaEnvelope } from "react-icons/fa6";

export const engineer = {
  name: "Artem Murzo",
  title: "Software Engineer",
  location: "Reston, VA",
  available: false,
  resumeUrl: "https://earthddx.github.io/personal/resume.pdf",
  summary:
    "5+ years in the JS/TS ecosystem. I build full-stack products from database schemas and API design to polished UIs. Lately focused on AI-powered apps and cross-platform mobile.",
  stack: [
    "React",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "React Native",
    "Next.js",
  ],
  links: [
    { name: "GitHub", url: "https://github.com/earthddx", icon: FaGithub },
    { name: "LinkedIn", url: "https://linkedin.com/in/artemmurzo", icon: FaLinkedin },
    { name: "Twitter", url: "https://x.com/ArtemMurzo", icon: FaXTwitter },
    { name: "Email", url: "mailto:murzotom@rocketmail.com", icon: FaEnvelope },
  ],
};

export const experience = [
  {
    role: "Web Architect",
    company: "Bloomberg INDG",
    location: "Arlington, VA",
    period: "Apr 2026 – Present",
    bullets: [
      "Own frontend architecture for BGOV Workspaces (Vue 3, Vue Router, Pinia), a collaboration platform for government professionals to organize content alongside their own notes, comments, and meeting notes.",
      "Contribute to the Node.js/PostgreSQL backend, extending the schema to support new content types and supporting end-to-end encryption of sensitive data via AWS KMS.",
      "Building SSE-based streaming on the frontend to support an upcoming AI chat assistant, with planned involvement in the BGOV MCP server effort.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Pantheon Inc.",
    location: "Reston, VA",
    period: "Sep 2020 – Feb 2026",
    bullets: [
      "Drove core feature architecture for Odyssey Studio, leading the transition from a legacy system to a scalable no-code platform adopted by 30+ client organizations.",
      "Owned frontend architecture and implemented lazy loading, code splitting, and rendering optimizations — contributing to a 25% reduction in page load times.",
      "Co-led frontend modernization: refactored large monolithic modules into a feature-focused structure with reusable components and isolated business logic.",
      "Architected a hybrid mobile app with React Native and WebView, supporting offline PWA functionality and secure QR-based auth on iOS and Android.",
      "Built the frontend foundation for an AI-assisted code generation tool for dynamic, conversational creation of configurable UI components.",
    ],
  },
  {
    role: "Computer Engineer",
    company: "Computer Information Center",
    location: "Baikonur Cosmodrome, Kazakhstan",
    period: "Sep 2013 – Nov 2014",
    bullets: [
      "Developed and optimized 5+ math-intensive applications for real-time rocket telemetry calculations using Delphi and C++.",
      "Enhanced telemetry software with advanced algorithms for trajectory analysis and flight data processing.",
      "Collaborated with senior engineers to document technical processes and create troubleshooting guides.",
    ],
  },
];

export const stack = [
  { category: "Languages",           color: "#8b5cf6", items: ["TypeScript", "JavaScript", "HTML5", "CSS3", "SCSS"] },
  { category: "Frontend",            color: "#2563eb", items: ["React", "Next.js", "Tailwind CSS", "NativeWind", "Material UI"] },
  { category: "Mobile",              color: "#06b6d4", items: ["React Native", "Expo", "PWA", "WebView"] },
  { category: "State",               color: "#f59e0b", items: ["Zustand", "Recoil", "Jotai", "Context API", "TanStack Query"] },
  { category: "Backend & Data",      color: "#10b981", items: ["Node.js", "Express.js", "GraphQL", "MongoDB", "PostgreSQL", "Firebase", "Appwrite"] },
  { category: "Visualization & Maps",color: "#ec4899", items: ["D3.js", "Recharts", "Chart.js", "Google Maps", "Leaflet"] },
  { category: "Tooling",             color: "#6b7280", items: ["Git", "Vercel", "Vite", "Webpack", "Jest", "Storybook", "CI/CD", "Zod", "React Hook Form"] },
  { category: "AI",                  color: "#6366f1", items: ["Vercel AI SDK", "RAG", "pgvector"] },
];

export const usefulLinks = [
  {
    title: "5-Day Gen AI Intensive Course",
    source: "kaggle.com",
    tag: "AI",
    url: "https://www.kaggle.com/learn-guide/5-day-genai",
  },
  {
    title: "Algorithms",
    source: "Frontend Masters",
    tag: "Course",
    url: "https://frontendmasters.com/courses/algorithms/introduction/",
  },
  {
    title: "Interview Prep",
    source: "earthddx.github.io",
    tag: "DSA",
    url: "https://earthddx.github.io/interview-prep/",
  },
  {
    title: "NeetCode 150",
    source: "neetcode.io",
    tag: "DSA",
    url: "https://neetcode.io/practice/practice/neetcode150",
  },
  {
    title: "Bulletproof React",
    source: "github.com/alan2207",
    tag: "React",
    url: "https://github.com/alan2207/bulletproof-react",
  },
  {
    title: "React Design Patterns",
    source: "gist.github.com/dariuscosden",
    tag: "React",
    url: "https://gist.github.com/dariuscosden/52dc2376f05c7617f8ddc5fe7c5a41af",
  },
  {
    title: "Ref Callbacks, React 19, and the Compiler",
    source: "tkdodo.eu",
    tag: "React",
    url: "https://tkdodo.eu/blog/ref-callbacks-react-19-and-the-compiler",
  },
  {
    title: "Beyond React.memo: Smarter Performance Optimization",
    source: "cekrem.github.io",
    tag: "React",
    url: "https://cekrem.github.io/posts/beyond-react-memo-smarter-performance-optimization/",
  },
  {
    title: "React.memo: When It Helps, When It Hurts",
    source: "cekrem.github.io",
    tag: "React",
    url: "https://cekrem.github.io/posts/react-memo-when-it-helps-when-it-hurts/",
  },
  {
    title: "React Reconciliation Deep Dive",
    source: "cekrem.github.io",
    tag: "React",
    url: "https://cekrem.github.io/posts/react-reconciliation-deep-dive/",
  },
];

export const pipeline = [
  {
    title: "GenAI Fundamentals",
    provider: "Kaggle",
    status: "Coming up",
    link: "https://www.kaggle.com/learn-guide/5-day-genai",
  },
];
