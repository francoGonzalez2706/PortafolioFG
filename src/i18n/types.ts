import type { ExperienceId } from "@components/Experience/ExperienceData";
import type { SkillGroupId } from "@components/skills/skillGroups";

export type Lang = "en" | "es";

export type ExperienceCopy = {
  position: string;
  /** Overrides the default company name (e.g. a translated university name). */
  company?: string;
  description: string;
  highlights?: { name: string; summary: string }[];
  responsibilities: string[];
};

export type Dictionary = {
  meta: { htmlLang: string; switchLabel: string };
  nav: {
    about: string;
    skillData: string;
    experience: string;
    contact: string;
    resume: string;
    openMenu: string;
    closeMenu: string;
    toDark: string;
    toLight: string;
    language: string;
    primary: string;
  };
  hero: {
    role: string;
    titleWords: string[];
    highlightWord: string;
    description: string;
    ctaContact: string;
    ctaWork: string;
    openToWork: string;
    scrollDown: string;
    photoAlt: string;
    socialLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    yearsLine1: string;
    yearsLine2: string;
    lead: string;
    paragraphs: string[];
    facts: {
      name: string;
      location: string;
      email: string;
      availability: string;
    };
    availabilityValue: string;
    downloadCv: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: Record<
      SkillGroupId,
      { title: string; blurb: string; skills?: string[] }
    >;
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    current: string;
    present: string;
    showMore: (count: number) => string;
    showLess: string;
    opensInNewTab: string;
    technologies: string;
    items: Record<ExperienceId, ExperienceCopy>;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    infoHeading: string;
    labels: { location: string; email: string; phone: string };
    availabilityHeading: string;
    availableWord: string;
    availableRest: string;
    availabilityText: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      subjectPlaceholder: string;
      messagePlaceholder: string;
      send: string;
      sending: string;
    };
    copyEmail: string;
    copied: string;
    toastSuccess: string;
    toastError: string;
  };
  footer: {
    tagline: string;
    navHeading: string;
    socialHeading: string;
    localTime: string;
    builtWith: string;
    rights: string;
    backToTop: string;
  };
  notFound: { title: string; text: string; back: string };
  goTop: string;
};
