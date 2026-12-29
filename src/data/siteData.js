// Contact details. ContactForm falls back to these when .env.local is not set.
export const contact = {
  email: "splacesstudio@gmail.com",
  // First number is the primary: it's the one shown on the site and used by the contact form.
  whatsapp: ["+91 89252 84046", "+91 93612 46499"],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/splaces_architecture.studio/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/splaces-architecture-studio/" },
  ],
};

// Background behind the logo during the opening animation.
export const introImage = "/projects/home-hero.jpg";

// First photo inside the site.
export const heroImage = "/projects/melodius.jpg";

// location is optional: leave it out to show no caption.
export const heroSlides = [
  {
    image: heroImage,
    eyebrow: "Architecture / 01",
    title: "Spaces with character.",
  },
  {
    image: "/projects/ludic.jpg",
    eyebrow: "School design / 02",
    title: "The spirit of play and learn.",
    location: "The Ludic / School design",
  },
  {
    image: "/projects/interlace.jpg",
    eyebrow: "Residential / 03",
    title: "Lives woven together.",
    location: "The Interlace / Residence",
  },
  {
    image: "/projects/solace-reception.jpg",
    eyebrow: "Interiors / 04",
    title: "Care, held in the calm.",
    location: "The Solace / Hospital interiors",
  },
];

export const aboutImages = {
  main: "/studio/office.jpg",
  alt: "The SPLACES studio: a long meeting table in front of a black-framed glass partition, with shelving and a terracotta screen behind",
};

// Founders' wording (14 Dec 2026).
export const pillars = [
  {
    number: "01",
    title: "Mission",
    text: "To create meaningful spaces that blend with the client's routines and lifestyle. The spaces reflect a part of yourself and create a lasting impression.",
  },
  {
    number: "02",
    title: "Goals",
    text: "To make every space we design a joy to inhabit and every experience memorable.",
  },
  {
    number: "03",
    title: "What we do",
    text: "With international work experience and master's degree knowledge, our projects are thought through from the initial stages. We specialize in:",
    items: ["Interior design", "Architecture", "Urban design", "Landscape architecture"],
  },
];

// Services section: hovering a service shows its image on the drawing sheet.
// Images supplied by the founders (14 Dec 2026). Summaries are draft copy for them to confirm.
export const services = [
  {
    title: "Interior design",
    summary: "Calm, considered interiors",
    image: "/services/interior-design.jpg",
  },
  {
    title: "Architecture",
    summary: "Homes and buildings, designed end to end",
    image: "/services/architecture.jpg",
  },
  {
    title: "Urban design",
    summary: "Places that bring people together",
    image: "/services/urban-design.jpg",
    fit: "contain",
  },
  {
    title: "Landscape architecture",
    summary: "Bringing nature into every space",
    image: "/services/landscape-architecture.jpg",
    fit: "contain",
  },
  {
    title: "Architectural concept and visualization",
    summary: "Ideas developed into drawings and renders",
    image: "/services/concept-visualization.jpg",
    fit: "contain",
  },
];

export const founders = [
  {
    name: "Elton R.E Subin",
    credentials: "B.Arch, M.A Architecture and Urbanism",
    focus: ["Architecture", "Urban Design", "Interior Design", "Design Execution"],
    image: "/founders/elton.jpg",
  },
  {
    name: "Janani Sudhakar",
    credentials: "B.Arch, M.A Architecture and Urbanism",
    focus: ["Architecture", "Urban Design", "Landscape Architecture", "Project Management"],
    image: "/founders/janani.jpg",
  },
];

// fit: "contain" shows the whole image on a light card (drawings, plans) instead of cropping it.
export const recentWorks = [
  {
    title: "The Interlace",
    tagline: "Lives woven together",
    category: "Residential Architecture",
    description:
      "A duplex house for a joint family: the client couple, their children and their parents. Meticulously planned spaces provide privacy and promote gathering without intermingling the two, each personalised to its inhabitants: comfort and hobby areas for the parents, spaces for exploration and focus for the kids, private spaces for work and leisure for the couple.",
    image: "/projects/interlace.jpg",
  },
  {
    title: "The Anukriti",
    tagline: "Tradition, thoughtfully relived",
    category: "Heritage Architecture",
    description:
      "Detailing a Dravidian Hindu temple gopuram for an existing temple with a flat roof, through a thorough analysis of temple motifs, their significance and their intentional use in the design.",
    image: "/projects/anukriti-gopuram.jpg",
    fit: "contain",
  },
  {
    title: "The Ludic",
    tagline: "The spirit of play and learn",
    category: "School Design / Urban Design & Architecture",
    description:
      "A place to learn, grow and experiment. The client envisions a school that gives children the freedom to experiment and learn from it; the design uses spatial psychology to create spaces that encourage students to explore.",
    image: "/projects/ludic.jpg",
  },
  {
    title: "The Solace",
    tagline: "Care, held in the calm",
    category: "Healthcare / Architecture & Interior Design",
    description:
      "Interior design for a multi-storey hospital. A clean, neutral palette hosts patients free of stress, with a careful choice of materials, finishes and plants to promote healing.",
    image: "/projects/solace-reception.jpg",
  },
  {
    title: "The Interlude",
    tagline: "A pause within the rhythm of life",
    category: "Architecture",
    description:
      "A mansion that brings the calm of a retreat, drawing the pleasant South Indian climate and nature indoors while ensuring privacy and safety. Every space has a view of the greens.",
    image: "/projects/interlude-plan.jpg",
    fit: "contain",
  },
];
