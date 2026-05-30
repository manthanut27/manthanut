export interface SkillCategory {
  label: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    label: "Frontend",
    skills: ["React", "Vite", "Tailwind CSS v4", "Framer Motion", "GSAP", "Three.js"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express", "Prisma", "Zod"],
  },
  {
    label: "Database",
    skills: ["Supabase (PostgreSQL)", "Upstash Redis"],
  },
  {
    label: "Tools",
    skills: ["Git", "GitHub Actions", "Vercel", "Render", "VS Code"],
  },
  {
    label: "Learning",
    skills: ["Python", "AI Agents"],
  },
];
