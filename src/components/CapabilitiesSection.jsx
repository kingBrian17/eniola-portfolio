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
      className="relative w-full border-t border-ash-line bg-cream py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            COMMON INQUIRIES &amp; CAPABILITIES
          </p>
          <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            How I Can{" "}
            <span className="italic text-accent-gradient">Help You</span>
          </h2>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-ink-muted sm:text-sm">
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
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start justify-between gap-5 py-6 text-left sm:items-center sm:py-7"
                >
                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <span className="font-serif text-base font-semibold italic text-[var(--color-accent)] sm:text-lg">
                      [{item.number}]
                    </span>
                    <span className="font-serif text-xl font-normal leading-snug text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl md:text-[28px]">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border shadow-sm backdrop-blur-md transition-colors sm:mt-0 sm:h-10 sm:w-10 ${
                      isOpen
                        ? "border-white/40 bg-charcoal text-ink-light"
                        : "border-glass-border bg-glass text-ink group-hover:bg-charcoal group-hover:text-ink-light"
                    }`}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Plus className="h-4 w-4" />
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
                          height: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.25, delay: 0.06 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.28, ease: [0.32, 0.72, 0, 1] },
                          opacity: { duration: 0.15 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 pl-9 pr-2 sm:pl-14 sm:pr-12">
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
                          className="mt-4 inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-[11px] font-semibold tracking-wide text-ink-light shadow-sm transition-colors hover:bg-charcoal-soft"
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
