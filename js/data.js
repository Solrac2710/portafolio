/**
 * Configuración central del portafolio y CV.
 * Solo pega tus URLs exactas en `social` y los botones se mostrarán automáticamente.
 */
const SITE_CONFIG = {
  fullName: "Carlos Gabriel Delgadillo Núñez",
  shortName: "Carlos Delgadillo",
  email: "cargabriel270302@gmail.com",
  location: {
    es: "Guadalupe, Zacatecas, México",
    en: "Guadalupe, Zacatecas, Mexico",
  },
  social: {
    linkedin: "", // Ej: "https://www.linkedin.com/in/tu-usuario"
    behance: "",  // Ej: "https://www.behance.net/tu-usuario"
    github: "",   // Ej: "https://github.com/tu-usuario"
  },
  docs: {
    cvEs: "assets/docs/Carlos-Delgadillo-CV-ES.pdf",
    cvEn: "assets/docs/Carlos-Delgadillo-CV-EN.pdf",
    portfolioPdf: "assets/docs/Portafolio-16x9.pdf", // Cambia showPortfolioPdf a true cuando subas el archivo
  },
  showPortfolioPdf: false,
};

const TRANSLATIONS = {
  es: {
    meta: {
      title: "Carlos Delgadillo — Diseñador Digital · Portafolio y CV",
      description:
        "Portafolio y currículum de Carlos Gabriel Delgadillo Núñez. Diseño digital, contenido para redes, motion graphics, edición de video y desarrollo front-end.",
    },
    nav: {
      projects: "Proyectos",
      experience: "Experiencia",
      skills: "Stack",
      education: "Formación",
      contact: "Contacto",
    },
    hero: {
      availability:
        "Disponible para proyectos y vacantes digitales (remoto o presencial)",
      role: "Diseñador Digital · Contenido, Motion & Web",
      summary:
        "Combino diseño gráfico, edición de video y motion graphics en Adobe Creative Suite con desarrollo web ligero en HTML, CSS y Google Apps Script para crear piezas visuales consistentes y soluciones funcionales.",
      ctaProjects: "Ver proyectos",
      ctaCv: "Descargar CV (PDF)",
      ctaPrint: "Imprimir CV",
    },
    sections: {
      projectsKicker: "Portafolio",
      projectsTitle: "Proyectos destacados",
      projectsSubtitle:
        "Selección de casos de estudio que abarcan identidad visual, contenido para redes, edición de video, motion graphics y desarrollo front-end.",
      experienceKicker: "Trayectoria",
      experienceTitle: "Experiencia",
      skillsKicker: "Herramientas",
      skillsTitle: "Stack por entregable",
      educationKicker: "Estudios",
      educationTitle: "Formación académica",
      contactKicker: "Contacto",
      contactTitle: "Hablemos de tu proyecto o vacante",
      contactSubtitle:
        "Disponible para colaborar en diseño digital, contenido audiovisual, motion graphics y desarrollo front-end.",
    },
    filters: {
      all: "Todos",
      branding: "Branding & Social",
      motion: "Motion / Video",
      web: "Web",
    },
    card: {
      viewCase: "Ver caso →",
    },
    contact: {
      sendEmail: "Enviar correo",
      copyEmail: "Copiar correo",
      emailCopied: "Correo copiado",
      portfolioPdf: "Portafolio PDF (16:9)",
    },
    modal: {
      close: "Cerrar detalle",
      roleLabel: "Rol",
      yearLabel: "Año",
      overviewLabel: "Contexto y enfoque",
      highlightsLabel: "Qué se realizó",
      toolsLabel: "Herramientas",
      viewExternal: "Ver proyecto completo",
    },
    footer: {
      note: "Portafolio Digital.",
    },
    aria: {
      toggleTheme: "Cambiar entre tema claro y oscuro",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
      mainNav: "Navegación principal",
      filters: "Filtrar proyectos por categoría",
    },
  },
  en: {
    meta: {
      title: "Carlos Delgadillo — Digital Designer · Portfolio & Resume",
      description:
        "Portfolio and resume of Carlos Gabriel Delgadillo Núñez. Digital design, social media content, motion graphics, video editing, and front-end web development.",
    },
    nav: {
      projects: "Projects",
      experience: "Experience",
      skills: "Stack",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      availability:
        "Open to digital roles and freelance projects (remote or on-site)",
      role: "Digital Designer · Content, Motion & Web",
      summary:
        "I combine graphic design, video editing, and motion graphics in Adobe Creative Suite with lightweight front-end development in HTML, CSS, and Google Apps Script to build consistent visuals and practical web solutions.",
      ctaProjects: "View projects",
      ctaCv: "Download Resume (PDF)",
      ctaPrint: "Print Resume",
    },
    sections: {
      projectsKicker: "Portfolio",
      projectsTitle: "Featured projects",
      projectsSubtitle:
        "Selected case studies spanning visual identity, social content, video editing, motion graphics, and front-end web development.",
      experienceKicker: "Background",
      experienceTitle: "Experience",
      skillsKicker: "Toolset",
      skillsTitle: "Stack by deliverable",
      educationKicker: "Academics",
      educationTitle: "Education",
      contactKicker: "Contact",
      contactTitle: "Let’s talk about your role or project",
      contactSubtitle:
        "Available for digital design, audiovisual content, motion graphics, and front-end collaboration.",
    },
    filters: {
      all: "All",
      branding: "Branding & Social",
      motion: "Motion / Video",
      web: "Web",
    },
    card: {
      viewCase: "View case study →",
    },
    contact: {
      sendEmail: "Send email",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      portfolioPdf: "Portfolio PDF (16:9)",
    },
    modal: {
      close: "Close details",
      roleLabel: "Role",
      yearLabel: "Year",
      overviewLabel: "Context & approach",
      highlightsLabel: "Deliverables & highlights",
      toolsLabel: "Tools",
      viewExternal: "View full project",
    },
    footer: {
      note: "Digital Portfolio.",
    },
    aria: {
      toggleTheme: "Toggle light and dark theme",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      mainNav: "Primary navigation",
      filters: "Filter projects by category",
    },
  },
};

