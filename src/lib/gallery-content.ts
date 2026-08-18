import { galleryImages } from "@/lib/site-content";
import type { GalleryImage } from "@/types/gallery";

const pageImages: readonly GalleryImage[] = [
  ...galleryImages,
  {
    image: "https://picsum.photos/seed/rapti-gallery-6/900/900",
    alt: "Placeholder photo of students playing sports on the school field",
  },
  {
    image: "https://picsum.photos/seed/rapti-gallery-7/900/900",
    alt: "Placeholder photo of a school assembly in the main hall",
  },
  {
    image: "https://picsum.photos/seed/rapti-gallery-8/900/900",
    alt: "Placeholder photo of students walking through the campus courtyard",
  },
];

export const galleryPage = {
  eyebrow: "Gallery",
  title: "Life at Rapti Modern Academy",
  intro:
    "A look at the moments that define our community — classrooms, laboratories, performances, and everyday life on campus.",
  images: pageImages,
} as const;
