import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "../data/portfolioData.js";

const containerVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function EducationSection() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="education"
      className="relative w-full border-t border-ash-line bg-cream py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-glass-border bg-glass p-7 shadow-lg backdrop-blur-md sm:p-10 md:grid-cols-12 md:gap-12 md:p-12"
        >
          {/* Left Column: Redeemer's University Crest + Institution & Level */}
          <div className="md:col-span-5">
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3.5"
            >
              <motion.div
                whileHover={{ rotate: 6, scale: 1.05 }}
                whileTap={{ scale: 0.93, rotate: -6 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
                className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-[var(--color-accent)]/70 bg-white p-1.5 shadow-md sm:h-20 sm:w-20"
              >
                {!logoError ? (
                  <img
                    src={EDUCATION.logoSrc}
                    alt={`${EDUCATION.institution} official crest`}
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <GraduationCap className="h-8 w-8 text-charcoal" />
                )}
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-glass-border bg-charcoal px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-badge-icon)] shadow-sm"
              >
                <motion.span
                  whileTap={{ rotate: -18, scale: 1.2 }}
                  className="flex items-center justify-center"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                </motion.span>
                <span>{EDUCATION.eyebrow}</span>
              </motion.div>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="mt-5 font-serif text-3xl font-normal leading-tight text-ink sm:text-4xl lg:text-[42px]"
            >
              {EDUCATION.institution}
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-2 font-serif text-xl italic text-[var(--color-accent)] sm:text-2xl"
            >
              {EDUCATION.level} &mdash; {EDUCATION.degree}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-ink"
            >
              <span className="h-2 w-2 rounded-full bg-status" />
              <span>{EDUCATION.status}</span>
            </motion.div>
          </div>

          {/* Right Column: Narrative & Core Focus Areas */}
          <div className="border-t border-ash-line pt-6 md:col-span-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <motion.p
              variants={itemVariants}
              className="text-xs leading-relaxed text-ink-muted sm:text-sm md:text-[15px]"
            >
              {EDUCATION.summary}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap gap-2.5"
            >
              {EDUCATION.highlights.map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-default rounded-full border border-glass-border bg-charcoal px-4 py-1.5 text-[11px] font-semibold text-[var(--color-badge-icon)] shadow-sm"
                >
                  {item}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
