import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: { htmlLang: "en", switchLabel: "Change language" },
  nav: {
    about: "About",
    skillData: "Skills",
    experience: "Experience",
    contact: "Contact",
    resume: "Resume",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    language: "Language",
    primary: "Primary",
  },
  hero: {
    role: "Full-Stack Developer",
    titleWords: ["Hi,", "I'm", "Franco", "Gonzalez"],
    highlightWord: "Franco",
    description:
      "Full-stack developer and co-founder of Iteron. I build dynamic, interactive web products with React, TypeScript and 3D technologies, from the first sketch to production.",
    ctaContact: "Get in touch",
    ctaWork: "See my work",
    openToWork: "Open to work",
    scrollDown: "Scroll down to About section",
    photoAlt: "Franco Gonzalez, Full-Stack Developer",
    socialLabel: "Social profiles",
  },
  about: {
    eyebrow: "01 · About",
    title: "Design-minded engineer, end to end",
    subtitle:
      "Learn more about my journey, experience, and what drives me as a developer.",
    imageAlt: "Modern workspace with code on screen",
    yearsLine1: "Years of",
    yearsLine2: "experience",
    lead: "I build products where design and engineering meet: fast, accessible interfaces backed by solid, maintainable systems.",
    paragraphs: [
      "I hold a degree in Software Development and work across the whole stack with React, TypeScript, Python and Node.js, including interactive 3D interfaces with Three.js.",
      "I care about code quality, performance and accessibility, and I enjoy turning complex problems into simple experiences, whether on a product team, in the classroom, or at Iteron, the studio I co-founded.",
    ],
    facts: {
      name: "Name",
      location: "Location",
      email: "Email",
      availability: "Availability",
    },
    availabilityValue: "Open to offers",
    downloadCv: "Download CV",
  },
  skills: {
    eyebrow: "02 · Skills",
    title: "Tools I build with",
    subtitle:
      "The stack I reach for every day, from pixel-level UI to the services and data behind it.",
    groups: {
      frontend: {
        title: "Frontend",
        blurb: "Fast, accessible interfaces that scale across teams.",
      },
      motion: {
        title: "3D & Motion",
        blurb: "Interactive scenes and meaningful animation.",
      },
      mobile: {
        title: "Mobile",
        blurb: "Cross-platform apps for iOS and Android.",
      },
      backend: {
        title: "Backend",
        blurb: "APIs, real-time features and background jobs.",
      },
      data: {
        title: "Data",
        blurb: "Relational and document stores, plus caching.",
      },
      tooling: {
        title: "Tooling & Quality",
        blurb: "Tests and workflows that keep shipping safe.",
      },
      design: {
        title: "Design",
        blurb: "From Figma to pixel-accurate, inclusive UI.",
      },
    },
  },
  experience: {
    eyebrow: "03 · Experience",
    title: "Where I've been building",
    subtitle:
      "From public-sector platforms to 3D simulations, teaching, and co-founding my own studio.",
    current: "Current",
    present: "Present",
    showMore: (count) => `Show ${count} more`,
    showLess: "Show less",
    opensInNewTab: "opens in a new tab",
    technologies: "Technologies",
    items: {
      iteron: {
        position: "Co-Founder & Full-Stack Developer",
        description:
          "Custom software studio based in Mendoza. We take products from discovery to production, shipping a working demo every two weeks.",
        highlights: [
          {
            name: "Turnia",
            summary:
              "Appointment booking and clinical notes for an independent psychologist (React 19, Django, PostgreSQL, Celery/Redis).",
          },
          {
            name: "Fay's Panificados",
            summary:
              "Ordering, preparation and delivery platform with WhatsApp notifications for a bakery.",
          },
          {
            name: "Alquitales",
            summary:
              "Replaced spreadsheet-driven operations with a system that calculates and reports on its own.",
          },
          {
            name: "Iteron landing",
            summary:
              "Studio website with scroll-driven animations built on GSAP and Lenis.",
          },
        ],
        responsibilities: [
          "Co-founded the studio and lead product discovery with clients, defining what is worth building first.",
          "Architect and build full-stack products end to end, from data model to deployment and monitoring.",
          "Run two-week iterations that end in a working demo clients can try themselves.",
          "Estimate and plan work in closed stages, explaining technical trade-offs in business terms.",
        ],
      },
      amelia: {
        position: "Mid-Level Full-Stack Developer",
        description:
          "Development of scalable web and mobile applications, integrating frontend, backend, and real-time solutions with a strong focus on performance and maintainability.",
        responsibilities: [
          "Developed and maintained SPA web applications using React and TypeScript, delivering dynamic and high-performance user interfaces.",
          "Designed, implemented, and optimized reusable UI component libraries, published on npm, ensuring scalability and consistency across multiple projects.",
          "Built RESTful APIs using Flask and Python, handling authentication, data processing, and integration with frontend and mobile applications.",
          "Developed and maintained cross-platform mobile applications using React Native and Expo for iOS and Android.",
          "Implemented real-time features using WebSockets, enabling live data synchronization between backend services and web/mobile clients.",
          "Implemented interactive 3D interfaces using Three.js and React Three Fiber (R3F), enhancing data visualization and user interaction.",
          "Integrated interactive maps using Mapbox, supporting advanced geospatial visualization use cases.",
          "Developed modular and scalable systems based on clean architecture and design patterns, ensuring long-term maintainability.",
          "Integrated state management solutions such as Zustand to improve application predictability and performance.",
          "Developed unit and integration tests using Jest and React Testing Library to ensure application reliability and stability.",
          "Applied accessibility, performance optimization, and best practices to ensure inclusive and efficient user experiences.",
        ],
      },
      smartraining: {
        position: "Frontend Developer",
        description:
          "Developed an interactive platform for web simulation visualization, combining React, TypeScript, and React Three Fiber to render dynamic 3D environments.",
        responsibilities: [
          "Created real-time interactive games and experiences, optimizing loading times and performance through WebGL and Three.js techniques.",
          "Implemented a modular architecture for integrating new simulations without affecting the main code structure.",
          "Designed and developed a low-code platform, enabling users to create and configure web simulations without programming knowledge.",
          "Implemented an intuitive drag-and-drop interface for composing scenarios, simulation logic, and customizing 3D elements.",
          "Managed global state with Redux, synchronizing changes in real time within the editor.",
          "Integrated a system for exporting and loading simulations, allowing for project reuse and sharing within the platform.",
        ],
      },
      utn: {
        position: "University Teacher",
        description:
          "Taught two undergraduate courses focused on software engineering practices and full-stack web development, guiding students through hands-on projects using modern technologies and frameworks.",
        responsibilities: [
          "Instructed the Backend Development Laboratory course, focusing on building RESTful APIs using Node.js, Express, MongoDB, and PostgreSQL.",
          "Designed and assessed practical assignments involving user authentication, database design, and middleware architecture.",
          "Taught Methodology for Software Development, mentoring students in full-stack application design using React.js for the frontend and Java Spring Boot for the backend.",
          "Guided students in building an e-commerce platform from scratch, covering domain modeling, component architecture, state management, and deployment.",
          "Introduced real-world development workflows, including Git-based version control, agile methodology, and API integration.",
          "Supervised final projects, promoting best practices in clean code, modularization, and scalable system design.",
          "Encouraged collaborative problem solving and team-based software development through project-based learning.",
        ],
      },
      government: {
        position: "Junior Frontend Developer",
        description:
          "Developed a web platform for managing and maintaining public works in Mendoza.",
        responsibilities: [
          "Implemented an intuitive and accessible interface, facilitating real-time project visualization and management.",
          "Created reusable components to ensure scalability and maintainability of the application.",
          "Worked under the Scrum methodology, participating in planning meetings, daily stand-ups, and retrospectives.",
          "Managed versions and collaborated with the team using Git and GitHub, following workflows like Gitflow.",
        ],
      },
    },
  },
  contact: {
    eyebrow: "04 · Contact",
    title: "Let's build something together",
    subtitle:
      "Interested in working together? Fill out the form and I'll get back to you as soon as possible.",
    infoHeading: "Contact information",
    labels: { location: "Location", email: "Email", phone: "Phone" },
    availabilityHeading: "Availability",
    availableWord: "Available",
    availableRest: "for new opportunities.",
    availabilityText:
      "Looking for remote positions and interesting projects where I can contribute my full-stack expertise.",
    form: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      namePlaceholder: "Jane Doe",
      emailPlaceholder: "jane@company.com",
      subjectPlaceholder: "Project, role, or just saying hi",
      messagePlaceholder: "Tell me a bit about what you have in mind",
      send: "Send message",
      sending: "Sending...",
    },
    copyEmail: "Copy email",
    copied: "Copied!",
    toastSuccess: "Message sent. I'll get back to you soon!",
    toastError: "Something went wrong, please try again.",
  },
  footer: {
    tagline: "Full-stack developer and co-founder of Iteron Software.",
    navHeading: "Navigate",
    socialHeading: "Elsewhere",
    localTime: "local time",
    builtWith: "Built with React, TypeScript & Framer Motion",
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
  notFound: {
    title: "Page not found",
    text: "The page you're looking for doesn't exist or was moved.",
    back: "Back to home",
  },
  goTop: "Back to top",
};
