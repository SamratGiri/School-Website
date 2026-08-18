import type { FacilityItem } from "@/types/facility";

// Placeholder content for Rapti Modern Academy. Replace with real copy,
// contact details, and photography before launch.

export const school = {
  name: "Rapti Modern Academy",
  shortName: "Rapti Modern",
  tagline: "Academic excellence with a global perspective.",
};

export const contact = {
  address: "123 Academy Road, Kathmandu, Nepal",
  email: "info@raptimodernacademy.edu.np",
  phone: "+977-1-000-0000",
  admissionsFormHref: "/admissions",
};

export const socialLinks = [
  { label: "Facebook", href: "#", icon: "facebook" as const },
  { label: "YouTube", href: "#", icon: "youtube" as const },
];

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const heroSlides = [
  {
    image: "https://picsum.photos/seed/rapti-hero-1/1920/1080",
    alt: "Placeholder photo of students celebrating together on campus",
  },
  {
    image: "https://picsum.photos/seed/rapti-hero-2/1920/1080",
    alt: "Placeholder photo of a school sports event",
  },
  {
    image: "https://picsum.photos/seed/rapti-hero-3/1920/1080",
    alt: "Placeholder photo of the school campus",
  },
];

export const missionQuote = {
  quote:
    "Our mission is to nurture confident, curious learners who lead with integrity, think with rigor, and engage thoughtfully with the wider world.",
  attribution: "School Leadership",
  attributionRole: "Principal's Office",
  videoImage: "https://picsum.photos/seed/rapti-leadership/900/1000",
  videoImageAlt: "Placeholder portrait of the school principal in an office",
  caption: "Principal",
  captionSubtitle: "School Leadership Team",
};

export const galleryImages = [
  {
    image: "https://picsum.photos/seed/rapti-gallery-1/900/900",
    alt: "Placeholder photo of a teacher presenting to a classroom",
    tag: "What's New",
  },
  {
    image: "https://picsum.photos/seed/rapti-gallery-2/900/900",
    alt: "Placeholder photo of students in a science laboratory",
  },
  {
    image: "https://picsum.photos/seed/rapti-gallery-3/900/900",
    alt: "Placeholder photo of a student performance on stage",
  },
  {
    image: "https://picsum.photos/seed/rapti-gallery-4/900/900",
    alt: "Placeholder photo of students studying together in the library",
  },
  {
    image: "https://picsum.photos/seed/rapti-gallery-5/900/900",
    alt: "Placeholder photo of a student working at a computer workstation",
  },
];

export const facilitiesPage = {
  eyebrow: "The Campus and the Facilities",
  title: "The Campus and the Facilities",
  intro:
    "The Rapti Modern Academy campus is designed for focused, hands-on learning. Classrooms and shared spaces are spacious, well-lit, and purpose-built, with flexible seating that adapts to whatever activity is planned for the day.",
};

export const facilities: readonly FacilityItem[] = [
  {
    title: "Library",
    description:
      "The library anchors campus life with a curated collection spanning fiction, reference, and research materials, encouraging students to read widely and often.",
    image: "https://picsum.photos/seed/rapti-library/1200/900",
    alt: "Placeholder photo of a school library with reading tables",
  },
  {
    title: "Reading Room",
    description:
      "A dedicated reading room for younger students is stocked with age-appropriate picture books and audio-visual resources for guided storytelling sessions.",
    image: "https://picsum.photos/seed/rapti-reading-room/1200/900",
    alt: "Placeholder photo of young students during a guided reading session",
  },
  {
    title: "Science Laboratories",
    description:
      "Fully equipped science laboratories give students hands-on experience with experiments across physics, chemistry, and biology under close supervision.",
    image: "https://picsum.photos/seed/rapti-science-lab/1200/900",
    alt: "Placeholder photo of students working in a school science laboratory",
  },
  {
    title: "Computer Lab",
    description:
      "Computer labs are equipped with modern hardware, current software, and high-speed connectivity to support both coursework and independent projects.",
    image: "https://picsum.photos/seed/rapti-computer-lab/1200/900",
    alt: "Placeholder photo of students working in a school computer lab",
  },
] as const;

export const footerQuickLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Campus Safety", href: "/campus-safety" },
];
