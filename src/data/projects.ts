export type ProjectView = { file: string; label: string; alt: string; lang?: string };
export type Project = {
  id: string;
  name: string;
  what: string;
  built: string;
  stack: string;
  links: { label: string; href: string }[];
  views: ProjectView[];
  /** Tile colour, and the colour a tile turns under the pointer. */
  color: string;
  hot: string;
};

export const projects: Project[] = [
  {
    id: "bnh-beauty",
    name: "BNH Beauty",
    what: "An online beauty store for Lebanon, in Arabic and English, with search, cart, checkout and order tracking.",
    built: "Behind it, an admin console runs orders, inventory and customers for three staff roles. Unit, database and end-to-end tests cover the core flows.",
    stack: "Next.js, TypeScript, PostgreSQL, Prisma",
    links: [{ label: "Open the store", href: "https://bnh-beauty.vercel.app/en" }],
    views: [
      { file: "bnh-en", label: "English", alt: "BNH Beauty store home page in English, with product boxes, offers and best sellers" },
      { file: "bnh-ar", label: "العربية", lang: "ar", alt: "The same store in Arabic, laid out from right to left" },
    ],
    color: "#7a0b3d",
    hot: "#ffffff",
  },
  {
    id: "tawqeeti",
    name: "Tawqeeti",
    what: "A booking platform for clinics and other appointment businesses. Clients book online and staff work from one calendar.",
    built: "Each business gets its own space on a shared system, with an AI assistant and every screen in Arabic and English.",
    stack: "Next.js, TypeScript, PostgreSQL, Drizzle, OpenAI API",
    links: [{ label: "Open the platform", href: "https://tawqeeti-app.vercel.app" }],
    views: [
      { file: "taw-en", label: "English", alt: "Tawqeeti home page in English, showing a booking card and a day of appointments" },
      { file: "taw-ar", label: "العربية", lang: "ar", alt: "The same page in Arabic, laid out from right to left" },
    ],
    color: "#0b3f42",
    hot: "#ffffff",
  },
  {
    id: "itlegend",
    name: "ITLegend Player",
    what: "A video course library and player, built from a Figma design for the ITLegend frontend challenge.",
    built: "It saves progress in the browser and adds worksheets, practice exams and keyboard controls. The code and test reports are public.",
    stack: "Next.js, TypeScript, CSS Modules, Playwright",
    links: [
      { label: "Open the player", href: "https://itlegend-course-player-taupe.vercel.app" },
      { label: "Read the source", href: "https://github.com/ahmadkassar1/itlegend-course-player" },
    ],
    views: [
      { file: "itl-home", label: "Library", alt: "Course library with a featured lesson, search, filters and six video courses" },
      { file: "itl-course", label: "Lesson", alt: "Lesson page with a video, topic list, course materials and comments" },
    ],
    color: "#17402f",
    hot: "#ffffff",
  },
];
