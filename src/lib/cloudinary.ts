import { v2 as cloudinary } from "cloudinary";

const CLOUDINARY_FOLDERS = ["gallery", "news", "events", "facilities"] as const;

// Initialize the SDK from env vars (cloud_name, api_key, api_secret).
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export type CloudinaryFolder = (typeof CLOUDINARY_FOLDERS)[number];

/** True when all server-side Cloudinary env vars are present. */
export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

/** Build a Cloudinary image URL with automatic format/quality and a cover crop. */
export function buildCloudinaryUrl(
  publicId: string,
  options: { width: number; height: number }
): string {
  if (!isCloudinaryConfigured()) {
    return publicId;
  }
  return cloudinary.url(publicId, {
    width: options.width,
    height: options.height,
    crop: "fill",
    fetch_format: "auto",
    quality: "auto",
    secure: true,
  });
}

/** Delete an asset from Cloudinary. Throws when configured but the API call fails. */
export async function destroyCloudinaryAsset(publicId: string): Promise<void> {
  if (!isCloudinaryConfigured()) return;
  await cloudinary.uploader.destroy(publicId);
}

export { CLOUDINARY_FOLDERS };
