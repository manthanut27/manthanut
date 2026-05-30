const HELP_OUTPUT = [
  "Available commands:",
  "",
  "  whoami     — who is Manthan?",
  "  projects   — list shipped projects",
  "  skills     — tech stack overview",
  "  contact    — how to reach me",
  "  clear      — clear terminal",
  "  exit       — close terminal",
  "",
  "Type a command and press Enter.",
];

const WHOAMI_OUTPUT = [
  "┌─────────────────────────────────────┐",
  "│  Manthan Utekar                     │",
  "│  Full-Stack Developer               │",
  "│  Kalyan, Mumbai, India              │",
  "│  Status: Available for work         │",
  "│  Age: 19                            │",
  "│  Education: BCA, Sahyog College     │",
  "│  GPA: 8.75 / 10                     │",
  "└─────────────────────────────────────┘",
];

const PROJECTS_OUTPUT = [
  "Projects:",
  "",
  "  [●] Eva Bloom          — Full-stack jewelry e-commerce    [LIVE]",
  "  [◐] FitMirror          — AI fashion fit analyzer          [WIP]",
  "  [●] React Quiz App     — Context API quiz platform        [LIVE]",
  "",
  "  Total: 3 projects | 2 live | 1 in progress",
];

const SKILLS_OUTPUT = [
  "Skills:",
  "",
  "  Frontend   →  React, Vite, Tailwind CSS v4, Framer Motion, GSAP, Three.js",
  "  Backend    →  Node.js, Express, Prisma, Zod",
  "  Database   →  Supabase (PostgreSQL), Upstash Redis",
  "  Tools      →  Git, GitHub Actions, Vercel, Render, VS Code",
  "  Learning   →  Python, AI Agents",
];

const CONTACT_OUTPUT = [
  "Contact:",
  "",
  "  Email      →  manthan@manthanut.site",
  "  Portfolio   →  manthanut.site",
  "  GitHub     →  github.com/manthanut27",
  "  LinkedIn   →  linkedin.com/in/manthanut27",
];

export type CommandResult = {
  type: "output" | "clear" | "exit";
  lines?: string[];
};

export function handleCommand(input: string): CommandResult {
  const cmd = input.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return { type: "output", lines: HELP_OUTPUT };
    case "whoami":
      return { type: "output", lines: WHOAMI_OUTPUT };
    case "projects":
      return { type: "output", lines: PROJECTS_OUTPUT };
    case "skills":
      return { type: "output", lines: SKILLS_OUTPUT };
    case "contact":
      return { type: "output", lines: CONTACT_OUTPUT };
    case "clear":
      return { type: "clear" };
    case "exit":
      return { type: "exit" };
    default:
      return {
        type: "output",
        lines: [`command not found: ${input}. Type 'help' for available commands.`],
      };
  }
}
