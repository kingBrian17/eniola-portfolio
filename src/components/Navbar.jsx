import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Moon, Sun } from "lucide-react";
import { PROFILE } from "../data/portfolioData.js";

const NAV_LINKS = [
  { label: "Works", href: "#projects" },
  { label: "About", href: "#story" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#capabilities" },
];

export default function Navbar({ onNavigate, theme, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const isAshTheme = theme === "ash";

  useEffect(() => {
    let ticking = false;
    let rafId = 0;

    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 14 : y > 26));
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        rafId = window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 isolate px-3 pt-3 sm:px-6 md:px-10 md:pt-5">
      <div className="relative mx-auto max-w-[1380px] px-4 py-2.5 sm:px-6">
        {/* Stable Glassmorphic Tray */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-2xl border border-glass-border bg-glass shadow-lg backdrop-blur-md transition-opacity duration-300 ease-out ${
            isScrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Foreground Content Layer */}
        <div className="relative z-10">
          {/* Primary Top Row */}
          <div className="flex items-center justify-between gap-4 md:grid md:grid-cols-[auto_1fr_auto]">
            {/* Zone 1: Brand Lockup */}
            <a
              href="#top"
              onClick={(e) => onNavigate(e, "#top")}
              className="group inline-flex flex-col rounded-lg text-left"
            >
              <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
                HI, I&apos;M
              </span>
              <span className="mt-0.5 font-serif text-[23px] font-medium leading-none tracking-tight text-ink transition-opacity group-hover:opacity-85 sm:text-[27px]">
                {PROFILE.brandMark}
              </span>
            </a>

            {/* Zone 2: Optically Centered Live Status Pill (Desktop) */}
            <div className="hidden justify-center lg:flex">
              <div className="inline-flex items-center gap-3 rounded-full border border-glass-border bg-glass px-4 py-1.5 text-[11px] text-ink-muted shadow-sm backdrop-blur-md">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
                  </span>
                  <span className="font-medium text-ink">Available</span>
                </span>

                <span className="h-3 w-[1px] bg-ash-line" aria-hidden="true" />

                <motion.span
                  whileTap={{ scale: 0.9 }}
                  className="inline-flex cursor-default items-center gap-1"
                >
                  <MapPin className="h-3 w-3 text-[var(--color-accent)]" />
                  <span>Ibadan, NG</span>
                </motion.span>
              </div>
            </div>

            {/* Zone 3: Navigation Links, Theme Switch & CTA */}
            <div className="flex items-center justify-end gap-2.5 sm:gap-5">
              <nav aria-label="Primary Navigation" className="hidden md:block">
                <ul className="flex items-center gap-6 text-xs font-medium text-ink-muted">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => onNavigate(e, link.href)}
                        className="group relative rounded py-1 transition-colors hover:text-ink"
                      >
                        <span>{link.label}</span>
                        <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[var(--color-accent)] transition-transform duration-300 group-hover:scale-x-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Swapped Theme Toggle Switch: Ash Grey (Left) <-> Burlywood (Right) */}
              <motion.button
                type="button"
                onClick={(e) => onToggleTheme(e)}
                whileTap={{ scale: 0.92 }}
                role="switch"
                aria-checked={!isAshTheme}
                aria-label={`Switch to ${isAshTheme ? "Burlywood" : "Ash Grey"} theme`}
                className="relative inline-flex h-8 w-[60px] shrink-0 items-center justify-between rounded-full border border-glass-border bg-glass p-1 shadow-sm backdrop-blur-md transition-colors duration-300"
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 34 }}
                  className={`pointer-events-none absolute top-1 h-6 w-6 rounded-full bg-charcoal shadow-sm ${
                    isAshTheme ? "left-1" : "right-1"
                  }`}
                />

                <motion.span
                  animate={{
                    rotate: isAshTheme ? 0 : -20,
                    scale: isAshTheme ? 1 : 0.9,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className="relative z-10 flex h-6 w-6 items-center justify-center"
                >
                  <Moon
                    className={`h-3.5 w-3.5 transition-colors duration-200 ${
                      isAshTheme ? "text-[var(--color-badge-icon)]" : "text-ink"
                    }`}
                  />
                </motion.span>

                <motion.span
                  animate={{
                    rotate: !isAshTheme ? 0 : 25,
                    scale: !isAshTheme ? 1 : 0.9,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className="relative z-10 flex h-6 w-6 items-center justify-center"
                >
                  <Sun
                    className={`h-3.5 w-3.5 transition-colors duration-200 ${
                      !isAshTheme
                        ? "text-[var(--color-badge-icon)]"
                        : "text-ink"
                    }`}
                  />
                </motion.span>
              </motion.button>

              {/* Primary Contact CTA Pill */}
              <motion.a
                href="#contact"
                onClick={(e) => onNavigate(e, "#contact")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3.5 py-2 text-[11px] font-semibold tracking-wide text-ink-light shadow-sm transition-colors hover:bg-charcoal-soft sm:px-4"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </div>

          {/* Ergonomic Mobile Horizontal Nav Rail (< 768px) */}
          <nav
            aria-label="Mobile Navigation"
            className={`mt-2.5 flex items-center justify-between border-t pt-2 transition-colors duration-300 md:hidden ${
              isScrolled ? "border-ash-line/70" : "border-ash-line/35"
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => onNavigate(e, link.href)}
                className="rounded-lg px-2 py-1 text-[11px] font-medium text-ink-muted transition-colors active:bg-glass active:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
