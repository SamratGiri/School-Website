"use client";

import { CldUploadWidget } from "next-cloudinary";
import type { CloudinaryUploadWidgetResults } from "next-cloudinary";
import type { ReactNode } from "react";

interface CloudinaryUploadButtonProps {
  readonly folder: "gallery" | "news" | "events" | "facilities" | "staff";
  readonly onUploaded: (info: {
    publicId: string;
    secureUrl: string;
    width: number | null;
    height: number | null;
  }) => void;
  readonly children?: ReactNode;
  readonly multiple?: boolean;
  readonly maxFileSizeMB?: number;
}

const DEFAULT_MAX_MB = 10;

function parseInfo(results: CloudinaryUploadWidgetResults): {
  publicId: string;
  secureUrl: string;
  width: number | null;
  height: number | null;
} {
  const info = results.info;
  const isObject = typeof info === "object" && info !== null;
  return {
    publicId: isObject && "public_id" in info ? String(info.public_id) : "",
    secureUrl: isObject && "secure_url" in info ? String(info.secure_url) : "",
    width: isObject && "width" in info && typeof info.width === "number" ? info.width : null,
    height: isObject && "height" in info && typeof info.height === "number" ? info.height : null,
  };
}

export function CloudinaryUploadButton({
  folder,
  onUploaded,
  children,
  multiple = true,
  maxFileSizeMB = DEFAULT_MAX_MB,
}: CloudinaryUploadButtonProps) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    return (
      <p className="rounded-sm border border-hairline bg-editorial px-4 py-3 text-body-md text-ink-muted">
        Cloudinary is not configured. Add your Cloudinary credentials to `.env.local` to enable
        uploads.
      </p>
    );
  }

  return (
    <CldUploadWidget
      uploadPreset={uploadPreset}
      options={{
        folder,
        multiple,
        resourceType: "image",
        clientAllowedFormats: ["jpg", "jpeg", "png", "webp", "gif"],
        maxFileSize: maxFileSizeMB * 1024 * 1024,
      }}
      onSuccess={(results) => {
        const info = parseInfo(results);
        if (info.publicId && info.secureUrl) {
          onUploaded(info);
        }
      }}
    >
      {({ open, isLoading }) => (
        <button
          type="button"
          onClick={() => open()}
          disabled={isLoading}
          className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-navy px-5 py-3 text-nav-link font-medium text-white transition-colors hover:bg-navy-deep disabled:opacity-60"
        >
          {children ?? "Upload Photos"}
        </button>
      )}
    </CldUploadWidget>
  );
}
