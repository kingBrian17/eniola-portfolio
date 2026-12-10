import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { ABOUT_BIO, PROFILE } from "../data/portfolioData.js";

export default function AboutBioSection({ onNavigate }) {
  return (
    <section
      id="story"
      className="relative w-full border-t border-ash-line bg-cream py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline & First-Person Story */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{ABOUT_BIO.eyebrow}</span>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.12] tracking-tight text-ink sm:text-5xl">
              {ABOUT_BIO.headlineLead}{" "}
              <span className="italic text-accent-gradient">
                {ABOUT_BIO.headlineAccent}
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-xs leading-relaxed text-ink-muted sm:text-sm md:text-[15px]">
              {ABOUT_BIO.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Signature & Action Row */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-ash-line/80 pt-6">
              <div>
                <p className="font-serif text-lg font-medium text-ink">
                  {PROFILE.fullName}
                </p>
                <svg
                  viewBox="0 0 180 48"
                  className="mt-1 h-8 w-32 text-[var(--color-accent)]"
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
              </div>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                onClick={(e) => onNavigate(e, "#projects")}
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-xs font-semibold tracking-wide text-ink-light shadow-md transition-colors hover:bg-charcoal-soft"
              >
                <span>Explore Selected Works</span>
                <ArrowDownRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: 3 Snapshot Pillars */}
          <div className="flex flex-col justify-center gap-4 lg:col-span-5">
            {ABOUT_BIO.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.label}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-glass-border bg-glass p-6 shadow-md backdrop-blur-md transition-shadow duration-300 hover:shadow-lg"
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
