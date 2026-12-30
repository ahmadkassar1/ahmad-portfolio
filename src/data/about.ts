import { site } from "@/data/site";

// Shared by the ledger and the Ops Deck so both views tell the same story.
export const aboutNarrative = [
  "I am a full-stack developer and ERP specialist focused on B2B business software, from project management, finance, accounting, sales, and stock management to configurable forms and Kanban workflows.",
  "At Horecons I build full stack features for a multi-tenant ERP: Laravel APIs, database migrations, and the React and Next.js screens that use them. Before that, at Interphase, I built Angular and TypeScript modules for a task management platform. My own projects use Next.js, PostgreSQL, Supabase, and AI integrations.",
  "I focus on reusable components, clear data flows, accessible controls, and automated tests. My training includes coursework with Programming Advices and Scrimba, plus participation in the four-week assessment at 42 Beirut.",
];

export const aboutFacts = [
  { label: "Location", value: site.location },
  { label: "Languages", value: "Arabic & English" },
  { label: "Focus", value: "B2B ERP, SaaS & AI integrations" },
  { label: "Development", value: "Interfaces, APIs & data" },
];
