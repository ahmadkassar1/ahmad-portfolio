export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "PHP", "HTML", "CSS / SCSS", "SQL"],
  },
  {
    label: "Frameworks & UI",
    items: [
      "Angular — standalone components, signals",
      "React",
      "Next.js — App Router",
      "Laravel",
      "Tailwind CSS",
      "Component-driven design (shadcn/ui patterns)",
    ],
  },
  {
    label: "State & data",
    items: [
      "Angular Signals · SignalStore concepts",
      "RxJS",
      "REST APIs · async programming",
      "Next.js API routes",
      "Supabase",
      "PostgreSQL",
      "MySQL",
      "Routing, guards & navigation flows",
    ],
  },
  {
    label: "Tooling",
    items: [
      "Git / GitHub",
      "Angular CLI · Vite · Webpack",
      "Vercel",
      "Linux & shell",
      "n8n automation",
      "AI feature integration",
      "Playwright · Vitest · Pest · Jasmine",
    ],
  },
  {
    label: "Systems foundations",
    items: [
      "C / C++",
      "Algorithms & data structures",
      "Memory management",
      "Peer code review",
    ],
  },
];
