import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ARCH_METRICS, PROFILE } from "../data/portfolioData.js";

// ============================================================
// METRIC COUNTER SPEED CONFIGURATION
// ============================================================
const METRIC_COUNT_DURATION_MS = 1500; // Total count-up duration in ms (e.g. 800 = fast, 2500 = slow)
const METRIC_COUNT_DELAY_MS = 520; // Delay in ms after cards fade in before counting starts

function parseMetricString(raw) {
  const stringVal = String(raw ?? "");
  const match = stringVal.match(/^([^\d.-]*)([\d.,]+)(.*)$/);
  if (!match) {
    return {
      isNumeric: false,
      stringVal,
      prefix: "",
      target: NaN,
      decimals: 0,
      hasCommas: false,
      suffix: "",
    };
  }
  const prefix = match[1];
  const rawNumberStr = match[2];
  const suffix = match[3];
  const hasCommas = rawNumberStr.includes(",");
  const decimalPart = rawNumberStr.split(".")[1];
  const decimals = decimalPart ? decimalPart.length : 0;
  const target = parseFloat(rawNumberStr.replace(/,/g, ""));

  return {
    isNumeric: !Number.isNaN(target),
    stringVal,
    prefix,
    target,
    decimals,
    hasCommas,
    suffix,
  };
}

