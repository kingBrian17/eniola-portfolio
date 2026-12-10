import React, { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Lenis from "lenis";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero3DRing from "./components/Hero3DRing.jsx";
import ArchMetricsSection from "./components/ArchMetricsSection.jsx";
import FeaturedProjectsSection from "./components/FeaturedProjectsSection.jsx";
import TechStackSection from "./components/TechStackSection.jsx";
import AboutBioSection from "./components/AboutBioSection.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import EducationSection from "./components/EducationSection.jsx";
import CapabilitiesSection from "./components/CapabilitiesSection.jsx";
import NumberedShowcase from "./components/NumberedShowcase.jsx";
import ContactSection from "./components/ContactSection.jsx";
import FloatingQuickDock from "./components/FloatingQuickDock.jsx";
import ImageZoomModal from "./components/ImageZoomModal.jsx";
import Footer from "./components/Footer.jsx";
import { PROFILE } from "./data/portfolioData.js";
import { applyTheme, DEFAULT_THEME } from "./theme/themeConfig.js";

const HERO_IMAGE_SIZE = {
  mobileHeight: "70svh",
  tabletHeight: "86svh",
  desktopHeight: "92svh",
};

const PORTRAIT_FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" fill="none"><circle cx="300" cy="240" r="110" fill="#1E2022" fill-opacity="0.35"/><path d="M110 800 C130 560, 210 470, 300 470 C390 470, 470 560, 490 800 Z" fill="#1E2022" fill-opacity="0.45"/></svg>`,
  );

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "New Website / Web App Build",
    message: "",
  });

  const lenisRef = useRef(null);
  const activeTransitionRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  const pointerX = useMotionValue(-400);
  const pointerY = useMotionValue(-400);
  const smoothPointerX = useSpring(pointerX, { stiffness: 160, damping: 28 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 160, damping: 28 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (e.pointerType === "mouse") {
        pointerX.set(e.clientX - 220);
        pointerY.set(e.clientY - 220);
      }
    };
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [pointerX, pointerY]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Lag-free 3-second GPU right-to-left wipe across mobile and desktop
  const handleToggleTheme = useCallback(() => {
    const nextTheme = theme === "ash" ? "cream" : "ash";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!document.startViewTransition || prefersReducedMotion) {
      applyTheme(nextTheme);
      setTheme(nextTheme);
      return;
    }

    if (activeTransitionRef.current) {
      try {
        activeTransitionRef.current.skipTransition();
      } catch {
        // Ignore if already finished
      }
    }

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        applyTheme(nextTheme);
        setTheme(nextTheme);
      });
    });

    activeTransitionRef.current = transition;

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: ["inset(0 0 0 100%)", "inset(0 0 0 0%)"],
          },
          {
            duration: 3000,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      if (activeTransitionRef.current === transition) {
        activeTransitionRef.current = null;
      }
    });
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.3,
    });

    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedImage) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedImage]);

  const scrollToTarget = (targetId) => {
    const target = document.querySelector(targetId);
    if (target && lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24 });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleAnchorClick = (e, targetId) => {
    e.preventDefault();
    scrollToTarget(targetId);
  };

  const handlePrefillInquiry = (subject, message) => {
    setFormState((prev) => ({ ...prev, subject, message }));
    scrollToTarget("#contact");
  };

  const handlePortraitError = (e) => {
    if (e.currentTarget.src !== PORTRAIT_FALLBACK_SVG) {
      e.currentTarget.src = PORTRAIT_FALLBACK_SVG;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-theme={theme}
        className="relative min-h-screen overflow-x-hidden bg-cream text-ink selection:bg-charcoal selection:text-ink-light"
      >
        {/* Keyboard Skip-to-Content Link */}
        <a
          href="#main-content"
          onClick={(e) => handleAnchorClick(e, "#main-content")}
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-ink-light focus:shadow-lg"
        >
          Skip to content
        </a>

        {/* Top Scroll Progress Hairline */}
        <motion.div
          style={{
            scaleX,
            backgroundImage: "var(--hero-gradient)",
          }}
          className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left"
        />

        {/* Ambient Desktop Cursor Spotlight */}
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothPointerX,
            y: smoothPointerY,
            background:
              "radial-gradient(circle, var(--color-accent-soft) 0%, transparent 70%)",
          }}
          className="pointer-events-none fixed left-0 top-0 z-10 hidden h-[440px] w-[440px] rounded-full blur-2xl md:block"
        />

        {/* Refined Floating Glass Navbar */}
        <Navbar
          onNavigate={handleAnchorClick}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content">
          {/* 1. HERO LANDING SECTION */}
          <section
            id="top"
            className="relative flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden bg-cream pb-6 sm:pb-9 md:pb-11"
          >
            <div className="h-24 md:h-24" aria-hidden="true" />

            {/* Layer 1 (z-10): 360° Panoramic Banner */}
            <Hero3DRing onSelectImage={setSelectedImage} isPaused={false} />

            {/* Layer 2 (z-20): Centered Theme-Reactive Hero Portraits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{
                "--hero-h-mobile": HERO_IMAGE_SIZE.mobileHeight,
                "--hero-h-tablet": HERO_IMAGE_SIZE.tabletHeight,
                "--hero-h-desktop": HERO_IMAGE_SIZE.desktopHeight,
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[var(--hero-h-mobile)] transform-gpu sm:h-[var(--hero-h-tablet)] md:h-[var(--hero-h-desktop)]"
            >
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.fullName}
                draggable={false}
                decoding="sync"
                onError={handlePortraitError}
                className={`absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom select-none ${
                  theme === "ash" ? "opacity-100" : "opacity-0"
                }`}
              />
              {PROFILE.portraitSrcAlt && (
                <img
                  src={PROFILE.portraitSrcAlt}
                  alt={PROFILE.fullName}
                  draggable={false}
                  decoding="sync"
                  onError={handlePortraitError}
                  className={`absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom select-none ${
                    theme === "cream" ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}
            </motion.div>

            {/* Layer 3 (z-30): Bottom Hero Typography */}
            <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-3 px-5 sm:px-8 md:flex-row md:items-end md:px-12">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h1 className="font-serif text-[38px] font-normal leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-[64px]">
                  <span className="block">Web Developer</span>
                  <span className="block italic text-accent-gradient">
                    &amp; Designer
                  </span>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="hidden max-w-[265px] text-left md:block"
              >
                <p className="text-[13px] leading-relaxed text-ink">
                  &ldquo;{PROFILE.bio}&rdquo;
                </p>
                <svg
                  viewBox="0 0 180 48"
                  className="mt-2 h-9 w-36 text-[var(--color-accent)]"
                  fill="none"
                  aria-label="Eniola signature"
                >
                  <path
                    d="M12 34 C22 12, 36 10, 32 26 C28 38, 18 36, 28 28 C38 20, 48 22, 46 31 C45 36, 54 32, 60 24 C64 19, 66 33, 72 31 C79 29, 86 14, 90 12 C92 11, 84 35, 92 33 C99 31, 104 23, 110 24 C115 25, 114 33, 122 31 C130 29, 142 21, 166 25"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            </div>
          </section>

          {/* 2. ARCH & INTERACTIVE METRICS */}
          <ArchMetricsSection />

          {/* 3. FEATURED PROJECTS */}
          <FeaturedProjectsSection onSelectImage={setSelectedImage} />

          {/* 4. TECH STACK MARQUEE */}
          <TechStackSection />

          {/* 5. ABOUT ME / BIO */}
          <AboutBioSection onNavigate={handleAnchorClick} />

          {/* 6. PRACTICAL EXPERIENCE & EDUCATION */}
          <ExperienceSection />
          <EducationSection />

          {/* 7. HOW I CAN HELP YOU */}
          <CapabilitiesSection onPrefillInquiry={handlePrefillInquiry} />

          {/* 8. HOW I WORK */}
          <NumberedShowcase />

          {/* 9. CONTACT & INQUIRY HUB */}
          <ContactSection formState={formState} onFormChange={setFormState} />
        </main>

        {/* 10. COLOPHON FOOTER */}
        <Footer onNavigate={handleAnchorClick} />

        <FloatingQuickDock onNavigate={handleAnchorClick} />

        <ImageZoomModal
          selectedImage={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      </div>
    </MotionConfig>
  );
}
