import { toGalleryImage } from "@/lib/image-urls";
import {
  getDocumentsList,
  getEventsList,
  getGalleryImages,
  getNewsList,
  getProgramsList,
  getStaffList,
} from "@/lib/queries";
import { galleryImages as placeholderGalleryImages } from "@/lib/site-content";
import type { GalleryImage } from "@/types/gallery";

/** Returns gallery images, falling back to placeholder photos when the DB is unavailable or empty. */
export async function getPublicGalleryImages(limit?: number): Promise<readonly GalleryImage[]> {
  try {
    const rows = await getGalleryImages(limit);
    if (rows.length === 0) {
      return placeholderGalleryImages;
    }
    return rows.map(toGalleryImage);
  } catch {
    return placeholderGalleryImages;
  }
}

/** Returns news, falling back to an empty list when the DB is unavailable. */
export async function getPublicNewsList() {
  try {
    return await getNewsList();
  } catch {
    return [];
  }
}

/** Returns events, falling back to an empty list when the DB is unavailable. */
export async function getPublicEventsList() {
  try {
    return await getEventsList();
  } catch {
    return [];
  }
}

/** Returns programs, falling back to an empty list when the DB is unavailable. */
export async function getPublicProgramsList() {
  try {
    return await getProgramsList();
  } catch {
    return [];
  }
}

/** Returns staff, falling back to an empty list when the DB is unavailable. */
export async function getPublicStaffList() {
  try {
    return await getStaffList();
  } catch {
    return [];
  }
}

/** Returns documents, falling back to an empty list when the DB is unavailable. */
export async function getPublicDocumentsList() {
  try {
    return await getDocumentsList();
  } catch {
    return [];
  }
}
