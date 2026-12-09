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

export const heroImage = "/projects/ludic.jpg";

export const heroSlides = [
  {
    image: heroImage,
    eyebrow: "Architecture / 01",
    title: "Spaces with character.",
    location: "The Ludic / School design",
  },
  {
    image: "/projects/interlace.jpg",
    eyebrow: "Residential / 02",
    title: "Lives woven together.",
    location: "The Interlace / Residence",
  },
  {
    image: "/projects/solace-reception.jpg",
    eyebrow: "Interiors / 03",
    title: "Care, held in the calm.",
    location: "The Solace / Hospital interiors",
  },
];

export const aboutImages = {
  main: "/projects/solace-corridor.jpg",
  alt: "Calm, light-filled corridor from The Solace hospital interiors",
};

export const pillars = [
  {
    number: "01",
    title: "Mission",
    text: "We shape thoughtful spaces that make everyday life feel more considered, connected, and distinctly yours.",
  },
  {
    number: "02",
    title: "Goals",
    text: "To bring clarity to complex ideas and create architecture that is both enduring and deeply human.",
  },
  {
    number: "03",
    title: "What we do",
    text: "Architecture, urban design, interior environments, and landscape design, brought together as one point of view.",
    items: ["Architecture", "Urban design", "Interiors", "Landscape"],
  },
];

// Services section: hovering a service shows its example project on the drawing sheet.
// Summaries and captions are draft copy for the founders to confirm.
export const services = [
  {
    title: "Architecture",
    summary: "Homes and buildings, designed end to end",
    project: "The Interlace",
    caption: "A duplex home for a joint family",
    image: "/projects/interlace.jpg",
  },
  {
    title: "Interior design",
    summary: "Calm, considered interiors",
    project: "The Solace",
    caption: "Hospital interiors that support healing",
    image: "/projects/solace-reception.jpg",
  },
  {
    title: "Urban design",
    summary: "Places that bring people together",
    project: "The Ludic",
    caption: "A school campus designed for exploration",
    image: "/projects/ludic.jpg",
  },
  {
    title: "Landscape architecture",
    summary: "Bringing nature into every space",
    project: "The Interlude",
    caption: "A retreat where every room looks onto green",
    image: "/projects/interlude-plan.jpg",
    fit: "contain",
  },
  {
    title: "Heritage architecture",
    summary: "Traditional forms, carefully detailed",
    project: "The Anukriti",
    caption: "A Dravidian temple gopuram",
    image: "/projects/anukriti-gopuram.jpg",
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
