import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { CAPABILITIES_FAQ } from "../data/portfolioData.js";

export default function CapabilitiesSection({ onPrefillInquiry }) {
  const [activeId, setActiveId] = useState(CAPABILITIES_FAQ[0].id);

  const toggleItem = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="capabilities"
      className="relative w-full border-t border-ash-line bg-cream py-11 sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 sm:mb-10 md:mb-14"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            COMMON INQUIRIES &amp; CAPABILITIES
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-ink sm:mt-2 sm:text-4xl md:text-5xl">
            How I Can <span className="italic">Help You</span>
          </h2>
          <p className="mt-2 max-w-xl text-xs leading-relaxed text-ink-muted sm:mt-3 sm:text-sm">
            Real-world digital solutions for founders, growing businesses, and
            creative teams.
          </p>
        </motion.div>

        <div className="divide-y divide-ash-line border-y border-ash-line">
          {CAPABILITIES_FAQ.map((item, idx) => {
            const isOpen = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-3 py-3.5 text-left sm:gap-5 sm:py-5 md:py-6"
                >
                  <div className="flex items-baseline gap-3 sm:gap-7">
                    <span className="font-serif text-sm font-semibold italic text-[var(--color-accent)] sm:text-lg">
                      [{item.number}]
                    </span>
                    <span className="font-serif text-lg font-normal leading-snug text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl md:text-[28px]">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border shadow-sm backdrop-blur-md transition-colors sm:h-10 sm:w-10 ${
                      isOpen
                        ? "border-white/40 bg-charcoal text-ink-light"
                        : "border-glass-border bg-glass text-ink group-hover:bg-charcoal group-hover:text-ink-light"
                    }`}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        transition: {
                          height: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.22, delay: 0.05 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.24, ease: [0.32, 0.72, 0, 1] },
                          opacity: { duration: 0.14 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 pl-8 pr-1 sm:pb-6 sm:pl-14 sm:pr-12">
                        <p className="max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-sm">
                          {item.answer}
                        </p>

                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() =>
                            onPrefillInquiry(
                              item.prefillSubject,
                              item.prefillMessage,
                            )
                          }
                          className="mt-3 inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-[11px] font-semibold tracking-wide text-ink-light shadow-sm transition-colors hover:bg-charcoal-soft sm:mt-4"
                        >
                          <span>Inquire about this</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </motion.button>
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