function AnimatedMetricValue({ value, startCounting }) {
  const hasFinishedRef = useRef(false);
  const highestRenderedRef = useRef(1);

  const [displayValue, setDisplayValue] = useState(() => {
    const parsed = parseMetricString(value);
    if (!parsed.isNumeric) return parsed.stringVal;
    return `${parsed.prefix}1${parsed.suffix}`;
  });

  useEffect(() => {
    const parsed = parseMetricString(value);
    if (!parsed.isNumeric) {
      setDisplayValue(parsed.stringVal);
      return undefined;
    }

    if (!startCounting || hasFinishedRef.current) {
      return undefined;
    }

    let rafId = null;
    const startValue = 1;

    const delayTimeout = window.setTimeout(() => {
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / METRIC_COUNT_DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const rawCurrent = startValue + (parsed.target - startValue) * eased;

        const monotonicCurrent = Math.min(
          parsed.target,
          Math.max(highestRenderedRef.current, rawCurrent),
        );
        highestRenderedRef.current = monotonicCurrent;

        if (progress < 1) {
          const formattedNumber =
            parsed.decimals > 0
              ? monotonicCurrent.toFixed(parsed.decimals)
              : Math.round(monotonicCurrent).toString();

          const withCommas = parsed.hasCommas
            ? Number(formattedNumber).toLocaleString(undefined, {
                minimumFractionDigits: parsed.decimals,
                maximumFractionDigits: parsed.decimals,
              })
            : formattedNumber;

          setDisplayValue(`${parsed.prefix}${withCommas}${parsed.suffix}`);
          rafId = requestAnimationFrame(step);
        } else {
          hasFinishedRef.current = true;
          setDisplayValue(parsed.stringVal);
        }
      };

      rafId = requestAnimationFrame(step);
    }, METRIC_COUNT_DELAY_MS);

    return () => {
      window.clearTimeout(delayTimeout);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [startCounting, value]);

  return <span>{displayValue}</span>;
}

function GlassMetricCard({ metric, compact = false, startCounting = false }) {
  const cardRef = useRef(null);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const isPressed = useMotionValue(0);

  const springConfig = { stiffness: 320, damping: 22, mass: 0.6 };
  const smoothX = useSpring(normX, springConfig);
  const smoothY = useSpring(normY, springConfig);
  const smoothPress = useSpring(isPressed, springConfig);

  const rotateX = useTransform(smoothY, [-1, 1], [15, -15]);
  const rotateY = useTransform(smoothX, [-1, 1], [-15, 15]);
  const scale = useTransform(smoothPress, [0, 1], [1, 0.97]);

  const glareX = useTransform(smoothX, [-1, 1], ["15%", "85%"]);
  const glareY = useTransform(smoothY, [-1, 1], ["15%", "85%"]);

  const updateTiltFromClientCoords = (clientX, clientY) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;
    normX.set(Math.max(-1, Math.min(1, relX * 2 - 1)));
    normY.set(Math.max(-1, Math.min(1, relY * 2 - 1)));
  };

  const resetTilt = () => {
    normX.set(0);
    normY.set(0);
    isPressed.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerDown={(e) => {
        isPressed.set(1);
        updateTiltFromClientCoords(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        updateTiltFromClientCoords(e.clientX, e.clientY);
      }}
      onPointerUp={resetTilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      onTouchStart={(e) => {
        if (e.touches[0]) {
          isPressed.set(1);
          updateTiltFromClientCoords(
            e.touches[0].clientX,
            e.touches[0].clientY,
          );
        }
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updateTiltFromClientCoords(
            e.touches[0].clientX,
            e.touches[0].clientY,
          );
        }
      }}
      onTouchEnd={resetTilt}
      style={{
        transformPerspective: 680,
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
      }}
      className={`group relative cursor-pointer select-none overflow-hidden rounded-2xl border border-glass-border bg-glass shadow-lg backdrop-blur-md transition-shadow duration-300 hover:shadow-xl ${
        compact ? "p-3.5" : "p-5"
      }`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"
        style={{
          background: useTransform(
            [glareX, glareY],
            ([gx, gy]) =>
              `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.28) 0%, transparent 68%)`,
          ),
        }}
      />

      <div className="relative z-10">
        <div
          className={`font-serif font-normal tabular-nums tracking-tight text-ink ${
            compact ? "text-2xl sm:text-3xl" : "text-4xl lg:text-5xl"
          }`}
        >
          <AnimatedMetricValue
            value={metric.value}
            startCounting={startCounting}
          />
        </div>
        <div
          className={`mt-1 font-semibold uppercase tracking-[0.15em] text-ink ${
            compact ? "text-[9px]" : "text-[10px]"
          }`}
        >
          {metric.label}
        </div>
        {!compact && (
          <div className="mt-1 text-[11px] leading-snug text-ink-muted">
            {metric.sublabel}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ArchMetricsSection() {
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Latch once into arch geometry and start metric count-up permanently
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-18% 0px -18% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const topLeft = ARCH_METRICS[0];
  const topRight = ARCH_METRICS[1];
  const bottomLeft = ARCH_METRICS[2];
  const bottomRight = ARCH_METRICS[3];

  const archTransition = {
    duration: 0.85,
    delay: hasAnimated ? 0.1 : 0,
    ease: [0.22, 1, 0.36, 1],
  };

  const animatedArchGeometry = isMobile
    ? {
        width: "90vw",
        height: "52svh",
        y: "-15svh",
        borderTopLeftRadius: 175,
        borderTopRightRadius: 175,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
      }
    : {
        width: "375px",
        height: "510px",
        y: "0px",
        borderTopLeftRadius: 190,
        borderTopRightRadius: 190,
        borderBottomLeftRadius: 18,
        borderBottomRightRadius: 18,
      };

  const initialFullBleedGeometry = {
    width: "100vw",
    height: "100svh",
    y: "0px",
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[680px] w-full items-center justify-center overflow-hidden bg-cream"
    >
      {/* Desktop 4-Corner Interactive Glassmorphic Cards + SVG Elbow Lines */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={hasAnimated ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{
          duration: 0.55,
          delay: hasAnimated ? 0.72 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute inset-0 z-20 mx-auto hidden max-w-[1200px] md:block"
      >
        <div className="pointer-events-auto absolute left-8 top-[17%] w-[235px] lg:left-12">
          <GlassMetricCard metric={topLeft} startCounting={hasAnimated} />
        </div>

        <div className="pointer-events-auto absolute right-8 top-[19%] w-[235px] lg:right-12">
          <GlassMetricCard metric={topRight} startCounting={hasAnimated} />
        </div>

        <div className="pointer-events-auto absolute bottom-[16%] left-8 w-[235px] lg:left-12">
          <GlassMetricCard metric={bottomLeft} startCounting={hasAnimated} />
        </div>

        <div className="pointer-events-auto absolute bottom-[15%] right-8 w-[235px] lg:right-12">
          <GlassMetricCard metric={bottomRight} startCounting={hasAnimated} />
        </div>

        <svg
          viewBox="0 0 1200 760"
          className="pointer-events-none h-full w-full"
          fill="none"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M 412 255 L 350 195 L 285 195"
            stroke="var(--color-ash-mid)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={hasAnimated ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{
              duration: 0.5,
              delay: hasAnimated ? 0.6 : 0,
              ease: "easeOut",
            }}
          />
          <motion.path
            d="M 788 265 L 845 210 L 915 210"
            stroke="var(--color-ash-mid)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={hasAnimated ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{
              duration: 0.5,
              delay: hasAnimated ? 0.6 : 0,
              ease: "easeOut",
            }}
          />
          <motion.path
            d="M 412 510 L 355 565 L 285 565"
            stroke="var(--color-ash-mid)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={hasAnimated ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{
              duration: 0.5,
              delay: hasAnimated ? 0.6 : 0,
              ease: "easeOut",
            }}
          />
          <motion.path
            d="M 788 525 L 840 585 L 915 585"
            stroke="var(--color-ash-mid)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={hasAnimated ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{
              duration: 0.5,
              delay: hasAnimated ? 0.6 : 0,
              ease: "easeOut",
            }}
          />
        </svg>
      </motion.div>

      {/* Morphing Charcoal Ash Centerpiece (Full-Bleed <-> Architectural Arch) */}
      <motion.div
        initial={initialFullBleedGeometry}
        animate={hasAnimated ? animatedArchGeometry : initialFullBleedGeometry}
        transition={archTransition}
        style={{
          background:
            "linear-gradient(165deg, var(--color-ash-charcoal-soft) 0%, var(--color-ash-charcoal) 68%)",
          willChange: "transform, width, height, border-radius",
        }}
        className="relative z-10 flex flex-col items-center justify-center overflow-hidden px-6 pt-14 pb-6 text-center shadow-2xl sm:px-8 sm:pt-16 sm:pb-8"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            background:
              "radial-gradient(circle at 50% 25%, var(--color-ash-mid) 0%, transparent 65%)",
          }}
        />

        <motion.div
          initial={{ scale: 1.02 }}
          animate={hasAnimated ? { scale: 0.96 } : { scale: 1.02 }}
          transition={archTransition}
          className="relative z-10 mx-auto w-full max-w-[295px]"
        >
          <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-ink-light-muted sm:text-[10px] sm:tracking-[0.22em]">
            WEB DEVELOPER &amp; DESIGNER
          </p>
          <h2 className="mt-2 font-serif text-2xl font-normal leading-[1.12] text-ink-light sm:mt-3 sm:text-4xl">
            {PROFILE.archHeadline.split("\n").map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-2.5 text-[11px] leading-relaxed text-ink-light-muted sm:mt-3.5 sm:text-xs">
            {PROFILE.bio} Every layout, interaction, and line of code is built
            to turn visitors into lasting customers.
          </p>
        </motion.div>
      </motion.div>

      {/* Mobile 2x2 Glassmorphic Tilt Cards anchored smoothly at the bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={hasAnimated ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{
          duration: 0.55,
          delay: hasAnimated ? 0.65 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-x-4 bottom-6 z-20 mx-auto grid max-w-md grid-cols-2 gap-2.5 md:hidden"
      >
        {ARCH_METRICS.map((metric) => (
          <GlassMetricCard
            key={metric.id}
            metric={metric}
            compact
            startCounting={hasAnimated}
          />
        ))}
      </motion.div>
    </section>
  );
}
