import { GalleryImageCard } from "@/components/admin/gallery-image-card";
import { GalleryUploader } from "@/components/admin/gallery-uploader";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { getGalleryImages } from "@/lib/queries";

export default async function AdminGalleryPage() {
  const images = await getGalleryImages();

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Gallery</h1>
      <p className="mt-2 text-body-md text-ink-muted">
        Upload photos that appear on the gallery page and the home page.
      </p>

      <div className="mt-8">
        {isCloudinaryConfigured() ? (
          <GalleryUploader />
        ) : (
          <p className="rounded-sm border border-hairline bg-white px-4 py-3 text-body-md text-ink-muted">
            Cloudinary is not configured. Add your Cloudinary credentials to `.env.local` to enable
            uploads.
          </p>
        )}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {images.map((image) => (
          <GalleryImageCard key={image.id} image={image} />
        ))}
      </div>

      {images.length === 0 && (
        <p className="mt-8 rounded-sm border border-hairline bg-white px-6 py-8 text-center text-body-md text-ink-muted">
          No photos uploaded yet.
        </p>
      )}
    </div>
  );
}
