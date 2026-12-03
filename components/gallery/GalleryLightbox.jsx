"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function GalleryLightbox({
  images,
  index,
  labelOf,
  onClose,
  onNavigate,
}) {
  const ref = useRef(null);
  const [failedId, setFailedId] = useState(null);

  const open = index !== null && Boolean(images[index]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previous = root.style.overflow;

    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const image = open ? images[index] : null;

  const hasPrev = open && index > 0;
  const hasNext = open && index < images.length - 1;

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft" && hasPrev) {
      onNavigate(index - 1);
    }

    if (e.key === "ArrowRight" && hasNext) {
      onNavigate(index + 1);
    }
  };

  const imageSrc =
    typeof image?.src === "string" && image.src.trim() !== ""
      ? image.src.trim()
      : null;

  const navBtn =
    "grid size-10 sm:size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <dialog
      ref={ref}
      aria-label={image ? `Photo viewer: ${image.title}` : "Photo viewer"}
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="on-dark m-0 h-dvh max-h-none w-dvw max-w-none overflow-hidden bg-transparent p-0 text-white backdrop:bg-surface"
    >
      {image && (
        <div className="flex h-full min-h-0 flex-col">
          {/* Header */}
          <header className="flex shrink-0 items-start justify-between gap-3 px-4 pt-3 pb-2 sm:px-8 sm:pt-5 sm:pb-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-fresh sm:text-sm">
                {labelOf[image.category] ?? image.category}
              </p>

              <h2 className="wrap-break-word text-base font-extrabold leading-snug sm:text-xl">
                {image.title}
              </h2>

              <p className="mt-1 text-xs text-white/60" aria-live="polite">
                Photo {index + 1} of {images.length}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo viewer"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/25 sm:size-11"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </header>

          {/* Image */}
          <div
            className="relative mx-3 min-h-0 flex-1 sm:mx-8"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {failedId === image.id || !imageSrc ? (
              <p className="absolute inset-0 grid place-items-center text-sm text-white/70">
                This photo could not be loaded.
              </p>
            ) : (
              <Image
                key={image.id}
                src={imageSrc}
                alt={image.alt || image.title || "Gallery photo"}
                fill
                sizes="100vw"
                priority
                onError={() => setFailedId(image.id)}
                className="pointer-events-none object-contain"
              />
            )}
          </div>

          {/* Content */}
          <section className="shrink-0 px-4 pt-3 pb-2 text-center sm:px-8 sm:pt-4">
            <div className="mx-auto max-w-3xl space-y-1.5 text-xs text-white/80 sm:text-sm">
              {(image.dateLabel || image.location) && (
                <p className="font-semibold text-white/90">
                  {[image.dateLabel, image.location]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}

              {image.caption && (
                <p className="wrap-break-word leading-relaxed">
                  {image.caption}
                </p>
              )}

              {!image.isVerified && (
                <p className="text-xs text-white/50">
                  Illustrative image, not a record of an actual activity.
                </p>
              )}
            </div>
          </section>

          {/* Navigation */}
          <footer className="flex shrink-0 items-center justify-center gap-5 px-4 pt-2 pb-4 sm:pb-5">
            <button
              type="button"
              onClick={() => onNavigate(index - 1)}
              disabled={!hasPrev}
              aria-label="Previous photo"
              className={navBtn}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>

            <span className="min-w-12 text-center text-xs font-semibold text-white/60">
              {index + 1} / {images.length}
            </span>

            <button
              type="button"
              onClick={() => onNavigate(index + 1)}
              disabled={!hasNext}
              aria-label="Next photo"
              className={navBtn}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
