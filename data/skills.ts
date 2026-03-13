export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["Rust", "TypeScript", "JavaScript"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Prisma", "PostgreSQL"],
  },
  {
    category: "Blockchain",
    skills: ["Solana", "Anchor", "Stellar", "IPFS"],
  },
  {
    category: "Frontend",
    skills: ["Next.js", "React", "TailwindCSS"],
  },
];
