/** Language-neutral profile data shared by Hero, About, Contact and Footer. */
export const profile = {
  name: "Franco Gonzalez",
  email: "franco.gonzalez.reale.276@gmail.com",
  phone: "+54 261 252 1316",
  phoneHref: "tel:+542612521316",
  location: "Mendoza, Argentina",
  timeZone: "America/Argentina/Mendoza",
  careerStartYear: 2022,
} as const;

/** Iteron Software landing page. Swap here when the custom domain is live. */
export const iteronUrl = "https://iteron-landing-taupe.vercel.app/";

export const socialLinks = [
  {
    label: "LinkedIn",
    icon: "ri-linkedin-fill",
    href: "https://www.linkedin.com/in/franco-gonzalez-reale/",
  },
  {
    label: "GitHub",
    icon: "ri-github-fill",
    href: "https://github.com/francoGonzalez2706",
  },
  {
    label: "Instagram",
    icon: "ri-instagram-fill",
    href: "https://www.instagram.com/francogonzalez276/",
  },
] as const;

/** Section ids double as nav anchors and dictionary keys. */
export const sectionIds = [
  "about",
  "skillData",
  "experience",
  "contact",
] as const;
export type SectionId = (typeof sectionIds)[number];
