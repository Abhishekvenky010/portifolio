export interface Project {
  title: string;
  desc: string;
  tech: string[];
  github: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: "Zapier Automation Platform",
    desc: "Workflow automation platform with triggers and event-driven backend.",
    tech: ["Next.js", "Node.js", "Prisma", "PostgreSQL"],
    github: "https://github.com/Abhishekvenky010/zapier",
  },
  {
    title: "Social Recovery Wallet",
    desc: "Solana smart contract for wallet recovery via guardian approvals.",
    tech: ["Rust", "Solana", "Anchor"],
    github: "https://github.com/Abhishekvenky010/social-recovery-wallet",
  },
  {
    title: "Striver MPC Wallet",
    desc: "MPC threshold wallet using FROST protocol.",
    tech: ["Next.js", "Rust", "Stellar"],
    github: "https://github.com/Abhishekvenky010/stellar-mpc-tss-wallet-hackathon",
  },
];
