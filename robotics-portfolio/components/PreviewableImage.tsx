"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";

type PreviewableImageProps = {
  src: string;
  alt?: string;
  className?: string;
};

export default function PreviewableImage({
  src,
  alt = "",
  className = "",
}: PreviewableImageProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const imageSrc = src.startsWith("/") || /^https?:\/\//.test(src) ? src : `/${src}`;

  useEffect(() => {
    if (!isPreviewOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPreviewOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPreviewOpen]);

  const openPreview = (event: MouseEvent<HTMLImageElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsPreviewOpen(true);
  };

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt={alt}
        className={`${className} cursor-zoom-in`}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-label={`Preview image${alt ? `: ${alt}` : ""}`}
        onClick={openPreview}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            event.stopPropagation();
            setIsPreviewOpen(true);
          }
        }}
      />
      {isPreviewOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setIsPreviewOpen(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={alt}
              className="max-h-full max-w-full cursor-zoom-out object-contain"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
              }}
            />
          </div>,
          document.body,
        )}
    </>
  );
}