/* =========================================================
   EXPERIENCIA (solo texto para el CV, aquí NO van imágenes)
   ========================================================= */
const EXPERIENCE = [
  {
    id: "alekp",
    period: { es: "2026 – Actualidad", en: "2026 – Present" },
    location: { es: "Zacatecas, Zac.", en: "Zacatecas, Mexico" },
    es: {
      role: "Diseño Gráfico, Contenido Digital y Redes Sociales",
      organization: "AlekP Energías Renovables",
      bullets: [
        "Creación de posts, carruseles, stories y material impreso de gran formato (banner vertical 56.7 × 263 cm) en Illustrator y Photoshop sobre energía solar y movilidad eléctrica.",
        "Edición de reels y trailers promocionales verticales a 60 fps en Premiere Pro con subtítulos, transiciones, ajuste de color, desvanecidos de audio y cierres de marca.",
        "Aplicación consistente de paleta corporativa (#1D3B71 y #97B328), integración de códigos QR, exportación PDF para imprenta y programación en Meta Business Suite.",
      ],
    },
    en: {
      role: "Graphic Design, Digital Content & Social Media",
      organization: "AlekP Energías Renovables",
      bullets: [
        "Produced social posts, carousels, stories, and large-format print assets (56.7 × 263 cm vertical banner) in Illustrator and Photoshop covering solar energy and electric mobility.",
        "Edited vertical reels and promotional trailers at 60 fps in Premiere Pro including captions, transitions, color adjustments, audio fades, and branded outros.",
        "Maintained brand consistency (#1D3B71 and #97B328), integrated QR codes, prepared print-ready PDFs, and scheduled content via Meta Business Suite.",
      ],
    },
  },
  {
    id: "freelance",
    period: { es: "2025 – Actualidad", en: "2025 – Present" },
    location: { es: "Remoto / Zacatecas", en: "Remote / Zacatecas" },
    es: {
      role: "Diseñador Digital, Motion Graphics y Front-End Freelance",
      organization: "Proyectos independientes",
      bullets: [
        "Desarrollo de manuales de identidad visual y piezas originales de dirección visual.",
        "Producción de invitaciones digitales animadas en After Effects e invitaciones web interactivas acompañadas de pases listos para impresión en opalina.",
        "Implementación de formularios y sitios web ligeros con HTML, CSS y Google Apps Script adaptados a necesidades operativas de clientes.",
      ],
    },
    en: {
      role: "Freelance Digital Designer, Motion Graphics & Front-End",
      organization: "Independent projects",
      bullets: [
        "Delivered brand identity manuals and original visual direction pieces.",
        "Produced animated digital invitations in After Effects and interactive web invitations paired with print-ready opaline passes.",
        "Built lightweight web forms and sites using HTML, CSS, and Google Apps Script tailored to real client workflows.",
      ],
    },
  },
  {
    id: "dulceria-arcoiris",
    period: { es: "2026 – Actualidad", en: "2026 – Present" },
    location: { es: "Guadalupe, Zac.", en: "Guadalupe, Mexico" },
    es: {
      role: "Automatización de Facturación CFDI y Desarrollo Web",
      organization: "Dulcería Arcoiris",
      bullets: [
        "Diseño y despliegue de un portal web propio (HTML, CSS, Google Apps Script y Google Sheets) para recibir solicitudes de facturación CFDI mediante código QR en ticket POS.",
        "Automatización de notificaciones por correo y control semanal/individual de facturas para agilizar la atención al cliente.",
      ],
    },
    en: {
      role: "CFDI Invoicing Automation & Web Development",
      organization: "Dulcería Arcoiris",
      bullets: [
        "Designed and deployed a custom web portal (HTML, CSS, Google Apps Script, and Google Sheets) for customer CFDI invoice requests triggered via POS receipt QR codes.",
        "Automated email notifications and streamlined weekly and individual invoice tracking.",
      ],
    },
  },
  {
    id: "aguilas-zacatecas",
    period: { es: "2024-2025", en: "2024-2025" },
    location: { es: "Zacatecas, Zac.", en: "Zacatecas, Mexico" },
    es: {
      role: "Diseño Gráfico y Contenido para Redes Sociales",
      organization: "Águilas de Zacatecas",
      bullets: [
        "Creación de contenido visual y piezas gráficas para redes sociales (feed e historias): anuncios, jornadas y resultados.",
        "Edición fotográfica, recortes e integración de tipografía de impacto en Photoshop e Illustrator respetando colores y escudo del equipo.",
        "Adaptación de formatos y consistencia visual para publicación en dispositivos móviles.",
      ],
    },
    en: {
      role: "Graphic Design & Social Media Content",
      organization: "Águilas de Zacatecas",
      bullets: [
        "Created visual content and social media graphics (feed and stories) covering matchdays, announcements, and results.",
        "Handled photo editing, cutouts, and bold typography in Photoshop and Illustrator while keeping team colors and crest consistent.",
        "Adapted layouts for mobile readability and cohesive brand presentation across posts.",
      ],
    },
  },
  {
    id: "cefodeh",
    period: { es: "Marzo 2026", en: "March 2026" },
    location: { es: "Guadalupe, Zac.", en: "Guadalupe, Mexico" },
    es: {
      role: "Diseño Educativo y Motion (Servicio Social — Guadalupe Consciente)",
      organization: "CEFODEH",
      bullets: [
        "Diseño de una serie de 10 infografías educativas para campaña de concientización comunitaria.",
        "Integración de testimonios en audio y producción del video resumen animado en After Effects.",
      ],
    },
    en: {
      role: "Educational Design & Motion (Social Service — Guadalupe Consciente)",
      organization: "CEFODEH",
      bullets: [
        "Designed a series of 10 educational infographics for a local community awareness campaign.",
        "Integrated community audio testimonials and produced the animated summary video in After Effects.",
      ],
    },
  },
];

