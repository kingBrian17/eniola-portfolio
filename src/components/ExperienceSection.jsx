import React from "react";
import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCE } from "../data/portfolioData.js";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full border-t border-ash-line bg-cream py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              <Briefcase className="h-3.5 w-3.5" />
              <span>INDUSTRY &amp; TECHNICAL EXPERIENCE</span>
            </div>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
              Practical{" "}
              <span className="italic text-accent-gradient">Experience</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
            Real-world enterprise software troubleshooting and IT operations
            experience in high-availability banking environments.
          </p>
        </motion.div>

        <div className="space-y-6">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-3xl border border-glass-border bg-glass p-6 shadow-md backdrop-blur-md sm:p-9"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-ash-line/80 pb-6 md:flex-row md:items-center">
                <div className="flex items-start gap-4 sm:gap-5">
                  <span className="mt-1 font-serif text-lg font-semibold italic text-[var(--color-accent)] sm:text-xl">
                    [{item.index}]
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[var(--color-accent)] sm:text-sm">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-medium">
                  <span className="rounded-full border border-glass-border bg-cream-card/70 px-3.5 py-1.5 text-ink">
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-glass-border bg-cream-card/70 px-3.5 py-1.5 text-ink-muted">
                    <MapPin className="h-3 w-3 text-[var(--color-accent)]" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-5">
                  <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {item.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-glass-border bg-cream-card/70 px-3 py-1 text-[10px] font-semibold text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="space-y-3 lg:col-span-7">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
