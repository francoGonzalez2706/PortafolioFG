import { iteronUrl } from "@data/profile";

/**
 * Language-neutral experience data. Translatable copy (position, description,
 * responsibilities, highlights) lives in the i18n dictionaries, keyed by `id`.
 * Dates are "YYYY-MM"; a missing `end` means the role is current.
 */
export type ExperienceId =
  "iteron" | "amelia" | "smartraining" | "utn" | "government";

export type ExperienceMeta = {
  id: ExperienceId;
  company: string;
  companyUrl?: string;
  start: string;
  end?: string;
  technologies: string[];
};

export const experienceData: ExperienceMeta[] = [
  {
    id: "iteron",
    company: "Iteron Software",
    companyUrl: iteronUrl,
    start: "2026-09",
    technologies: [
      "React",
      "TypeScript",
      "Django",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Node.js",
      "Tailwind",
      "GSAP",
      "Vercel",
    ],
  },
  {
    id: "amelia",
    company: "Amelia Hub",
    start: "2024-08",
    end: "2026-12",
    technologies: [
      "React",
      "TypeScript",
      "React Native",
      "Expo",
      "Python",
      "Flask",
      "WebSockets",
      "Three.js",
      "R3F",
      "Mapbox",
      "Zustand",
      "Jest",
      "React Testing Library",
    ],
  },
  {
    id: "smartraining",
    company: "Smartraining Chile",
    start: "2023-06",
    end: "2024-06",
    technologies: [
      "React",
      "TypeScript",
      "R3F",
      "Three.js",
      "Redux",
      "Node.js",
    ],
  },
  {
    id: "utn",
    company: "National Technological University (UTN) – Mendoza",
    start: "2023-03",
    end: "2026-06",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "React",
      "Java",
      "Spring Boot",
      "TypeScript",
    ],
  },
  {
    id: "government",
    company: "Casa de Gobierno de Mendoza",
    start: "2023-01",
    end: "2023-07",
    technologies: ["React", "TypeScript", "C#", "JavaScript", "CSS"],
  },
];

/** Formats "2024-08" as "Aug 2024" / "ago 2024" for the given locale. */
export const formatMonth = (yearMonth: string, locale: string) => {
  const [year, month] = yearMonth.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" })
    .format(new Date(year, month - 1, 1))
    .replace(".", "");
};
