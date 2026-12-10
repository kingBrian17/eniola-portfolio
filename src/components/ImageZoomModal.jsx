import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const MODAL_FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none"><rect width="800" height="500" fill="#1E2022"/><text x="400" y="255" text-anchor="middle" fill="#FAF9F6" font-family="sans-serif" font-size="18">Preview Unavailable</text></svg>`,
  );

export default function ImageZoomModal({ selectedImage, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!selectedImage) return;

    previousFocusRef.current = document.activeElement;
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function"
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [selectedImage, onClose]);

  return (
    <AnimatePresence>
      {selectedImage && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-zoom-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-glass-border bg-cream shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-ash-line bg-glass px-5 py-4 backdrop-blur-md sm:px-7">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                  {selectedImage.category || "PROJECT PREVIEW"}
                </span>
                <h3
                  id="image-zoom-modal-title"
                  className="font-serif text-xl font-normal text-ink sm:text-2xl"
                >
                  {selectedImage.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close preview modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-charcoal text-[var(--color-badge-icon)] shadow-sm transition-colors hover:bg-charcoal-soft"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Preview Image */}
            <div className="relative flex max-h-[68vh] items-center justify-center bg-ash/40 p-3 sm:p-6">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                onError={(e) => {
                  if (e.currentTarget.src !== MODAL_FALLBACK_SVG) {
                    e.currentTarget.src = MODAL_FALLBACK_SVG;
                  }
                }}
                className="max-h-[62vh] w-auto rounded-xl object-contain shadow-lg"
              />
            </div>

            {/* Caption Footer */}
            {selectedImage.description && (
              <div className="border-t border-ash-line bg-glass px-5 py-3.5 text-xs leading-relaxed text-ink-muted sm:px-7 sm:text-sm">
                {selectedImage.description}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
