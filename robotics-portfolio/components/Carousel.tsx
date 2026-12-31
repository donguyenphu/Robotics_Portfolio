"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type CarouselImage = {
  src: string;
  alt: string;
};

type CarouselProps = {
  autoPlayInterval?: number;
  images?: CarouselImage[];
  enablePreview?: boolean;
  imageFit?: "cover" | "contain";
};

const defaultImages = [
  { src: "/p1/Full_V1.jpg", alt: "No. 1" },
  { src: "/p1/Competition_V1.jpg", alt: "No. 2" },
  { src: "/p1/Online_V1.jpg", alt: "No. 3" },
  { src: "/p1/Inside_V1_Unofficial_Intake.jpg", alt: "No. 4" },
  { src: "/p1/V1_With_Unofficial_Intake_And_3D_Printed_Shooter.jpg", alt: "No. 5" },
];

export default function Carousel({
  autoPlayInterval = 4000,
  images = defaultImages,
  enablePreview = true,
  imageFit = "cover",
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Handle auto-play
  useEffect(() => {
    if (isPaused || isPreviewOpen) return;
    const interval = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(interval);
  }, [nextSlide, autoPlayInterval, isPaused, isPreviewOpen]);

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

  return (
    <>
      <div
        className="relative mx-auto h-[450px] w-full max-w-4xl overflow-hidden rounded-2xl shadow-xl group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((img, index) => (
            <div key={img.src} className="relative h-full w-full flex-shrink-0">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={index === 0}
                className={imageFit === "contain" ? "object-contain" : "object-cover"}
                sizes="(max-width: 1024px) 100vw, 896px"
              />
              {enablePreview ? (
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(true)}
                  className="absolute inset-0 cursor-zoom-in"
                  aria-label={`Preview image: ${img.alt}`}
                >
                  <span className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </button>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/30 p-2 text-white opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 hover:bg-white/50 focus:outline-none group-hover:opacity-100"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/30 p-2 text-white opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 hover:bg-white/50 focus:outline-none group-hover:opacity-100"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none ${
                currentIndex === index ? "w-8 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
      {enablePreview && isPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setIsPreviewOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <div className="flex h-full w-full items-center justify-center">
            <Image
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              fill
              className="cursor-zoom-out object-contain"
              sizes="100vw"
              priority
              onClick={(event) => {
                const image = event.currentTarget;
                if (!image.naturalWidth || !image.naturalHeight) return;

                const bounds = image.getBoundingClientRect();
                const scale = Math.min(
                  bounds.width / image.naturalWidth,
                  bounds.height / image.naturalHeight,
                );
                const displayedWidth = image.naturalWidth * scale;
                const displayedHeight = image.naturalHeight * scale;
                const x = event.clientX - bounds.left;
                const y = event.clientY - bounds.top;

                if (
                  x >= (bounds.width - displayedWidth) / 2 &&
                  x <= (bounds.width + displayedWidth) / 2 &&
                  y >= (bounds.height - displayedHeight) / 2 &&
                  y <= (bounds.height + displayedHeight) / 2
                ) {
                  event.stopPropagation();
                }
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}