import React, { useEffect, useRef, useState } from "react";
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
import CapabilitiesSection from "./components/CapabilitiesSection.jsx";
import NumberedShowcase from "./components/NumberedShowcase.jsx";
import ContactSection from "./components/ContactSection.jsx";
import FloatingQuickDock from "./components/FloatingQuickDock.jsx";
import ImageZoomModal from "./components/ImageZoomModal.jsx";
import Footer from "./components/Footer.jsx";
import { PROFILE } from "./data/portfolioData.js";
import { applyTheme } from "./theme/themeConfig.js";

const HERO_IMAGE_SIZE = {
  tabletHeight: "86svh",
  desktopHeight: "92svh",
};

const HERO_PORTRAIT_ENTRANCE = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
};

const HERO_LEFT_ENTRANCE = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] },
};

const HERO_RIGHT_ENTRANCE = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.5, delay: 0.82, ease: [0.22, 1, 0.36, 1] },
};

const PORTRAIT_FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" fill="none"><circle cx="300" cy="240" r="110" fill="#1E2022" fill-opacity="0.35"/><path d="M110 800 C130 560, 210 470, 300 470 C390 470, 470 560, 490 800 Z" fill="#1E2022" fill-opacity="0.45"/></svg>`,
  );

if (typeof document !== "undefined") {
  applyTheme("ash");
}

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const lenisRef = useRef(null);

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
    applyTheme("ash");
  }, []);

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

  const cleanBrandName = (PROFILE.brandMark || "Eniola").replace(/\.$/, "");

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-theme="ash"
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
        <Navbar onNavigate={handleAnchorClick} />

        <main id="main-content">
          {/* 1. HERO LANDING SECTION (Exclusive Bottom-to-Top Black -> Yellow Gradient) */}
          <section
            id="top"
            style={{ backgroundImage: "var(--bg-page-gradient)" }}
            className="relative flex h-[100svh] min-h-[600px] w-full flex-col justify-between overflow-hidden bg-cream pb-7 sm:pb-9 md:pb-11"
          >
            <div className="h-20 shrink-0 md:h-24" aria-hidden="true" />

            {/* Layer 1 (z-10): 360° Panoramic Banner + Mobile Interaction Hint */}
            <div className="relative z-10 flex w-full flex-col items-center">
              <Hero3DRing onSelectImage={setSelectedImage} isPaused={false} />
              <p className="mt-2.5 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-ink/55 md:hidden">
                Swipe 360° reel or tap a card
              </p>
            </div>

            {/* Layer 2 (z-20): Centered Hero Portrait — Fades in 1st */}
            <motion.div
              initial={HERO_PORTRAIT_ENTRANCE.initial}
              animate={HERO_PORTRAIT_ENTRANCE.animate}
              transition={HERO_PORTRAIT_ENTRANCE.transition}
              style={{
                "--hero-h-tablet": HERO_IMAGE_SIZE.tabletHeight,
                "--hero-h-desktop": HERO_IMAGE_SIZE.desktopHeight,
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-[var(--hero-h-tablet)] transform-gpu md:block lg:h-[var(--hero-h-desktop)]"
            >
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.fullName}
                draggable={false}
                decoding="sync"
                onError={handlePortraitError}
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 82%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, black 82%, transparent 100%)",
                }}
                className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom select-none"
              />
            </motion.div>

            {/* Layer 3 (z-30): Bottom-Left Texts (2nd) & Bottom-Right Texts (3rd) */}
            <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-4 px-5 sm:px-8 md:flex-row md:items-end md:px-12">
              <motion.div
                initial={HERO_LEFT_ENTRANCE.initial}
                animate={HERO_LEFT_ENTRANCE.animate}
                transition={HERO_LEFT_ENTRANCE.transition}
              >
                {/* Compact Mobile Availability Pill */}
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-charcoal/65 px-3 py-1 text-[10px] font-medium tracking-wide text-ink-light backdrop-blur-md md:hidden">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
                  </span>
                  <span>
                    {PROFILE.availability || "Available for new projects"}{" "}
                    &bull; Ibadan, NG
                  </span>
                </div>

                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-muted sm:text-[11px]">
                  HI, I&apos;M {cleanBrandName.toUpperCase()}
                </p>

                <h1 className="font-serif text-[38px] font-normal leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-[64px]">
                  <span className="block">Web Developer</span>
                  <span className="block italic text-ink">&amp; Designer</span>
                </h1>

                {/* Mobile Bio Quote (Restores desktop context on small screens) */}
                <p className="mt-3 max-w-[300px] text-[13px] leading-relaxed text-ink/90 md:hidden">
                  &ldquo;{PROFILE.bioLead}
                  <span
                    style={{ color: "var(--color-badge-icon)" }}
                    className="font-medium"
                  >
                    {PROFILE.bioHighlight}
                  </span>
                  &rdquo;
                </p>

                <div className="mt-4 sm:mt-5">
                  <motion.a
                    href="#contact"
                    onClick={(e) => handleAnchorClick(e, "#contact")}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    style={{ backgroundColor: "var(--color-badge-icon)" }}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/20 px-6 py-2.5 text-xs font-semibold leading-none tracking-wide text-charcoal shadow-lg transition-all hover:brightness-105"
                  >
                    Let&apos;s Talk
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                initial={HERO_RIGHT_ENTRANCE.initial}
                animate={HERO_RIGHT_ENTRANCE.animate}
                transition={HERO_RIGHT_ENTRANCE.transition}
                className="hidden max-w-[265px] text-left md:block"
              >
                <p className="text-[13px] leading-relaxed text-ink">
                  &ldquo;{PROFILE.bioLead}
                  <span
                    style={{ color: "var(--color-obsidian)" }}
                    className="font-medium transition-colors duration-300"
                  >
                    {PROFILE.bioHighlight}
                  </span>
                  &rdquo;
                </p>
                <p
                  style={{
                    fontFamily:
                      "'Alex Brush', 'Allura', 'Herr Von Muellerhoff', cursive",
                  }}
                  className="mt-2 text-3xl leading-none text-ink/90"
                >
                  {cleanBrandName}
                </p>
              </motion.div>
            </div>
          </section>

          {/* 2. ARCH & INTERACTIVE METRICS */}
          <ArchMetricsSection />

          {/* 3. FEATURED PROJECTS */}
          <FeaturedProjectsSection onSelectImage={setSelectedImage} />

          {/* 4. TECH STACK MARQUEE */}
          <TechStackSection />

          {/* 5. ABOUT ME / BIO & ACADEMIC BACKGROUND */}
          <AboutBioSection />

          {/* 6. PRACTICAL EXPERIENCE */}
          <ExperienceSection />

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
