"use client";

import { useState } from "react";

import { CloudinaryUploadButton } from "@/components/admin/cloudinary-upload-button";
import { addGalleryPhoto } from "@/lib/actions/gallery";
import type { NewGalleryImage } from "@/lib/actions/gallery";

export function GalleryUploader() {
  const [message, setMessage] = useState<string | null>(null);

  const handleUploaded = async (info: NewGalleryImage) => {
    const result = await addGalleryPhoto(info);
    if (result.error) {
      setMessage(result.error);
    } else {
      setMessage(null);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <CloudinaryUploadButton folder="gallery" multiple onUploaded={handleUploaded} />
      {message && (
        <p role="alert" className="rounded-sm border border-red/30 bg-red/5 px-4 py-3 text-body-md text-red">
          {message}
        </p>
      )}
    </div>
  );
}
