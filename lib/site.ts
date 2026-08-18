export const site = {
  name: "TalkWraps",
  url: "https://talkwraps.com",
  phone: "904-566-9773",
  phoneHref: "tel:+19045669773",
  email: "talkwraps904@gmail.com",
  instagram: "@talkwraps",
  instagramHref: "https://instagram.com/talkwraps",
  location: "Jacksonville, FL",
  description: "Commercial & Vehicle Wraps",
  tagline: "Professional wraps. Powerful impact.",
  blurb:
    "Commercial wraps, fleet graphics, decals and custom design — printed and installed in Jacksonville, FL.",
  owner: {
    name: "João Paulo",
    role: "Owner / Wrap Specialist",
    initials: "JP",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    slug: "full-wraps",
    title: "Full Vehicle Wraps",
    summary: "Complete coverage that turns a stock vehicle into a moving brand.",
    detail:
      "Printed or color-change film, edge-wrapped and post-heated so the finish stays tight through Florida heat, rain, and daily miles.",
  },
  {
    slug: "fleet-graphics",
    title: "Fleet Graphics",
    summary: "One design system across vans, trucks, and trailers.",
    detail:
      "Consistent layouts, readable type, and install scheduling that keeps your vehicles on the road — not sitting in a shop for weeks.",
  },
  {
    slug: "color-change",
    title: "Color Change",
    summary: "A new color without a new paint job.",
    detail:
      "Satin, gloss, matte, or color-shift films. Protects factory paint and can come off when you are ready for the next look.",
  },
  {
    slug: "commercial",
    title: "Storefronts & Facades",
    summary: "Window graphics, walls, and exterior branding.",
    detail:
      "The same print-and-install shop that wraps your trucks can brand the building they park in front of.",
  },
  {
    slug: "decals",
    title: "Decals & Lettering",
    summary: "Names, numbers, logos, and spot graphics.",
    detail:
      "When a full wrap is more than you need — clean cuts, aligned type, and vinyl that holds up to sun and wash cycles.",
  },
  {
    slug: "design",
    title: "Custom Design",
    summary: "Concept to install, in-house.",
    detail:
      "We design for 60 mph and for a handshake. Layouts that read from the next lane and still look sharp parked at the job site.",
  },
] as const;