const SKILL_GROUPS = [
  {
    id: "design",
    es: { title: "Diseño y contenido" },
    en: { title: "Design & content" },
    tools: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Figma",
      "Meta Business Suite",
    ],
  },
  {
    id: "motion",
    es: { title: "Video y motion" },
    en: { title: "Video & motion" },
    tools: [
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "Adobe Audition",
      "Audacity",
    ],
  },
  {
    id: "threeD",
    es: { title: "3D" },
    en: { title: "3D" },
    tools: ["Blender"],
  },
  {
    id: "web",
    es: { title: "Web y automatización" },
    en: { title: "Web & automation" },
    tools: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Google Apps Script",
      "Google Sheets",
      "GitHub Pages",
    ],
  },
];

const EDUCATION = [
  {
    id: "uvm",
    period: {
      es: "Egreso: mayo 2026 (en proceso de titulación)",
      en: "Completed: May 2026 (degree in progress)",
    },
    es: {
      degree: "Licenciatura en Diseño Digital",
      school: "Universidad del Valle de México (UVM)",
      details:
        "Plan cuatrimestral concluido al 100%. Promedio general: 8.99/10 · Último cuatrimestre: 9.98/10.",
    },
    en: {
      degree: "B.A. in Digital Design",
      school: "Universidad del Valle de México (UVM)",
      details:
        "All coursework completed (quadmester system). Overall GPA: 8.99/10 · Final term GPA: 9.98/10.",
    },
  },
];

