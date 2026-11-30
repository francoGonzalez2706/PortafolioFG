/**
 * Language-neutral skill groups. Titles and blurbs live in the i18n
 * dictionaries; a dictionary may also override `skills` for translatable labels.
 */
export type SkillGroupId =
  "frontend" | "motion" | "mobile" | "backend" | "data" | "tooling" | "design";

export type SkillGroup = {
  id: SkillGroupId;
  icon: string;
  /** RGB triplet, e.g. "30, 144, 245"; tints the icon, chips and spotlight. */
  accent: string;
  span: "wide" | "half" | "third";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    icon: "ri-reactjs-line",
    accent: "30, 144, 245",
    span: "wide",
    skills: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML & CSS",
      "Tailwind",
      "Zustand",
      "Redux",
    ],
  },
  {
    id: "motion",
    icon: "ri-box-3-line",
    accent: "170, 85, 255",
    span: "third",
    skills: ["Three.js", "R3F", "Framer Motion", "GSAP"],
  },
  {
    id: "mobile",
    icon: "ri-smartphone-line",
    accent: "20, 184, 166",
    span: "third",
    skills: ["React Native", "Expo"],
  },
  {
    id: "backend",
    icon: "ri-server-line",
    accent: "244, 67, 54",
    span: "third",
    skills: [
      "Node.js",
      "Express",
      "Python",
      "Django",
      "Flask",
      "Spring Boot",
      "WebSockets",
      "Celery",
    ],
  },
  {
    id: "data",
    icon: "ri-database-2-line",
    accent: "255, 136, 0",
    span: "third",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    id: "tooling",
    icon: "ri-tools-line",
    accent: "85, 136, 153",
    span: "half",
    skills: ["Git", "Docker", "Jest", "React Testing Library", "Vercel"],
  },
  {
    id: "design",
    icon: "ri-pen-nib-line",
    accent: "236, 72, 153",
    span: "half",
    skills: ["Figma", "UI/UX", "Responsive Design", "Accessibility"],
  },
];
