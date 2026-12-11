import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion } from "framer-motion";
import { HERO_RING_ITEMS } from "../data/portfolioData.js";

// ============================================================
// MOBILE 4-PROJECT SHOWCASE ITEMS
// ============================================================
const MOBILE_RING_ITEMS = HERO_RING_ITEMS.slice(0, 4);

const CARD_FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" fill="none"><rect width="400" height="240" fill="#1E2022"/><text x="200" y="125" text-anchor="middle" fill="#FAF9F6" font-family="sans-serif" font-size="14">Project Preview</text></svg>`,
  );

// =========================================================================
// UNPAUSABLE LOOPING VIDEO CARD FOR 3D RING
// =========================================================================
function LoopingRingVideo({ src, poster, videoRef }) {
  const internalRef = useRef(null);
  const ref = videoRef || internalRef;

  useEffect(() => {
    const videoEl = ref.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;

    const ensurePlaying = () => {
      if (videoEl.paused) {
        videoEl.play().catch(() => {});
      }
    };

    ensurePlaying();

    const handleVisibility = () => {
      if (!document.hidden) {
        ensurePlaying();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [src, ref]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      controlsList="nodownload nofullscreen noremoteplayback"
      onCanPlay={(e) => {
        if (e.currentTarget.paused) {
          e.currentTarget.play().catch(() => {});
        }
      }}
      onPause={(e) => {
        e.currentTarget.play().catch(() => {});
      }}
      className="pointer-events-none h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 select-none"
    />
  );
}

// =========================================================================
// SHARED 3D RING ENGINE (Battery-aware, offscreen-paused & reduced-motion safe)
// =========================================================================
const sharedRingState = {
  rotation: 0,
  velocity: 0,
  hasPlayedIntroSpin: false,
  isDragging: false,
  isHovered: false,
  isDocumentHidden: false,
  prefersReducedMotion: false,
  lastTime: 0,
  rafId: null,
};

const ringSubscribers = new Set();

function applyRingFrame(sub) {
  const { slotRefs, stageConfig, angleStep } = sub;
  const rot = sharedRingState.rotation;

  for (let i = 0; i < slotRefs.length; i++) {
    const el = slotRefs[i];
    if (!el) continue;

    let wrappedAngle = (i * angleStep + rot) % 360;
    if (wrappedAngle > 180) wrappedAngle -= 360;
    if (wrappedAngle < -180) wrappedAngle += 360;

    const absAngle = Math.abs(wrappedAngle);
    const isVisible = absAngle < 86;
    const opacity = isVisible
      ? Math.min(1, Math.max(0, (86 - absAngle) / 14))
      : 0;
    const hasVideo = el.dataset.hasVideo === "true";

    el.style.transform = `rotateY(${wrappedAngle.toFixed(3)}deg) translateZ(${-stageConfig.radius}px)`;
    el.style.opacity = opacity.toFixed(3);
    el.style.visibility = isVisible || hasVideo ? "visible" : "hidden";
    el.style.pointerEvents = isVisible ? "auto" : "none";
  }
}

function shouldRunTicker() {
  if (ringSubscribers.size === 0 || sharedRingState.isDocumentHidden) {
    return false;
  }
  for (const sub of ringSubscribers) {
    if (!sub.isPaused && !sub.isOffscreen) {
      return true;
    }
  }
  return false;
}

function tickSharedRing(now) {
  if (!shouldRunTicker()) {
    sharedRingState.rafId = null;
    sharedRingState.lastTime = 0;
    return;
  }

  if (!sharedRingState.lastTime) {
    sharedRingState.lastTime = now;
  }

  const dt = Math.min(now - sharedRingState.lastTime, 64);
  sharedRingState.lastTime = now;
  const frameScale = dt / 16.667;

  if (!sharedRingState.isDragging) {
    if (Math.abs(sharedRingState.velocity) > 0.11) {
      sharedRingState.rotation += sharedRingState.velocity * frameScale;
      sharedRingState.velocity *= Math.pow(0.955, frameScale);
    } else {
      sharedRingState.velocity = 0;
      if (!sharedRingState.isHovered && !sharedRingState.prefersReducedMotion) {
        sharedRingState.rotation += 0.11 * frameScale;
      }
    }
  }

  for (const sub of ringSubscribers) {
    if (!sub.isOffscreen) {
      applyRingFrame(sub);
    }
  }

  sharedRingState.rafId = requestAnimationFrame(tickSharedRing);
}

function syncRingTicker() {
  if (shouldRunTicker()) {
    if (sharedRingState.rafId === null) {
      sharedRingState.lastTime = performance.now();
      sharedRingState.rafId = requestAnimationFrame(tickSharedRing);
    }
  } else if (sharedRingState.rafId !== null) {
    cancelAnimationFrame(sharedRingState.rafId);
    sharedRingState.rafId = null;
    sharedRingState.lastTime = 0;
  }
}

export default function Hero3DRing({ onSelectImage, isPaused = false }) {
  const [isMobileView, setIsMobileView] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  );
  const [stageConfig, setStageConfig] = useState({
    perspective: 760,
    radius: 1100,
    width: 405,
    height: 234,
  });

  const containerRef = useRef(null);
  const slotRefs = useRef([]);
  const videoRefs = useRef({});
  const subscriberRef = useRef(null);
  const hasMovedRef = useRef(false);
  const lastXRef = useRef(0);

  const ringSlots = useMemo(() => {
    if (isMobileView) {
      return Array.from({ length: 8 }, (_, i) => ({
        ...MOBILE_RING_ITEMS[i % MOBILE_RING_ITEMS.length],
        slotKey: `mobile-ring-slot-${i}`,
      }));
    }

    return Array.from({ length: 15 }, (_, i) => ({
      ...HERO_RING_ITEMS[i % HERO_RING_ITEMS.length],
      slotKey: `ring-slot-${i}`,
    }));
  }, [isMobileView]);

  slotRefs.current.length = ringSlots.length;
  const angleStep = 360 / ringSlots.length;

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobileView(w < 768);

      if (w < 640) {
        setStageConfig({
          perspective: 480,
          radius: 430,
          width: 220,
          height: 200,
        });
      } else if (w < 768) {
        setStageConfig({
          perspective: 560,
          radius: 500,
          width: 260,
          height: 175,
        });
      } else if (w < 1024) {
        setStageConfig({
          perspective: 650,
          radius: 840,
          width: 310,
          height: 180,
        });
      } else {
        setStageConfig({
          perspective: 760,
          radius: 1100,
          width: 405,
          height: 234,
        });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    sharedRingState.prefersReducedMotion = motionQuery.matches;

    const handleMotionChange = (e) => {
      sharedRingState.prefersReducedMotion = e.matches;
      syncRingTicker();
    };

    const handleVisibilityChange = () => {
      sharedRingState.isDocumentHidden = document.hidden;
      syncRingTicker();
    };

    motionQuery.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (subscriberRef.current) {
          subscriberRef.current.isOffscreen = !entry.isIntersecting;
          if (entry.isIntersecting) {
            applyRingFrame(subscriberRef.current);
          }
          syncRingTicker();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (
      !sharedRingState.hasPlayedIntroSpin &&
      !sharedRingState.prefersReducedMotion
    ) {
      sharedRingState.hasPlayedIntroSpin = true;
      sharedRingState.velocity = 3.4;
    }

    const subscriber = {
      slotRefs: slotRefs.current,
      stageConfig,
      angleStep,
      isPaused,
      isOffscreen: false,
    };

    subscriberRef.current = subscriber;
    applyRingFrame(subscriber);
    ringSubscribers.add(subscriber);
    syncRingTicker();

    return () => {
      ringSubscribers.delete(subscriber);
      subscriberRef.current = null;
      syncRingTicker();
    };
  }, [stageConfig, angleStep, isPaused]);

  const handlePointerDown = (e) => {
    sharedRingState.isDragging = true;
    hasMovedRef.current = false;
    lastXRef.current = e.clientX;
    sharedRingState.velocity = 0;
  };

  const handlePointerMove = (e) => {
    if (!sharedRingState.isDragging) return;
    const deltaX = e.clientX - lastXRef.current;
    if (Math.abs(deltaX) > 4) {
      hasMovedRef.current = true;
    }
    lastXRef.current = e.clientX;
    const angleDelta = -deltaX * 0.19;
    sharedRingState.velocity = angleDelta;
    sharedRingState.rotation += angleDelta;

    for (const sub of ringSubscribers) {
      applyRingFrame(sub);
    }
  };

  const handlePointerUp = () => {
    sharedRingState.isDragging = false;
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-[25%] z-10 flex h-[28vh] min-h-[195px] cursor-grab items-center justify-center active:cursor-grabbing select-none md:top-[17%] md:h-[38vh]"
      style={{
        perspective: `${stageConfig.perspective}px`,
        touchAction: "pan-y",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={() => {
        sharedRingState.isDragging = false;
        sharedRingState.isHovered = false;
      }}
      onMouseEnter={() => {
        sharedRingState.isHovered = true;
      }}
      onMouseLeave={() => {
        sharedRingState.isHovered = false;
      }}
    >
      <div
        className="relative flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {ringSlots.map((item, index) => (
          <button
            key={item.slotKey}
            ref={(el) => {
              slotRefs.current[index] = el;
            }}
            data-has-video={item.video ? "true" : "false"}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!hasMovedRef.current) {
                const rect = e.currentTarget.getBoundingClientRect();
                const activeVideo = videoRefs.current[item.slotKey];
                onSelectImage({
                  ...item,
                  initialTime: activeVideo ? activeVideo.currentTime : 0,
                  originRect: {
                    top: rect.top,
                    left: rect.left,
                    width: rect.width,
                    height: rect.height,
                  },
                });
              }
            }}
            aria-label={`Inspect ${item.title}`}
            className="group absolute overflow-hidden rounded-sm shadow-lg transition-shadow duration-300 hover:shadow-2xl sm:rounded-md"
            style={{
              width: `${stageConfig.width}px`,
              height: `${stageConfig.height}px`,
              backfaceVisibility: "hidden",
            }}
          >
            {item.video ? (
              <LoopingRingVideo
                src={item.video}
                poster={item.image}
                videoRef={(el) => {
                  videoRefs.current[item.slotKey] = el;
                }}
              />
            ) : (
              <img
                src={item.image}
                alt={item.title}
                draggable={false}
                decoding="async"
                onError={(e) => {
                  if (e.currentTarget.src !== CARD_FALLBACK_SVG) {
                    e.currentTarget.src = CARD_FALLBACK_SVG;
                  }
                }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
