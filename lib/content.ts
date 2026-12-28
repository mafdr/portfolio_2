/**
 * Manuel Reis Portfolio — Contenido
 * Toda la data del sitio en un solo lugar. Edita aquí y se actualiza
 * en todas las secciones.
 */

export type Project = {
  slug: string;
  title: string;
  client: string;
  type: string;
  year: string;
  description: string;
  cover?: string;       // ruta a /public/...
  coverAccent?: string; // color de fondo del placeholder (CSS var o hex)
};

export const projects: Project[] = [
  {
    slug: 'emerald-clinical',
    title: 'Emerald Clinical',
    client: 'Clinical practice',
    type: 'Branding · Identity',
    year: '2025',
    description:
      'Identity system for a clinical practice — visual language built around trust, precision and a calm green palette.',
    cover: '/projects/emerald.jpg',
  },
  {
    slug: 'beam',
    title: 'Beam',
    client: 'Beam Strategy Group',
    type: 'Branding · Identity',
    year: '2026',
    description:
      'Identity for a strategy group led by senior operators in communications, reputation, public affairs and business transformation.',
    cover: '/projects/beam.jpeg',
  },
  {
    slug: 'logofolio',
    title: 'Logofolio',
    client: 'Logofolio',
    type: 'Branding · Identity',
    year: '2026',
    description:
      'A curated collection of logo and identity work across industries.',
    cover: '/projects/logofolio.jpeg',
  },
  {
    slug: 'decks',
    title: 'Decks',
    client: 'Decks',
    type: 'Presentation Design',
    year: '2026',
    description:
      'Pitch, corporate and training presentations designed for companies.',
    cover: '/projects/decks.jpeg',
  },
  {
    slug: 'humanly',
    title: 'Humanly',
    client: 'Internal HR SaaS',
    type: 'UX · UI',
    year: '2025',
    description:
      'A web platform where HR teams and employees manage data, request vacations and review reports — designed to simplify what used to be friction.',
    cover: '/projects/humanly.jpg',
  },
  {
    slug: 'rotki',
    title: 'Rotki',
    client: 'Rotki',
    type: 'UX · UI',
    year: '2026',
    description:
      'Online open-source portfolio for crypto — designing clarity into a notoriously noisy data domain.',
    cover: '/projects/rotki.jpg',
  },
];

export const heroRotatingWords = [
  'designer.',
  'product thinker.',
  'lisbon-based.',
  'available.',
];

export const about = {
  paragraphs: [
    "Hi, I'm a UX/UI Designer, and I solve problems for a living — the kind where complexity turns into intuitive experiences, messy flows become clear, and \"this feels confusing\" becomes \"this just makes sense.\"",
    "For the past 9 years, I've been designing digital products end-to-end — from understanding problems and mapping flows to crafting interfaces and prototyping ideas. I care about building experiences that feel simple, thoughtful, and genuinely useful.",
    "Outside of design, I spend my time reading, cycling around Lisbon, experimenting with clay, or playing video games. I grew up with The Legend of Zelda, which probably explains my love for well-crafted worlds, smart systems, and thoughtful interaction design.",
  ],
  tools: ['Figma', 'Webflow', 'Adobe', 'Maze', 'Miro', 'Framer', 'Antigravity'],
};

export const hobbies = [
  { label: 'Cycling',     variant: 'cycling' as const },
  { label: 'Reading',     variant: 'reading' as const },
  { label: 'Video games', variant: 'gaming'  as const },
  { label: 'Clay',        variant: 'clay'    as const },
];

export const contact = {
  email: 'mafdr101@gmail.com',
  location: 'Lisbon, Portugal',
  available: true,
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/' },
    // añade más cuando los tengas
  ],
};

export const profile = {
  name: 'Manuel Reis',
  role: 'Senior UX/UI Designer',
  shortBio: '9 years building digital products end-to-end.',
};

// Logos de clientes para el marquee (PNG procesados en /public/logos)
export const clientLogos = [
  { src: '/logos/logo_1.png', alt: 'Nespresso' },
  { src: '/logos/logo_2.png', alt: 'Nestlé' },
  { src: '/logos/logo_3.png', alt: 'Emerald Clinical Trials' },
  { src: '/logos/logo_4.png', alt: 'Client' },
  { src: '/logos/logo_5.png', alt: 'Bayer' },
  { src: '/logos/logo_6.png', alt: 'Client' },
  { src: '/logos/logo_7.png', alt: 'Siemens' },
  { src: '/logos/logo_8.png', alt: 'Delta4' },
];

// Skills para la segunda línea del marquee
export const skills = [
  'Branding',
  'UX/UI Design',
  'UX Research',
  'Design Systems',
  'Prototyping',
  'Wireframing',
  'User Testing',
  'Interaction Design',
  'Visual Identity',
];