export const galleryItems = [
  {
    id: "amelia-island",
    title: "Amelia Island Painting Corp",
    description:
      "Clean full-color commercial van wrap built for everyday brand visibility.",
    category: "Commercial Wraps",
    vehicle: "Cargo Van",
    src: "/assets/amelia-island-van.jpg",
    width: 1400,
    height: 1050,
  },
  {
    id: "sabores-do-sul",
    title: "Sabores do Sul BBQ",
    description:
      "Appetite-driving full wrap for a Brazilian barbecue food trailer.",
    category: "Commercial Wraps",
    vehicle: "Food Trailer",
    src: "/assets/sabores-do-sul-trailer.jpg",
    width: 1050,
    height: 1400,
  },
  {
    id: "gutter-pro",
    title: "Gutter Pro Florida",
    description:
      "Consistent fleet graphics that keep branding sharp on every job site.",
    category: "Commercial Wraps",
    vehicle: "Enclosed Trailer",
    src: "/assets/gutter-pro-trailer.jpg",
    width: 788,
    height: 1400,
  },
  {
    id: "juicy-grub",
    title: "Juicy Grub Food Trailer",
    description:
      "Vibrant full wrap that turns a food trailer into a rolling billboard.",
    category: "Commercial Wraps",
    vehicle: "Food Trailer",
    src: "/assets/juicy-grub-food-trailer.jpg",
    width: 788,
    height: 1400,
  },
  {
    id: "property-defenders",
    title: "The Property Defenders",
    description:
      "Dynamic enclosed trailer wrap built for restoration brand credibility.",
    category: "Commercial Wraps",
    vehicle: "Enclosed Trailer",
    src: "/assets/property-defenders-trailer.jpg",
    width: 1400,
    height: 1050,
  },
  {
    id: "prestige-painting",
    title: "Prestige Painting & Waterproofing",
    description:
      "Bold trailer wrap promoting commercial and residential services.",
    category: "Commercial Wraps",
    vehicle: "Enclosed Trailer",
    src: "/assets/prestige-painting-trailer.jpg",
    width: 1400,
    height: 1050,
  },
  {
    id: "granite-house",
    title: "Granite House",
    description:
      "High-impact box truck wrap promoting kitchen and bathroom services.",
    category: "Commercial Wraps",
    vehicle: "Box Truck",
    src: "/assets/granite-house-box-truck.jpg",
    width: 788,
    height: 1400,
  },
  {
    id: "artifex-united",
    title: "Artifex United Gutters",
    description:
      "Premium black and gold trailer wrap for a veteran-owned gutter company.",
    category: "Commercial Wraps",
    vehicle: "Enclosed Trailer",
    src: "/assets/artifex-united-trailer.jpg",
    width: 788,
    height: 1400,
  },
  {
    id: "ruben-villarreal",
    title: "Ruben Villarreal LLC",
    description:
      "Friendly, professional trailer graphics for a painting and repair crew.",
    category: "Commercial Wraps",
    vehicle: "Enclosed Trailer",
    src: "/assets/ruben-villarreal-trailer.jpg",
    width: 788,
    height: 1400,
  },
  {
    id: "all-in-meat",
    title: "All In Meat",
    description:
      "Matching fleet wrap that turns every vehicle into a rolling menu.",
    category: "Commercial Wraps",
    vehicle: "Cargo Van",
    src: "/assets/all-in-meat-car.jpeg",
    width: 1080,
    height: 1920,
  },
  {
    id: "gt-flooring",
    title: "G&T Flooring LLC",
    description:
      "Clean commercial van wrap that sells remodeling work at a glance.",
    category: "Commercial Wraps",
    vehicle: "Cargo Van",
    src: "/assets/gt-flooring-van.jpeg",
    width: 1152,
    height: 2048,
  },
  {
    id: "river-coating",
    title: "River Coating Concrete",
    description:
      "Full van wrap that shows the floor finish before the first handshake.",
    category: "Commercial Wraps",
    vehicle: "Cargo Van",
    src: "/assets/river-coating-van.jpeg",
    width: 1152,
    height: 2048,
  },
] as const;

export type GalleryItem = (typeof galleryItems)[number];

export const galleryFilters = [
  "All",
  ...new Set(galleryItems.map((item) => item.vehicle)),
] as const;

export type GalleryFilter = (typeof galleryFilters)[number];

export const aboutPhoto = galleryItems[0];

export const contacts = [
  { label: "Phone", value: site.phone, href: site.phoneHref },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Instagram", value: site.instagram, href: site.instagramHref },
  { label: "Location", value: site.location },
] as const;

export const home = {
  badge: "Jacksonville, FL · Premium vehicle wraps",
  headline: "Wraps That Make Your Brand",
  accentLines: ["Impossible", "to Ignore"],
  body: "Commercial wraps, fleet graphics, decals and custom design — printed and installed in Jacksonville, FL with a finish built to turn heads on the road.",
} as const;

export const studioTags = ["Full Wraps", "Fleet Graphics", "Color Change"] as const;

export const studioProcess = "Design / Print / Wrap / Install";

export const projectTypes = [
  "Full vehicle wrap",
  "Fleet graphics",
  "Color change",
  "Storefront / facade",
  "Decals & lettering",
  "Not sure yet",
] as const;

export const features = [
  {
    index: "01",
    title: "Wraps built to last",
    body: "Premium vinyl, clean edges, and installs that hold up to Florida sun and daily driving.",
  },
  {
    index: "02",
    title: "Design that sells",
    body: "Your vehicle becomes a billboard — readable at 60 mph, on brand up close.",
  },
  {
    index: "03",
    title: "One shop, start to finish",
    body: "Concept, print and install handled in-house — no middlemen, no surprises.",
  },
] as const;

export const highlights = [
  { title: "Full fleets", label: "Vans · Trucks · Trailers" },
  { title: "In-house design", label: "Concept to install" },
  { title: "EN · ES · PT", label: "We speak your language" },
] as const;
