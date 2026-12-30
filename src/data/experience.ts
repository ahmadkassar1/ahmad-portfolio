/* Deliberately compact: this site leads with work and capability —
   employment history is supporting evidence, not the spine. */

export type Shipped = {
  platform: string;
  context: string;
  period: string;
  summary: string;
};

export const shipped: Shipped[] = [
  {
    platform: "TheBridge ERP",
    context: "Horecons",
    period: "2025 – Present",
    summary:
      "Full stack features for a multi-tenant ERP across HR, payroll, inventory, accounting, sales, and project management. Laravel APIs and MySQL migrations, React and Next.js screens, and automated tests.",
  },
  {
    platform: "Populus",
    context: "Interphase",
    period: "2024 – 2025",
    summary:
      "Kanban boards, form-builder flows, and website-builder modules on an ERP-style platform with configurable workflows.",
  },
];

export const training =
  "Programming Advices · Scrimba Learn React · 42 Beirut assessment participation";