/* =========================================================
   PROYECTOS (AQUÍ es donde agregas tus imágenes y videos)
   - `image`: portada que se ve en la tarjeta afuera.
   - `gallery`: quita los "//" de las líneas que necesites y pon
     el nombre exacto de tus archivos dentro de assets/img/ o assets/video/.
   ========================================================= */
const PROJECTS = [
  {
    id: "alekp",
    categories: ["branding", "motion"],
    year: "2026",
    image: "assets/img/alekp-cover.png",
    gallery: [
       { type: "image", src: "assets/img/alekp-cover-1.jpg", caption: { es: "Posts y carruseles para redes", en: "Social posts & carousels" } },
       { type: "image", src: "assets/img/alekp-cover-2.jpg", caption: { es: "Posts y carruseles para redes", en: "Social posts & carousels" } },
       { type: "image", src: "assets/img/alekp-cover-3.jpg", caption: { es: "Posts y carruseles para redes", en: "Social posts & carousels" } },
       { type: "image", src: "assets/img/alekp-cover-4.jpg", caption: { es: "Posts y carruseles para redes", en: "Social posts & carousels" } },
       { type: "image", src: "assets/img/alekp-cover-5.jpg", caption: { es: "Posts y carruseles para redes", en: "Social posts & carousels" } },
       { type: "image", src: "assets/img/alekp-banner-1.jpg", caption: { es: "Posts y carruseles para redes", en: "Social posts & carousels" } },
       { type: "video", src: "assets/video/alekp-reel-1.mp4", poster: "assets/img/alekp-reel-1.jpg", caption: { es: "Reel promocional vertical (60 fps)", en: "Promotional vertical reel (60 fps)" } },
       { type: "video", src: "assets/video/alekp-reel-2.mp4", poster: "assets/img/alekp-reel-2.jpg", caption: { es: "Reel promocional vertical (60 fps)", en: "Promotional vertical reel (60 fps)" } },
       { type: "video", src: "assets/video/alekp-reel-3.mp4", poster: "assets/img/alekp-reel-3.jpg", caption: { es: "Reel promocional vertical (60 fps)", en: "Promotional vertical reel (60 fps)" } },
    ],
    externalUrl: "", // Opcional: URL de caso en Behance
    tools: ["Illustrator", "Photoshop", "Premiere Pro", "Meta Business Suite"],
    es: {
      title: "AlekP Energías Renovables",
      role: "Diseño gráfico, contenido y video",
      summary:
        "Ecosistema visual para energía solar y movilidad eléctrica: carruseles, stories, banner de gran formato y reels a 60 fps.",
      overview:
        "Desarrollo continuo de comunicación visual para una empresa de energía solar y movilidad eléctrica en Zacatecas, asegurando coherencia de marca entre formatos digitales e impresos y claridad en temas técnicos para clientes residenciales, comerciales y rurales.",
      highlights: [
        "Carruseles, posts y stories educativos sobre ahorro solar, mitos vs. realidades, sistemas aislados, cargadores de vehículos eléctricos y campañas de temporada.",
        "Banner vertical de gran formato (56.7 × 263 cm) preparado para impresión con códigos QR integrados y paleta oficial (#1D3B71 y #97B328).",
        "Edición de reels y trailers promocionales verticales a 60 fps en Premiere Pro con subtítulos, transiciones, color, cierres de marca y programación en Meta Business Suite.",
      ],
    },
    en: {
      title: "AlekP Energías Renovables",
      role: "Graphic design, content & video",
      summary:
        "Visual ecosystem for solar energy and electric mobility: carousels, stories, large-format print banner, and 60 fps reels.",
      overview:
        "Ongoing visual communication for a solar energy and electric mobility company in Zacatecas, keeping strict brand consistency across digital and print formats while translating technical topics for residential, commercial, and rural audiences.",
      highlights: [
        "Educational carousels, posts, and stories on solar savings, myths vs. facts, off-grid systems, EV chargers, and seasonal campaigns.",
        "Large-format vertical banner (56.7 × 263 cm) prepared for print with QR codes and official brand palette (#1D3B71 and #97B328).",
        "Vertical reels and promotional trailers edited at 60 fps in Premiere Pro with captions, transitions, color grading, branded outros, and Meta Business Suite scheduling.",
      ],
    },
  },
  {
    id: "dulceria-cfdi",
    categories: ["web"],
    year: "2026",
    image: "assets/img/dulceria.jpg",
    gallery: [
       { type: "image", src: "assets/img/cfdi-portal.png", caption: { es: "Interfaz del portal de facturación en PC", en: "Invoicing portal interface on PC" } },
       { type: "image", src: "assets/img/cfdi-portal-2.jpeg", caption: { es: "Interfaz del portal de facturación en Móvil", en: "Invoicing portal interface on Mobile" } },      
    ],
    externalUrl: "",
    tools: ["HTML5", "CSS3", "Google Apps Script", "Google Sheets", "QR POS"],
    es: {
      title: "Portal de Facturación CFDI — Dulcería Arcoiris",
      role: "Diseño UI y desarrollo front-end",
      summary:
        "Web app propia que permite a clientes solicitar su factura desde un QR en el ticket de compra con alertas automáticas.",
      overview:
        "Para reducir fricción y errores al recopilar datos fiscales por mensaje, diseñé y puse en marcha un portal ligero accesible desde el código QR del ticket de venta.",
      highlights: [
        "Interfaz clara y responsiva construida con HTML y CSS para facilitar el llenado desde el teléfono.",
        "Conexión directa con Google Apps Script y Google Sheets para registrar cada solicitud de forma ordenada.",
        "Notificaciones automáticas por correo electrónico para dar seguimiento puntual a facturas semanales e individuales.",
      ],
    },
    en: {
      title: "CFDI Invoicing Portal — Dulcería Arcoiris",
      role: "UI design & front-end development",
      summary:
        "Custom web app enabling customers to request tax invoices via POS receipt QR codes with automated email alerts.",
      overview:
        "To eliminate friction and manual errors from collecting tax details over chat, I designed and deployed a lightweight portal accessible straight from receipt QR codes.",
      highlights: [
        "Clean, mobile-first interface built with HTML and CSS for quick submission on smartphones.",
        "Backend workflow powered by Google Apps Script and Google Sheets for structured request tracking.",
        "Automated email notifications streamlining weekly and individual invoice processing.",
      ],
    },
  },
  {
    id: "guadalupe-consciente",
    categories: ["branding", "motion"],
    year: "2026",
    image: "assets/img/guadalupe-consciente.jpg",
    gallery: [
       { type: "image", src: "assets/img/guadalupe-consciente-1.jpg", caption: { es: "Serie de infografías educativas", en: "Educational infographic series" } },
       { type: "image", src: "assets/img/guadalupe-consciente-2.jpg", caption: { es: "Serie de infografías educativas", en: "Educational infographic series" } },
       { type: "image", src: "assets/img/guadalupe-consciente-3.jpg", caption: { es: "Serie de infografías educativas", en: "Educational infographic series" } },
       { type: "image", src: "assets/img/guadalupe-consciente-4.jpg", caption: { es: "Serie de infografías educativas", en: "Educational infographic series" } },
       { type: "image", src: "assets/img/guadalupe-consciente-5.jpg", caption: { es: "Serie de infografías educativas", en: "Educational infographic series" } },
       { type: "image", src: "assets/img/guadalupe-consciente-6.jpg", caption: { es: "Serie de infografías educativas", en: "Educational infographic series" } },
       { type: "image", src: "assets/img/guadalupe-consciente-7.jpg", caption: { es: "Serie de infografías educativas", en: "Educational infographic series" } },
    ],
    externalUrl: "",
    tools: ["Illustrator", "Photoshop", "After Effects", "Audition"],
    es: {
      title: "Guadalupe Consciente — CEFODEH",
      role: "Diseño informativo y motion graphics",
      summary:
        "Campaña comunitaria compuesta por 10 infografías educativas, testimonios en audio y video resumen animado.",
      overview:
        "Proyecto de servicio social enfocado en comunicar hábitos responsables y reciclaje de forma cercana, legible y visualmente unificada para redes sociales.",
      highlights: [
        "Sistema gráfico modular aplicado a 10 infografías educativas con jerarquía clara de datos.",
        "Edición e integración de testimonios en audio grabados con participantes de la comunidad.",
        "Video resumen animado en After Effects sintetizando los mensajes clave de la campaña.",
      ],
    },
    en: {
      title: "Guadalupe Consciente — CEFODEH",
      role: "Information design & motion graphics",
      summary:
        "Community awareness campaign featuring 10 educational infographics, audio testimonials, and an animated recap video.",
      overview:
        "Social service campaign centered on presenting recycling and civic responsibility in an approachable, legible, and visually cohesive social media series.",
      highlights: [
        "Modular visual system applied across 10 educational infographics with clear data hierarchy.",
        "Edited and integrated audio testimonials recorded with local community participants.",
        "Animated recap video produced in After Effects summarizing the campaign’s core messages.",
      ],
    },
  },
  {
    id: "futbol-visual", // <-- AQUÍ va todo lo de Águilas de Zacatecas / AFAZ
    categories: ["branding"],
    year: "2026",
    image: "assets/img/futbol-deportivo.png",
    gallery: [
       { type: "image", src: "assets/img/aguilas-1.png", caption: { es: "Águilas de Zacatecas — Diseño de jornada", en: "Águilas de Zacatecas — Matchday graphic" } },
       { type: "image", src: "assets/img/afaz-1.png", caption: { es: "AFAZ — Pieza para redes", en: "AFAZ — Social media graphic" } },
       { type: "image", src: "assets/img/afaz-2.png", caption: { es: "AFAZ — Pieza para redes", en: "AFAZ — Social media graphic" } },
       { type: "image", src: "assets/img/alineacion.png", caption: { es: "AFAZ — Pieza para redes", en: "AFAZ — Social media graphic" } },
       { type: "image", src: "assets/img/final.png", caption: { es: "AFAZ — Pieza para redes", en: "AFAZ — Social media graphic" } },
    ],
    externalUrl: "",
    tools: ["Photoshop", "Illustrator"],
    es: {
      title: "Contenido Deportivo — Águilas de Zacatecas / AFAZ",
      role: "Diseño gráfico para redes sociales",
      summary:
        "Selección de piezas gráficas de jornada, anuncios y contenido visual para equipos y comunidades de fútbol.",
      overview:
        "Creación de gráficos con energía competitiva, tipografía de impacto y lectura rápida pensados para publicación en dispositivos móviles.",
      highlights: [
        "Composiciones dinámicas adaptadas a feed e historias con recortes e iluminación cuidada.",
        "Consistencia en colores del equipo, escudos y jerarquía de información para anuncios y resultados.",
      ],
    },
    en: {
      title: "Sports Graphics — Águilas de Zacatecas / AFAZ",
      role: "Social media graphic design",
      summary:
        "Curated set of matchday graphics, announcements, and visual content for local football teams.",
      overview:
        "High-energy sports compositions designed for instant mobile readability, bold typography, and consistent team branding.",
      highlights: [
        "Dynamic feed and story layouts featuring crisp photo cutouts and lighting adjustments.",
        "Consistent team colors, crests, and clear information hierarchy across announcements and results.",
      ],
    },
  },
  {
    id: "fuego-cruzado",
    categories: ["branding"],
    year: "2026",
    image: "assets/img/fuego-cruzado.jpg",
    gallery: [
       { type: "image", src: "assets/img/fuego-cruzado-1.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-2.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-3.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-4.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-5.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-6.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-7.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-8.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-9.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-10.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-11.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-12.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-13.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-14.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-15.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-16.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-17.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-18.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-19.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
       { type: "image", src: "assets/img/fuego-cruzado-20.jpg", caption: { es: "Dirección visual y pieza principal", en: "Visual direction & hero piece" } },
    ],
    externalUrl: "",
    tools: ["Illustrator", "Photoshop"],
    es: {
      title: "Fuego Cruzado",
      role: "Dirección visual y concepto original",
      summary:
        "Proyecto propio centrado en exploración de estilo, composición editorial y criterio visual sin restricciones de cliente.",
      overview:
        "Iniciativa personal creada para consolidar un lenguaje gráfico propio, experimentando con contraste, ritmo visual y construcción de identidad desde cero.",
      highlights: [
        "Definición de concepto, paleta cromática, sistema tipográfico y aplicaciones visuales.",
        "Pieza clave de portafolio para mostrar criterio creativo independiente y acabado de arte.",
      ],
    },
    en: {
      title: "Fuego Cruzado",
      role: "Visual direction & original concept",
      summary:
        "Original project exploring style, editorial composition, and independent creative direction with full freedom.",
      overview:
        "Self-initiated project focused on developing a distinct graphic language through contrast, visual rhythm, and identity built from scratch.",
      highlights: [
        "Concept development, color palette, typographic system, and core visual applications.",
        "Portfolio showcase highlighting independent art direction and visual craft.",
      ],
    },
  },
  {
    id: "invitaciones-motion",
    categories: ["motion", "web"],
    year: "2026",
    image: "assets/img/invitaciones-motion.jpg",
    gallery: [
         { type: "image", src: "assets/img/Invitación-Bodas-de-Oro.jpeg", caption: { es: "Invitación digital y pases impresos en opalina", en: "Digital invitation & opaline print passes" } },
         { type: "image", src: "assets/img/bodas-oro-pases.jpg", caption: { es: "Invitación digital y pases impresos en opalina", en: "Digital invitation & opaline print passes" } },
         { type: "image", src: "assets/img/bodas-oro-web-1.png", caption: { es: "Invitación digital y pases impresos en opalina", en: "Digital invitation & opaline print passes" } },
         { type: "image", src: "assets/img/bodas-oro-web-2.png", caption: { es: "Invitación digital y pases impresos en opalina", en: "Digital invitation & opaline print passes" } },
         { type: "video", src: "assets/video/xv-futbol.mp4", poster: "assets/img/xv-futbol.png", caption: { es: "Invitación animada de XV años", en: "Animated XV años invitation" } },
    ],
    externalUrl: "",
    tools: ["After Effects", "Illustrator", "HTML5", "CSS3"],
    es: {
      title: "Invitaciones Digitales, Motion & Impresos",
      role: "Diseño, animación y desarrollo",
      summary:
        "Invitación animada de XV años con temática de fútbol e invitación web interactiva de 50 aniversario con pases impresos.",
      overview:
        "Entregables pensados para eventos reales combinando narrativa visual, animación fluida lista para compartir por celular y extensión a piezas físicas.",
      highlights: [
        "Invitación animada de XV años temática de fútbol producida en Adobe After Effects.",
        "Invitación digital interactiva para bodas de oro (50 aniversario) acompañada de flyer promocional y pases listos para impresión en papel opalina.",
      ],
    },
    en: {
      title: "Digital Invitations, Motion & Print",
      role: "Design, animation & development",
      summary:
        "Soccer-themed animated XV años invitation and an interactive 50th anniversary web invitation with print passes.",
      overview:
        "Real-world event projects blending visual storytelling, mobile-ready motion graphics, and matching printed keepsakes.",
      highlights: [
        "Soccer-themed animated XV años video invitation produced in Adobe After Effects.",
        "Interactive digital wedding invitation for a 50th anniversary paired with a promotional flyer and print-ready opaline reception passes.",
      ],
    },
  },
];