import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
} from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { TECH_STACK } from "../data/portfolioData.js";

const ICON_MAP = {
  code: Code2,
  palette: Palette,
  terminal: Terminal,
  cpu: Cpu,
  sparkles: Sparkles,
  smartphone: Smartphone,
  database: Database,
  server: Server,
  globe: Globe,
  git: GitBranch,
  layout: Layout,
  layers: Layers,
};

function TechCard({ item, stacked = false, index = 0 }) {
  const IconComponent = ICON_MAP[item.icon] || Code2;

  const cardInner = (
    <>
      <motion.div
        whileHover={{ rotate: -8, scale: 1.12 }}
        whileTap={{ rotate: 12, scale: 0.86 }}
        transition={{ type: "spring", stiffness: 420, damping: 18 }}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-charcoal text-[var(--color-badge-icon)] shadow-sm"
      >
        <IconComponent className="h-4 w-4" />
      </motion.div>
      <div className="min-w-0">
        <div className="truncate text-xs font-semibold text-ink sm:text-sm">
          {item.name}
        </div>
        <div className="truncate text-[10px] font-semibold text-[var(--color-accent)]">
          {item.category}
        </div>
      </div>
    </>
  );

  if (stacked) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -30, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 26,
          mass: 0.85,
          delay: index * 0.04,
        }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.97 }}
        className="group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-glass-border bg-glass px-4 py-3.5 shadow-sm backdrop-blur-md transition-shadow duration-300 hover:border-[var(--color-accent)]/60 hover:shadow-md"
      >
        {cardInner}
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className="group mx-2 flex shrink-0 cursor-pointer items-center gap-3.5 rounded-2xl border border-glass-border bg-glass px-4 py-3.5 shadow-sm backdrop-blur-md transition-shadow duration-300 hover:border-[var(--color-accent)]/60 hover:shadow-md"
    >
      {cardInner}
    </motion.div>
  );
}

function SeamlessMarqueeRow({
  items,
  direction = "left",
  isPaused,
  speed = 2.4,
}) {
  const x = useMotionValue(direction === "left" ? "0%" : "-50%");
  const progressRef = useRef(direction === "left" ? 0 : 50);

  useAnimationFrame((_, delta) => {
    if (isPaused) return;

    // Clamped delta prevents jumps if the user switches browser tabs
    const safeDelta = Math.min(delta, 50) / 1000;

    if (direction === "left") {
      progressRef.current += speed * safeDelta;
      if (progressRef.current >= 50) {
        progressRef.current -= 50;
      }
    } else {
      progressRef.current -= speed * safeDelta;
      if (progressRef.current <= 0) {
        progressRef.current += 50;
      }
    }

    x.set(`-${progressRef.current}%`);
  });

  return (
    <div className="overflow-hidden">
      <motion.div style={{ x }} className="flex w-max will-change-transform">
        {[...items, ...items].map((item, idx) => (
          <TechCard key={`${direction}-${item.name}-${idx}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

export default function TechStackSection() {
  const [isStacked, setIsStacked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchPaused, setIsTouchPaused] = useState(false);

  const topRow = TECH_STACK.slice(0, 6);
  const bottomRow = TECH_STACK.slice(6);
  const isPaused = isHovered || isTouchPaused;

  return (
    <section
      id="stack"
      className="relative isolate w-full overflow-hidden border-t border-ash-line bg-cream py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              TECH STACK // CORE REGISTER
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
              Tools &amp; <span className="italic">Technologies</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-ink-muted">
              {isStacked
                ? "All tools neatly stacked"
                : "Hover or hold any card to pause"}
            </span>

            <motion.button
              type="button"
              onClick={() => setIsStacked((prev) => !prev)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              aria-pressed={isStacked}
              className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-charcoal px-4 py-2 text-[11px] font-semibold tracking-wide text-[var(--color-badge-icon)] shadow-sm transition-colors hover:bg-charcoal-soft"
            >
              <motion.span
                key={isStacked ? "marquee-icon" : "stack-icon"}
                initial={{ rotate: -25, scale: 0.75 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
                className="flex items-center justify-center"
              >
                {isStacked ? (
                  <Sparkles className="h-3.5 w-3.5" />
                ) : (
                  <Layers className="h-3.5 w-3.5" />
                )}
              </motion.span>
              <span>{isStacked ? "Auto-Scroll Marquee" : "Stack as List"}</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {isStacked ? (
          <motion.div
            key="stacked-bricks"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TECH_STACK.map((item, idx) => (
                <TechCard
                  key={`stacked-${item.name}`}
                  item={item}
                  stacked
                  index={idx}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="scrolling-marquee"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onPointerDown={() => setIsTouchPaused(true)}
            onPointerUp={() => setIsTouchPaused(false)}
            onPointerCancel={() => setIsTouchPaused(false)}
            onPointerLeave={() => setIsTouchPaused(false)}
            style={{ contain: "layout paint" }}
            className="relative space-y-4 transform-gpu"
          >
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24"
              style={{
                background:
                  "linear-gradient(to right, var(--color-cream-bg), transparent)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24"
              style={{
                background:
                  "linear-gradient(to left, var(--color-cream-bg), transparent)",
              }}
            />

            <SeamlessMarqueeRow
              items={topRow}
              direction="left"
              isPaused={isPaused}
              speed={2.4}
            />

            <SeamlessMarqueeRow
              items={bottomRow}
              direction="right"
              isPaused={isPaused}
              speed={2.2}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
