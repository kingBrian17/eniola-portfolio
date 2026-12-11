import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, Plus } from "lucide-react";
import { FEATURED_PROJECTS } from "../data/portfolioData.js";

const PROJECT_FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" fill="none"><rect width="640" height="400" fill="#1E2022"/><text x="320" y="205" text-anchor="middle" fill="#FAF9F6" font-family="sans-serif" font-size="16">Project Screenshot</text></svg>`,
  );

export default function FeaturedProjectsSection({ onSelectImage }) {
  const [openId, setOpenId] = useState(FEATURED_PROJECTS[0].id);

  const toggleProject = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="relative w-full border-t border-ash-line bg-cream py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              SELECTED WORKS // TAP ANY PROJECT TO EXPAND
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
              Featured <span className="italic">Projects</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
            Production web applications, storefronts, and digital products
            engineered for speed, clarity, and real user impact.
          </p>
        </motion.div>

        <div className="space-y-4">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isOpen = openId === project.id;
            const isInProgress =
              project.status === "In Progress" ||
              project.year?.toLowerCase() === "in progress";
            const isLiveUrl = project.liveUrl?.startsWith("http");

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`overflow-hidden rounded-2xl border bg-glass shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-lg ${
                  isOpen
                    ? "border-[var(--color-accent)]/50"
                    : "border-glass-border"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors sm:px-8 sm:py-6"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-serif text-lg font-semibold italic text-[var(--color-accent)] sm:text-xl">
                      [{project.index}]
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                          {project.title}
                        </h3>
                        {isInProgress && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent)]/40 bg-cream-card/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-accent)]" />
                            <span>In Progress</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] font-medium text-ink-muted sm:text-xs">
                        {project.role}
                        {!isInProgress && project.year && (
                          <>
                            {" "}
                            &bull;{" "}
                            <span className="text-[var(--color-accent)]">
                              {project.year}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Constant active pill color + animated rotating '+' icon */}
                  <motion.span
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--color-badge-icon)]/45 bg-charcoal px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-badge-icon)] shadow-sm transition-colors hover:bg-charcoal-soft"
                  >
                    <span className="hidden sm:inline">
                      {isOpen ? "Collapse" : "Tap to expand"}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center justify-center"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </motion.span>
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        transition: {
                          height: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.3, delay: 0.08 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.32, ease: [0.32, 0.72, 0, 1] },
                          opacity: { duration: 0.18 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 border-t border-ash-line/80 px-5 pb-7 pt-6 sm:px-8 md:grid-cols-12 md:gap-8">
                        <div className="md:col-span-5">
                          <button
                            type="button"
                            onClick={(e) => {
                              const rect =
                                e.currentTarget.getBoundingClientRect();
                              onSelectImage({
                                id: project.id,
                                title: project.title,
                                category: project.role,
                                description: project.summary,
                                image: project.image,
                                originRect: {
                                  top: rect.top,
                                  left: rect.left,
                                  width: rect.width,
                                  height: rect.height,
                                },
                              });
                            }}
                            className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-glass-border bg-ash shadow-md"
                          >
                            <img
                              src={project.image}
                              alt={project.title}
                              onError={(e) => {
                                if (
                                  e.currentTarget.src !== PROJECT_FALLBACK_SVG
                                ) {
                                  e.currentTarget.src = PROJECT_FALLBACK_SVG;
                                }
                              }}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-charcoal/95 px-3 py-1 text-[10px] font-medium text-[var(--color-badge-icon)] backdrop-blur-md">
                              <span>Zoom Preview</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </span>
                          </button>
                        </div>

                        <div className="flex flex-col justify-between md:col-span-7">
                          <div>
                            <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                              {project.summary}
                            </p>

                            <ul className="mt-4 space-y-1.5 text-xs text-ink">
                              {project.highlights.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ash-line/60 pt-4">
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-[var(--color-accent)]/30 bg-cream-card/70 px-3 py-1 text-[10px] font-semibold text-ink"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            {isInProgress || !isLiveUrl ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent)]/40 bg-charcoal px-4 py-2 text-[11px] font-semibold text-[var(--color-badge-icon)] shadow-sm">
                                <Clock className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                                <span>In Progress</span>
                              </span>
                            ) : (
                              <motion.a
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-[11px] font-semibold text-[var(--color-badge-icon)] shadow-sm transition-colors hover:bg-charcoal-soft"
                              >
                                <span>Visit Live Site</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </motion.a>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
