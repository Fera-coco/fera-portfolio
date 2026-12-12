export type Track = "build" | "design";

export type Group = "client" | "own" | "ux";

export const groups: { id: Group; eyebrow: string; title: string; text: string }[] = [
  { id: "client", eyebrow: "Client work", title: "Websites for real businesses", text: "Sites for business owners in Nigeria, including the five chosen for my studio's 2026 Open Call." },
  { id: "own", eyebrow: "Concepts & my own products", title: "Things I built for myself", text: "Studio concepts, a community guide site, my thesis app, a brand site and my studio's own website." },
  { id: "ux", eyebrow: "UX/UI case studies", title: "Product design", text: "Research, user flows and interface design in Figma." },
];

export type Project = {
  group: Group;
  slug: string;
  title: string;
  year: string;
  tracks: Track[];
  kind: string;
  status: string;
  summary: string;
  did: string[];
  stack: string[];
  cover: string;
  tone: string; // tile colour
  links: { label: string; href: string }[];
  note?: string;
  shots?: { src: string; alt: string; phone?: boolean }[];
};

const STUDIO = "https://ferasstudio.vercel.app";
const BASE = import.meta.env.BASE_URL + "work/";

export const projects: Project[] = [
  {
    group: "client",
    slug: "superb-naturals",
    title: "Superb Naturals",
    year: "2026",
    tracks: ["build", "design"],
    kind: "E-commerce · Open Call 2026",
    status: "Live",
    summary:
      "An online store for a Nigerian natural hair care brand, with a cart, delivery by location and bank-transfer checkout that ends on the owner's WhatsApp.",
    did: ["Web design", "Front-end development", "Domain, SEO and Google Search setup"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Vercel"],
    cover: BASE + "oc-superb.webp",
    tone: "bg-mint",
    links: [
      { label: "Live site", href: "https://superbnaturals.com.ng" },
      { label: "Case study", href: `${STUDIO}/work/superb-naturals` },
    ],
  },
  {
    group: "client",
    slug: "wogvintage-hub",
    title: "WOGVINTAGE HUB",
    year: "2026",
    tracks: ["build", "design"],
    kind: "Fashion website · Open Call 2026",
    status: "Live",
    summary:
      "A website for a Nigerian vintage shirt seller where every piece is one of a kind, with a bag and checkout that sends the order to his WhatsApp.",
    did: ["Web design", "Front-end development", "Admin for the owner to add pieces"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Sanity", "Cloudflare Pages"],
    cover: BASE + "oc-wog.webp",
    tone: "bg-sky",
    links: [
      { label: "Live site", href: "https://wogvintage-hub.pages.dev/" },
      { label: "Case study", href: `${STUDIO}/work/wogvintage-hub` },
    ],
  },
  {
    group: "client",
    slug: "osy-fashion-home",
    title: "O.S.Y Fashion Home",
    year: "2026",
    tracks: ["build", "design"],
    kind: "Fashion website · Open Call 2026",
    status: "In progress",
    summary:
      "A website for a made-to-measure womenswear designer, built around custom orders: customers send the style they want and their measurements online.",
    did: ["Web design", "Front-end development", "Custom order and measurement flow"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    cover: BASE + "oc-osy.webp",
    tone: "bg-pink",
    links: [
      { label: "Preview", href: `${STUDIO}/demos/osy-fashion-home/` },
      { label: "Case study", href: `${STUDIO}/work/osy-fashion-home` },
    ],
  },
  {
    group: "client",
    slug: "bizqueen-cleaning",
    title: "BizQueen Cleaning Services",
    year: "2026",
    tracks: ["build", "design"],
    kind: "Service website · Open Call 2026",
    status: "In progress",
    summary:
      "A website for a deep and industrial cleaning company in Lagos, led by before-and-after photos of real jobs, with quotes on WhatsApp.",
    did: ["Web design", "Front-end development", "Quote form that sends to WhatsApp"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    cover: BASE + "oc-bizqueen.webp",
    tone: "bg-sun",
    links: [
      { label: "Preview", href: `${STUDIO}/demos/bizqueen-cleaning/` },
      { label: "Case study", href: `${STUDIO}/work/bizqueen-cleaning` },
    ],
  },
  {
    group: "client",
    slug: "alert-ng",
    title: "ALERT NG",
    year: "2026",
    tracks: ["build", "design"],
    kind: "Product waitlist website · Open Call 2026",
    status: "In progress",
    summary:
      "A waitlist website for ALERT NG, a security alert app in development by DAMS Technologies, explaining the app and collecting early sign-ups.",
    did: ["Two design directions, one chosen by the client", "Front-end development", "Waitlist sign-up flow"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    cover: BASE + "oc-alertng.webp",
    tone: "bg-tangerine",
    links: [
      { label: "Preview", href: `${STUDIO}/demos/alert-ng-concept/` },
      { label: "Case study", href: `${STUDIO}/work/alert-ng` },
    ],
  },
  {
    group: "own",
    slug: "404-found",
    title: "404 Found",
    year: "2026",
    tracks: ["build", "design"],
    kind: "Community guide site · My own product",
    status: "In progress",
    summary:
      "A site that turns \"404 not found\" into found: step-by-step checklists for Nigerian paperwork like NIN, BVN and passports, built from official sources, where people who just did it add what actually happened. Visitors can switch between four colour themes.",
    did: ["Product idea and UX design", "Illustrated, mobile-first interface with four colour themes", "Next.js build", "Supabase database for questions, answers and confirmations"],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Vercel"],
    cover: BASE + "404-cover.webp",
    tone: "bg-mint",
    links: [{ label: "Live site", href: "https://404-found-dusky.vercel.app" }],
    shots: [
      { src: BASE + "404/themes-desktop.webp", alt: "404 Found home in its four colour themes: green, blue, tangerine and magenta" },
      { src: BASE + "404/d-thread.webp", alt: "404 Found checklist for getting a NIN" },
      { src: BASE + "404/themes-phone.webp", alt: "404 Found on a phone in all four colour themes" },
      { src: BASE + "404/m-home.webp", alt: "404 Found home on a phone", phone: true },
      { src: BASE + "404/d-papers.webp", alt: "404 Found Papers section" },
      { src: BASE + "404/m-thread.webp", alt: "404 Found checklist on a phone", phone: true },
      { src: BASE + "404/d-thread-blue.webp", alt: "404 Found checklist in the blue theme" },
      { src: BASE + "404/m-thread-magenta.webp", alt: "404 Found checklist on a phone in the magenta theme", phone: true },
      { src: BASE + "404/d-search.webp", alt: "404 Found search results for passport" },
      { src: BASE + "404/m-ask.webp", alt: "404 Found ask form on a phone", phone: true },
      { src: BASE + "404/d-ask.webp", alt: "404 Found form to ask a new question" },
    ],
  },
  {
    group: "own",
    slug: "brightdoor",
    title: "Brightdoor Homes",
    year: "2026",
    tracks: ["build", "design"],
    kind: "Real estate website · Concept",
    status: "Concept",
    summary:
      "A Lagos estate agency site built around what renters and buyers actually struggle with: the full move-in cost on every listing, a title-document check on every sale, a price map and free inspection booking.",
    did: ["Research into Lagos rent fees and title documents", "UX and visual design", "React build with an owner dashboard"],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    cover: import.meta.env.BASE_URL + "work/brightdoor-cover.webp",
    tone: "bg-mint",
    links: [
      { label: "Open the site", href: `${STUDIO}/concepts/brightdoor/` },
      { label: "Case study", href: `${STUDIO}/work/brightdoor` },
    ],
  },
  {
    group: "own",
    slug: "sweetsips",
    title: "SweetSips",
    year: "2025 · redesigned 2026",
    tracks: ["build"],
    kind: "Brand website & ordering",
    status: "Live",
    summary:
      "A bright, animated website for a student-run parfait and smoothie brand in Cotonou: smoothies that change on their own, a parfait that builds as you scroll, topping customisation and a delivery checkout.",
    did: ["Sole designer and developer", "Scroll-driven animation", "Redesign from a school project"],
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    cover: import.meta.env.BASE_URL + "work/sweetsips-hero.webp",
    tone: "bg-pink",
    links: [
      { label: "Live site", href: "https://sweetsips-landing-page-project.vercel.app/" },
      { label: "Case study", href: `${STUDIO}/work/sweetsips` },
    ],
  },
  {
    group: "client",
    slug: "gracelink",
    title: "Gracelink Empire",
    year: "2026",
    tracks: ["build"],
    kind: "E-commerce · Client project",
    status: "In progress",
    summary:
      "An online store for a Nigerian hair business selling human hair, extensions and ponytails, with guest checkout, order tracking, bank-transfer payments and an owner dashboard.",
    did: ["Web design", "Front-end and back-end development", "Admin tools for the owner"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    cover: import.meta.env.BASE_URL + "work/gracelink-hero.webp",
    tone: "bg-sun",
    links: [{ label: "Case study", href: `${STUDIO}/work/gracelink-empire` }],
    note: "Launching soon",
  },
  {
    group: "own",
    slug: "readsmartly",
    title: "ReadSmartly",
    year: "2026",
    tracks: ["build", "design"],
    kind: "Progressive web app · Thesis",
    status: "Live",
    summary:
      "My final-year Computer Science thesis: an AI-assisted study companion that tracks reading, plans the semester around exam dates and quizzes students on their own notes.",
    did: ["Product and UX/UI design", "Front-end development", "Firebase integration", "Thesis research"],
    stack: ["JavaScript", "Bootstrap 5", "Firebase", "Chart.js", "PWA"],
    cover: import.meta.env.BASE_URL + "work/readsmartly-landing.webp",
    tone: "bg-sky",
    links: [
      { label: "Live app", href: "https://readsmartly.vercel.app/" },
      { label: "Case study", href: `${STUDIO}/work/readsmartly` },
    ],
  },
  {
    group: "ux",
    slug: "we-go",
    title: "WE-GO",
    year: "2026",
    tracks: ["design"],
    kind: "Mobile app · UX/UI",
    status: "In progress",
    summary:
      "A mobile app for finding company when your usual people can't make it. Pick a plan, see who else is going and ask someone to go with you.",
    did: ["UX research and user flows", "UI design", "Prototyping in Figma"],
    stack: ["Figma"],
    cover: import.meta.env.BASE_URL + "work/wego-cover.webp",
    tone: "bg-lilac",
    links: [{ label: "Case study", href: `${STUDIO}/work/we-go` }],
  },
  {
    group: "ux",
    slug: "temu",
    title: "Compare Before Buying",
    year: "2026",
    tracks: ["design"],
    kind: "Feature design · UX/UI",
    status: "Concept",
    summary:
      "A proposed comparison feature for Temu that lets shoppers put similar products side by side instead of jumping between listings, explored through Samsung Galaxy Buds.",
    did: ["Survey and research", "User flow", "UI design"],
    stack: ["Figma", "Tally"],
    cover: import.meta.env.BASE_URL + "work/temu-cover.webp",
    tone: "bg-tangerine",
    links: [{ label: "Case study", href: `${STUDIO}/work/temu-product-comparison` }],
  },
  {
    group: "own",
    slug: "studio",
    title: "Fera's Studio",
    year: "2026",
    tracks: ["build"],
    kind: "My studio's website",
    status: "Live",
    summary:
      "The website for my web studio, designed as a walk-through exhibition in English and French, with a 3D gallery, an application form and a private back office for applications and site visits.",
    did: ["Brand and UX design", "React build in EN and FR", "Supabase back office with row-level security", "SEO and analytics"],
    stack: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    cover: import.meta.env.BASE_URL + "work/studio-cover.webp",
    tone: "bg-sun",
    links: [{ label: "Visit", href: STUDIO }],
  },
];

export const experience = [
  { role: "Founder, web designer and developer", org: "Fera's Studio", place: "Cotonou", when: "2026 – now", text: "Designing and building websites for small businesses in Nigeria and Benin." },
  { role: "IT Intern, front-end and full stack", org: "Techverse Global", place: "Cotonou", when: "Jun – Sep 2025" },
  { role: "Student Information Officer", org: "St. Louis Africa University", place: "", when: "Jun – Aug 2024", text: "Handled student enquiries." },
  { role: "IT Support and Studio Assistant", org: "Fresh FM", place: "Ado-Ekiti", when: "Jan – Jun 2023" },
  { role: "SIWES Intern, Broadcast Engineering", org: "Splash FM", place: "Ibadan", when: "Apr – Jun 2021" },
];

export const education = [
  { what: "Product Design", where: "TS Academy", when: "2026" },
  { what: "B.Sc. Computer Science", where: "ESTAM University", when: "2023 – 2026" },
  { what: "Diploma, Electrical Engineering", where: "Federal Polytechnic Ado-Ekiti", when: "2019 – 2022" },
];

export const skills = {
  build: ["React", "TypeScript", "Next.js", "Vite", "Tailwind CSS", "Framer Motion", "Supabase", "Firebase", "HTML, CSS, JavaScript", "PWAs", "Vercel", "SEO"],
  design: ["Figma", "UX research", "User flows", "Wireframes", "Prototyping", "UI design", "Design systems", "Canva"],
};

export const contact = {
  email: "ferrababs@gmail.com",
  studio: STUDIO,
};
