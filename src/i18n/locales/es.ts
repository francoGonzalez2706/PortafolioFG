import type { Dictionary } from "../types";

export const es: Dictionary = {
  meta: { htmlLang: "es", switchLabel: "Cambiar idioma" },
  nav: {
    about: "Sobre mí",
    skillData: "Habilidades",
    experience: "Experiencia",
    contact: "Contacto",
    resume: "CV",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    toDark: "Cambiar a tema oscuro",
    toLight: "Cambiar a tema claro",
    language: "Idioma",
    primary: "Principal",
  },
  hero: {
    role: "Desarrollador Full-Stack",
    titleWords: ["Hola,", "soy", "Franco", "Gonzalez"],
    highlightWord: "Franco",
    description:
      "Desarrollador full-stack y cofundador de Iteron. Construyo productos web dinámicos e interactivos con React, TypeScript y tecnologías 3D, desde el primer boceto hasta producción.",
    ctaContact: "Contactame",
    ctaWork: "Ver mi trabajo",
    openToWork: "Disponible",
    scrollDown: "Ir a la sección Sobre mí",
    photoAlt: "Franco Gonzalez, desarrollador full-stack",
    socialLabel: "Redes sociales",
  },
  about: {
    eyebrow: "01 · Sobre mí",
    title: "Ingeniería con mirada de diseño, de punta a punta",
    subtitle:
      "Conocé un poco más de mi recorrido, mi experiencia y lo que me motiva como desarrollador.",
    imageAlt: "Espacio de trabajo moderno con código en pantalla",
    yearsLine1: "Años de",
    yearsLine2: "experiencia",
    lead: "Construyo productos donde se encuentran el diseño y la ingeniería: interfaces rápidas y accesibles, respaldadas por sistemas sólidos y mantenibles.",
    paragraphs: [
      "Tengo un título en Desarrollo de Software y trabajo en todo el stack con React, TypeScript, Python y Node.js, incluyendo interfaces 3D interactivas con Three.js.",
      "Me importan la calidad del código, el rendimiento y la accesibilidad, y disfruto convertir problemas complejos en experiencias simples, ya sea en un equipo de producto, en el aula o en Iteron, el estudio que cofundé.",
    ],
    facts: {
      name: "Nombre",
      location: "Ubicación",
      email: "Email",
      availability: "Disponibilidad",
    },
    availabilityValue: "Abierto a propuestas",
    downloadCv: "Descargar CV",
  },
  skills: {
    eyebrow: "02 · Habilidades",
    title: "Las herramientas con las que construyo",
    subtitle:
      "El stack que uso todos los días, desde la interfaz al detalle hasta los servicios y datos que hay detrás.",
    groups: {
      frontend: {
        title: "Frontend",
        blurb: "Interfaces rápidas y accesibles que escalan entre equipos.",
      },
      motion: {
        title: "3D y animación",
        blurb: "Escenas interactivas y animaciones con sentido.",
      },
      mobile: {
        title: "Mobile",
        blurb: "Apps multiplataforma para iOS y Android.",
      },
      backend: {
        title: "Backend",
        blurb:
          "APIs, funcionalidades en tiempo real y tareas en segundo plano.",
      },
      data: {
        title: "Datos",
        blurb: "Bases relacionales y documentales, más caché.",
      },
      tooling: {
        title: "Herramientas y calidad",
        blurb: "Tests y flujos de trabajo para entregar con seguridad.",
      },
      design: {
        title: "Diseño",
        blurb: "De Figma a una interfaz precisa e inclusiva.",
        skills: ["Figma", "UI/UX", "Diseño responsive", "Accesibilidad"],
      },
    },
  },
  experience: {
    eyebrow: "03 · Experiencia",
    title: "Dónde estuve construyendo",
    subtitle:
      "De plataformas para el sector público a simulaciones 3D, la docencia y la cofundación de mi propio estudio.",
    current: "Actual",
    present: "Actualidad",
    showMore: (count) => `Ver ${count} más`,
    showLess: "Ver menos",
    opensInNewTab: "se abre en una pestaña nueva",
    technologies: "Tecnologías",
    items: {
      iteron: {
        position: "Cofundador y Desarrollador Full-Stack",
        description:
          "Estudio de software a medida con base en Mendoza. Llevamos productos desde el descubrimiento hasta producción, con una demo funcionando cada dos semanas.",
        highlights: [
          {
            name: "Turnia",
            summary:
              "Gestión de turnos y notas clínicas para una psicóloga independiente (React 19, Django, PostgreSQL, Celery/Redis).",
          },
          {
            name: "Fay's Panificados",
            summary:
              "Plataforma de pedidos, preparación y reparto con notificaciones por WhatsApp para una panadería.",
          },
          {
            name: "Alquitales",
            summary:
              "Reemplazo de una operación basada en planillas por un sistema que calcula y reporta solo.",
          },
          {
            name: "Landing de Iteron",
            summary:
              "Sitio del estudio con animaciones guiadas por el scroll, construido con GSAP y Lenis.",
          },
        ],
        responsibilities: [
          "Cofundé el estudio y lidero el descubrimiento de producto con clientes, definiendo qué vale la pena construir primero.",
          "Diseño y desarrollo productos full-stack de punta a punta, desde el modelo de datos hasta el despliegue y el monitoreo.",
          "Organizo iteraciones de dos semanas que terminan en una demo funcionando que el cliente puede probar.",
          "Estimo y planifico el trabajo en etapas cerradas, explicando las decisiones técnicas en términos de negocio.",
        ],
      },
      amelia: {
        position: "Desarrollador Full-Stack Semi Senior",
        description:
          "Desarrollo de aplicaciones web y mobile escalables, integrando frontend, backend y soluciones en tiempo real, con foco en el rendimiento y la mantenibilidad.",
        responsibilities: [
          "Desarrollé y mantuve SPAs con React y TypeScript, logrando interfaces dinámicas y de alto rendimiento.",
          "Diseñé, implementé y optimicé librerías de componentes UI reutilizables publicadas en npm, asegurando escalabilidad y consistencia entre proyectos.",
          "Construí APIs REST con Flask y Python, a cargo de la autenticación, el procesamiento de datos y la integración con las apps web y mobile.",
          "Desarrollé y mantuve aplicaciones mobile multiplataforma con React Native y Expo para iOS y Android.",
          "Implementé funcionalidades en tiempo real con WebSockets, sincronizando datos en vivo entre los servicios y los clientes web y mobile.",
          "Implementé interfaces 3D interactivas con Three.js y React Three Fiber (R3F), mejorando la visualización de datos y la interacción.",
          "Integré mapas interactivos con Mapbox para casos avanzados de visualización geoespacial.",
          "Desarrollé sistemas modulares y escalables basados en arquitectura limpia y patrones de diseño, pensando en la mantenibilidad a largo plazo.",
          "Integré soluciones de manejo de estado como Zustand para mejorar la previsibilidad y el rendimiento.",
          "Escribí tests unitarios y de integración con Jest y React Testing Library para asegurar la confiabilidad y estabilidad.",
          "Apliqué buenas prácticas de accesibilidad y optimización de rendimiento para lograr experiencias inclusivas y eficientes.",
        ],
      },
      smartraining: {
        position: "Desarrollador Frontend",
        description:
          "Desarrollé una plataforma interactiva de simulaciones web, combinando React, TypeScript y React Three Fiber para renderizar entornos 3D dinámicos.",
        responsibilities: [
          "Creé juegos y experiencias interactivas en tiempo real, optimizando los tiempos de carga y el rendimiento con técnicas de WebGL y Three.js.",
          "Implementé una arquitectura modular para sumar nuevas simulaciones sin afectar el núcleo del código.",
          "Diseñé y desarrollé una plataforma low-code que permite crear y configurar simulaciones web sin saber programar.",
          "Implementé una interfaz drag-and-drop intuitiva para armar escenarios, lógica de simulación y personalizar elementos 3D.",
          "Manejé el estado global con Redux, sincronizando los cambios en tiempo real dentro del editor.",
          "Integré un sistema de exportación e importación de simulaciones para reutilizar y compartir proyectos dentro de la plataforma.",
        ],
      },
      utn: {
        position: "Docente universitario",
        company: "Universidad Tecnológica Nacional (UTN) – Mendoza",
        description:
          "Dicté dos materias de grado enfocadas en prácticas de ingeniería de software y desarrollo web full-stack, guiando a estudiantes en proyectos prácticos con tecnologías y frameworks modernos.",
        responsibilities: [
          "Dicté Laboratorio de Desarrollo Backend, con foco en la construcción de APIs REST con Node.js, Express, MongoDB y PostgreSQL.",
          "Diseñé y evalué trabajos prácticos sobre autenticación de usuarios, diseño de bases de datos y arquitectura de middlewares.",
          "Dicté Metodología de Desarrollo de Software, acompañando el diseño de aplicaciones full-stack con React.js en el frontend y Java Spring Boot en el backend.",
          "Guié a los estudiantes en la construcción de un e-commerce desde cero: modelado de dominio, arquitectura de componentes, manejo de estado y despliegue.",
          "Introduje flujos de trabajo reales: control de versiones con Git, metodologías ágiles e integración de APIs.",
          "Supervisé proyectos finales promoviendo buenas prácticas de código limpio, modularización y diseño de sistemas escalables.",
          "Fomenté la resolución colaborativa de problemas y el trabajo en equipo a través del aprendizaje basado en proyectos.",
        ],
      },
      government: {
        position: "Desarrollador Frontend Junior",
        description:
          "Desarrollé una plataforma web para la gestión y el mantenimiento de obras públicas de Mendoza.",
        responsibilities: [
          "Implementé una interfaz intuitiva y accesible para visualizar y gestionar proyectos en tiempo real.",
          "Creé componentes reutilizables para asegurar la escalabilidad y mantenibilidad de la aplicación.",
          "Trabajé con Scrum, participando de planificaciones, dailies y retrospectivas.",
          "Gestioné versiones y colaboré con el equipo usando Git y GitHub, siguiendo flujos como Gitflow.",
        ],
      },
    },
  },
  contact: {
    eyebrow: "04 · Contacto",
    title: "Construyamos algo juntos",
    subtitle:
      "¿Te interesa que trabajemos juntos? Completá el formulario y te respondo lo antes posible.",
    infoHeading: "Información de contacto",
    labels: { location: "Ubicación", email: "Email", phone: "Teléfono" },
    availabilityHeading: "Disponibilidad",
    availableWord: "Disponible",
    availableRest: "para nuevas oportunidades.",
    availabilityText:
      "Busco posiciones remotas y proyectos interesantes donde pueda aportar mi experiencia full-stack.",
    form: {
      name: "Nombre",
      email: "Email",
      subject: "Asunto",
      message: "Mensaje",
      namePlaceholder: "Juana Pérez",
      emailPlaceholder: "juana@empresa.com",
      subjectPlaceholder: "Un proyecto, un puesto o simplemente un saludo",
      messagePlaceholder: "Contame un poco lo que tenés en mente",
      send: "Enviar mensaje",
      sending: "Enviando...",
    },
    copyEmail: "Copiar email",
    copied: "¡Copiado!",
    toastSuccess: "¡Mensaje enviado! Te respondo pronto.",
    toastError: "Algo salió mal, probá de nuevo.",
  },
  footer: {
    tagline: "Desarrollador full-stack y cofundador de Iteron Software.",
    navHeading: "Navegación",
    socialHeading: "En la web",
    localTime: "hora local",
    builtWith: "Hecho con React, TypeScript y Framer Motion",
    rights: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
  },
  notFound: {
    title: "Página no encontrada",
    text: "La página que buscás no existe o fue movida.",
    back: "Volver al inicio",
  },
  goTop: "Volver arriba",
};
