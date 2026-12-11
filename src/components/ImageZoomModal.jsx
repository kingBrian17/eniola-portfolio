import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

const MODAL_FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none"><rect width="800" height="500" fill="#18191B"/><text x="400" y="255" text-anchor="middle" fill="#FAF9F6" font-family="sans-serif" font-size="18">Preview Unavailable</text></svg>`,
  );

export default function ImageZoomModal({ selectedImage, onClose }) {
  const modalVideoRef = useRef(null);
  const [imgSrc, setImgSrc] = useState("");

  useEffect(() => {
    if (selectedImage?.image) {
      setImgSrc(selectedImage.image);
    }
  }, [selectedImage]);

  // Lock background scroll & bind Escape key while modal is open
  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, onClose]);

  // Sync looping video timestamp from the 3D ring and keep playback active
  useEffect(() => {
    const videoEl = modalVideoRef.current;
    if (!selectedImage?.video || !videoEl) return;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;

    if (
      typeof selectedImage.initialTime === "number" &&
      selectedImage.initialTime > 0
    ) {
      try {
        videoEl.currentTime = selectedImage.initialTime;
      } catch {
        // Handled in onLoadedMetadata once stream metadata is ready
      }
    }

    videoEl.play().catch(() => {});
  }, [selectedImage]);

  const hasLiveUrl =
    typeof selectedImage?.liveUrl === "string" &&
    selectedImage.liveUrl.startsWith("http");

  return (
    <AnimatePresence>
      {selectedImage && (
        <motion.div
          key="image-zoom-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/80 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            key="image-zoom-card"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.45 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 480) {
                onClose();
              }
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-glass-border bg-glass shadow-2xl backdrop-blur-xl sm:rounded-3xl"
          >
            {/* Mobile Swipe-Down Handle */}
            <div
              aria-hidden="true"
              className="flex w-full justify-center bg-[#141517] pt-2.5 pb-1 sm:hidden"
            >
              <span className="h-1 w-10 rounded-full bg-white/25" />
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-charcoal/90 text-ink-light shadow-lg transition-transform hover:scale-105 hover:bg-charcoal-soft active:scale-95 sm:right-4 sm:top-4 sm:h-10 sm:w-10"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            {/* Responsive Media Stage (Full uncropped fit on mobile & PC) */}
            <div className="relative flex w-full items-center justify-center overflow-hidden bg-[#141517]">
              {selectedImage.video ? (
                <>
                  <video
                    ref={modalVideoRef}
                    src={selectedImage.video}
                    poster={selectedImage.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    controlsList="nodownload nofullscreen noremoteplayback"
                    onLoadedMetadata={(e) => {
                      if (
                        typeof selectedImage.initialTime === "number" &&
                        selectedImage.initialTime > 0
                      ) {
                        e.currentTarget.currentTime = selectedImage.initialTime;
                      }
                      e.currentTarget.play().catch(() => {});
                    }}
                    onPause={(e) => {
                      e.currentTarget.play().catch(() => {});
                    }}
                    className="pointer-events-none max-h-[50svh] w-full object-contain select-none sm:max-h-[65svh]"
                  />
                  <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-charcoal/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-light backdrop-blur-md">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-status" />
                    <span> Preview</span>
                  </span>
                </>
              ) : (
                <img
                  src={imgSrc || selectedImage.image}
                  alt={selectedImage.title}
                  onError={() => {
                    if (imgSrc !== MODAL_FALLBACK_SVG) {
                      setImgSrc(MODAL_FALLBACK_SVG);
                    }
                  }}
                  className="max-h-[50svh] w-full object-contain select-none sm:max-h-[65svh]"
                />
              )}
            </div>

            {/* Scrollable Caption Footer */}
            <div className="overflow-y-auto border-t border-ash-line/60 p-4 sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div className="min-w-0">
                  {selectedImage.category && (
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)] sm:text-[11px]">
                      {selectedImage.category}
                    </p>
                  )}
                  <h3 className="mt-1 font-serif text-xl font-normal leading-snug text-ink sm:text-3xl">
                    {selectedImage.title}
                  </h3>
                  {selectedImage.description && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
                      {selectedImage.description}
                    </p>
                  )}
                </div>

                {hasLiveUrl && (
                  <a
                    href={selectedImage.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-[var(--color-badge-icon)] shadow-sm transition-colors hover:bg-charcoal-soft sm:self-end"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
