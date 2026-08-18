import Image from "next/image";

import { DeleteButton } from "@/components/admin/delete-button";
import { SubmitButton } from "@/components/admin/submit-button";
import { deleteGalleryPhoto, saveGalleryPhoto } from "@/lib/actions/gallery";
import { isCloudinaryConfigured } from "@/lib/cloudinary";

interface GalleryImageCardProps {
  readonly image: {
    id: number;
    publicId: string;
    secureUrl: string;
    alt: string;
    tag: string | null;
  };
}

export function GalleryImageCard({ image }: GalleryImageCardProps) {
  const previewUrl =
    isCloudinaryConfigured() && image.publicId
      ? `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/w_400,h_400,c_fill,q_auto,f_auto/${image.publicId}`
      : image.secureUrl;

  return (
    <div className="overflow-hidden rounded-sm border border-hairline bg-white">
      <div className="relative aspect-square w-full bg-editorial">
        {image.secureUrl && (
          <Image src={previewUrl} alt={image.alt || "Gallery photo"} fill sizes="400px" className="object-cover" />
        )}
      </div>
      <form action={saveGalleryPhoto} className="flex flex-col gap-3 p-4">
        <input type="hidden" name="id" value={image.id} />
        <div>
          <label htmlFor={`alt-${image.id}`} className="mb-1 block text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
            Alt text
          </label>
          <input
            id={`alt-${image.id}`}
            name="alt"
            defaultValue={image.alt}
            className="w-full rounded-sm border border-hairline bg-white px-3 py-2 text-body-md text-ink outline-none transition-colors focus:border-navy"
          />
        </div>
        <div>
          <label htmlFor={`tag-${image.id}`} className="mb-1 block text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
            Tag (optional)
          </label>
          <input
            id={`tag-${image.id}`}
            name="tag"
            defaultValue={image.tag ?? ""}
            placeholder="e.g. What's New"
            className="w-full rounded-sm border border-hairline bg-white px-3 py-2 text-body-md text-ink outline-none transition-colors focus:border-navy"
          />
        </div>
        <SubmitButton label="Save" pendingLabel="Saving…" />
      </form>
      <form action={deleteGalleryPhoto} className="px-4 pb-4">
        <input type="hidden" name="id" value={image.id} />
        <DeleteButton label="Delete Photo" />
      </form>
    </div>
  );
}
