export interface Project {
  id: string;
  name: string;
  status: "live" | "wip";
  shortDesc: string;
  fullDesc: string;
  role: string;
  stack: string[];
  github: string;
  live: string | null;
  outcome: string;
}

export const projects: Project[] = [
  {
    id: "eva-bloom",
    name: "Eva Bloom",
    status: "live",
    shortDesc: "Full-stack jewelry e-commerce platform built solo.",
    fullDesc:
      "End-to-end jewelry store with RBAC, Razorpay payments, Supabase auth, order management, and Resend email. Deployed on Vercel + Render.",
    role: "Solo Developer — product, design, backend, frontend, DevOps",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS v4",
      "Framer Motion",
      "Node.js",
      "Express",
      "Prisma",
      "Supabase",
      "Upstash Redis",
      "Razorpay",
      "Resend",
      "Vercel",
      "Render",
    ],
    github: "https://github.com/manthanut27/eva-bloom",
    live: "https://eva-bloom.vercel.app",
    outcome:
      "Production-grade platform with full auth, payments, and admin dashboard.",
  },
  {
    id: "fitmirror",
    name: "FitMirror",
    status: "wip",
    shortDesc: "AI-powered fashion fit analyzer using Claude Vision API.",
    fullDesc:
      "Upload an outfit photo and get AI-generated fit analysis. Three.js 3D body model overlay planned. Full Prisma/Supabase backend, Instagram presence @fitmirror_.",
    role: "Solo Developer — concept, branding, full-stack",
    stack: [
      "React",
      "Three.js",
      "React Three Fiber",
      "Claude Vision API",
      "Prisma",
      "Supabase",
      "Node.js",
    ],
    github: "https://github.com/manthanut27/fitmirror",
    live: null,
    outcome: "In active development. Branding and backend complete.",
  },
  {
    id: "react-quiz-app",
    name: "React Quiz App",
    status: "live",
    shortDesc:
      "Feature-rich quiz app with Context API and a localStorage leaderboard.",
    fullDesc:
      "Quiz app with multiple categories, animated transitions per question, global state via Context API, Framer Motion animations, React Router v6 routing, and a persistent leaderboard.",
    role: "Solo Developer",
    stack: [
      "React",
      "Framer Motion",
      "React Router v6",
      "Context API",
      "localStorage",
    ],
    github: "https://github.com/manthanut27/react-quiz-app",
    live: "https://react-quiz-app.vercel.app",
    outcome: "Polished UX with zero external state libraries.",
  },
];
