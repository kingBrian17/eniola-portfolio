import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Sparkles, User } from "lucide-react";
import { ABOUT_BIO, EDUCATION, PROFILE } from "../data/portfolioData.js";

// ============================================================
// MOBILE ABOUT PORTRAIT (Paste your image path below when ready)
// Example: const MOBILE_BIO_PORTRAIT_SRC = "/images/my-portrait.png";
// ============================================================
const MOBILE_BIO_PORTRAIT_SRC = "/public/images/bio-pic.jpg"; // <-- Update this path to your portrait image

export default function AboutBioSection() {
  const [logoError, setLogoError] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  const hasCustomPortrait = Boolean(MOBILE_BIO_PORTRAIT_SRC) && !portraitError;

  return (
    <section
      id="story"
      className="relative w-full border-t border-ash-line bg-cream py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline, Mobile Portrait, Story & Academic Background */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{ABOUT_BIO.eyebrow}</span>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.12] tracking-tight text-ink sm:text-5xl">
              {ABOUT_BIO.headlineLead}{" "}
              <span className="italic">{ABOUT_BIO.headlineAccent}</span>
            </h2>

            {/* Mobile-Only Portrait Frame */}
            <div className="mt-6 md:hidden">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-2xl border border-glass-border bg-glass shadow-lg">
                {hasCustomPortrait ? (
                  <img
                    src={MOBILE_BIO_PORTRAIT_SRC}
                    alt={PROFILE.fullName}
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-charcoal-soft/70 to-charcoal px-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--color-accent)]/40 bg-cream-card/80 text-[var(--color-accent)] shadow-inner">
                      <User className="h-9 w-9 stroke-[1.5]" />
                    </div>
                    <p className="mt-4 font-serif text-lg text-ink">
                      Portrait Placeholder
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                      Set{" "}
                      <code className="text-ink">MOBILE_BIO_PORTRAIT_SRC</code>{" "}
                      in <code className="text-ink">AboutBioSection.jsx</code>{" "}
                      to display your photo.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-4 text-xs leading-relaxed text-ink-muted sm:text-sm md:text-[15px]">
              {ABOUT_BIO.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Integrated Academic Background Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 rounded-2xl border border-glass-border bg-glass p-5 shadow-md backdrop-blur-md sm:p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--color-accent)]/70 bg-white p-1.5 shadow-sm sm:h-16 sm:w-16">
                    {!logoError ? (
                      <img
                        src={EDUCATION.logoSrc}
                        alt={`${EDUCATION.institution} official crest`}
                        onError={() => setLogoError(true)}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <GraduationCap className="h-7 w-7 text-charcoal" />
                    )}
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      <span>{EDUCATION.eyebrow}</span>
                    </div>
                    <h3 className="mt-1 font-serif text-2xl font-normal leading-tight text-ink sm:text-[26px]">
                      {EDUCATION.institution}
                    </h3>
                    <p className="mt-0.5 font-serif text-base italic text-[var(--color-accent)] sm:text-lg">
                      {EDUCATION.level} &mdash; {EDUCATION.degree}
                    </p>
                  </div>
                </div>

                <div className="inline-flex self-start rounded-full border border-glass-border bg-cream-card/80 px-3 py-1.5 text-[11px] font-medium text-ink sm:self-center">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-status" />
                    <span>{EDUCATION.status}</span>
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-ash-line/80 pt-4">
                {EDUCATION.highlights.map((coursework) => (
                  <span
                    key={coursework}
                    className="rounded-full border border-glass-border bg-charcoal px-3 py-1 text-[10px] font-semibold text-ink-light sm:text-[11px]"
                  >
                    {coursework}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: 3 Snapshot Pillars (Hidden on mobile, shown on tablet & desktop) */}
          <div className="hidden flex-col justify-center gap-4 md:flex lg:col-span-5">
            {ABOUT_BIO.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-glass-border bg-glass p-5 shadow-md backdrop-blur-md transition-shadow duration-300 hover:shadow-lg sm:p-6"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                  {pillar.label}
                </span>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-ink">
                  {pillar.value}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">{pillar.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
