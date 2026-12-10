import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Rocket, Sparkles } from "lucide-react";

const WORK_STEPS = [
  {
    number: "01",
    phase: "DISCOVERY & STRATEGY",
    title: "Align on goals, users & scope",
    description:
      "We clarify your business objectives, target audience, and key user journeys upfront—translating rough ideas into a clear sitemap and technical plan.",
    deliverable: "Scope & Architecture Blueprint",
    icon: Compass,
  },
  {
    number: "02",
    phase: "UI/UX & VISUAL DIRECTION",
    title: "Design clean, high-converting interfaces",
    description:
      "I craft responsive layouts with intentional typography, balanced spacing, and interactive prototypes tailored to feel effortless on both mobile and desktop.",
    deliverable: "Interactive Figma / UI System",
    icon: Layers,
  },
  {
    number: "03",
    phase: "FULL-STACK ENGINEERING",
    title: "Build fast, accessible production code",
    description:
      "Every component is engineered with clean React, Tailwind CSS, and fluid motion—optimized for low-end mobile devices, fast load times, and clean maintainability.",
    deliverable: "Production Web Application",
    icon: Sparkles,
  },
  {
    number: "04",
    phase: "LAUNCH & OPTIMIZATION",
    title: "Deploy, test & refine for real traffic",
    description:
      "Before going live, I audit mobile responsiveness, technical SEO metadata, and real-world speed—then deploy seamlessly to Vercel with post-launch support.",
    deliverable: "Live Deployment & SEO Setup",
    icon: Rocket,
  },
];

export default function NumberedShowcase() {
  return (
    <section
      id="process"
      className="relative w-full border-t border-ash-line bg-cream py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              PROCESS // FROM CONCEPT TO LAUNCH
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
              How I <span className="italic text-accent-gradient">Work</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
            A structured four-stage workflow designed to keep communication
            transparent, timelines predictable, and quality uncompromising.
          </p>
        </motion.div>

        {/* 2x2 Theme-Harmonized Process Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {WORK_STEPS.map((step, idx) => {
            const StepIcon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between rounded-3xl border border-glass-border bg-glass p-6 shadow-md backdrop-blur-md transition-shadow duration-300 hover:shadow-lg sm:p-8"
              >
                <div>
                  {/* Top Row: Step Number & Contrasting Icon Badge */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-serif text-2xl font-semibold italic text-[var(--color-accent)] sm:text-3xl">
                      [{step.number}]
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-charcoal text-[var(--color-badge-icon)] shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <StepIcon className="h-5 w-5" />
                    </div>
                  </div>

                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    {step.phase}
                  </p>

                  <h3 className="mt-1.5 font-serif text-2xl font-normal leading-snug text-ink sm:text-[28px]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Deliverable Tag */}
                <div className="mt-6 flex items-center justify-between border-t border-ash-line/80 pt-4 text-[11px]">
                  <span className="font-medium text-ink-muted">Outcome</span>
                  <span className="rounded-full border border-glass-border bg-cream-card/80 px-3 py-1 font-semibold text-ink">
                    {step.deliverable}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
