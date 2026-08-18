import { buildCloudinaryUrl, isCloudinaryConfigured } from "@/lib/cloudinary";
import type { GalleryImage } from "@/types/gallery";

interface GalleryDbRow {
  publicId: string;
  secureUrl: string;
  width: number | null;
  height: number | null;
  alt: string;
  tag: string | null;
}

/** Builds a 1:1 cropped URL for a gallery image. */
export function galleryImageUrl(row: GalleryDbRow): string {
  if (isCloudinaryConfigured() && row.publicId) {
    return buildCloudinaryUrl(row.publicId, { width: 900, height: 900 });
  }
  return row.secureUrl;
}

/** Maps a DB gallery row to the shape the gallery components render. */
export function toGalleryImage(row: GalleryDbRow): GalleryImage {
  return {
    image: galleryImageUrl(row),
    alt: row.alt,
    tag: row.tag ?? undefined,
  };
}

interface NewsEventImageRow {
  imagePublicId: string | null;
  imageUrl: string | null;
}

/** Builds a 16:9 cropped URL for a news/event image, falling back to a pasted URL. */
export function newsEventImageUrl(row: NewsEventImageRow): string | null {
  if (isCloudinaryConfigured() && row.imagePublicId) {
    return buildCloudinaryUrl(row.imagePublicId, { width: 1200, height: 675 });
  }
  return row.imageUrl;
}
