import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Rocket, Sparkles } from "lucide-react";

const WORK_STEPS = [
  {
    number: "01",
    phase: "DISCOVERY",
    title: "Align on goals & scope",
    description:
      "We clarify your objectives, audience, and user journeys upfront into a clear technical plan.",
    deliverable: "Blueprint",
    icon: Compass,
  },
  {
    number: "02",
    phase: "DESIGN",
    title: "Craft clean interfaces",
    description:
      "Responsive layouts with intentional typography and balanced spacing built for mobile and desktop.",
    deliverable: "UI System",
    icon: Layers,
  },
  {
    number: "03",
    phase: "ENGINEERING",
    title: "Build fast production code",
    description:
      "Clean React, Tailwind CSS, and fluid motion engineered for speed and low-end mobile devices.",
    deliverable: "Web App",
    icon: Sparkles,
  },
  {
    number: "04",
    phase: "LAUNCH",
    title: "Deploy, test & optimize",
    description:
      "Full mobile responsiveness, technical SEO, and speed checks before deploying live on Vercel.",
    deliverable: "Live & SEO",
    icon: Rocket,
  },
];

export default function NumberedShowcase() {
  return (
    <section
      id="process"
      className="relative w-full border-t border-ash-line bg-cream py-10 md:py-16"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        {/* Compact Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex flex-col justify-between gap-1.5 md:mb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)] sm:text-[11px]">
              PROCESS // CONCEPT TO LAUNCH
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
              How I <span className="italic">Work</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-ink-muted">
            Four focused stages for clear communication, predictable timelines,
            and clean execution.
          </p>
        </motion.div>

        {/* Compact Mobile Horizontal-Header Cards & 4-Column PC Row */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4 lg:gap-4">
          {WORK_STEPS.map((step, idx) => {
            const StepIcon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -2 }}
                className="group flex flex-col justify-between rounded-2xl border border-glass-border bg-glass p-3.5 shadow-sm backdrop-blur-md transition-shadow duration-300 hover:shadow-md sm:p-4"
              >
                <div>
                  {/* Single-Line Top Strip: Number, Phase, Outcome Pill & Icon */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="font-serif text-base font-semibold italic text-[var(--color-accent)]">
                        [{step.number}]
                      </span>
                      <span className="truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                        {step.phase}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="rounded-full border border-glass-border bg-cream-card/80 px-2 py-0.5 text-[9px] font-semibold text-ink">
                        {step.deliverable}
                      </span>
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-charcoal text-[var(--color-badge-icon)] transition-transform duration-300 group-hover:scale-105">
                        <StepIcon className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-2 font-serif text-base font-normal leading-snug text-ink sm:text-lg">
                    {step.title}
                  </h3>

                  <p className="mt-1 text-[11px] leading-relaxed text-ink-muted sm:text-xs">
                    {step.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
