import React, { useEffect, useRef } from "react";
import { animate, MotionConfig, useMotionValue } from "framer-motion";

// =========================================================================
// ADJUST WAVE POUR SPEEDS
// Desktop/Tablet: vertical px/s | Mobile: horizontal sweep duration (seconds)
// =========================================================================
const WAVE_SPEED_PX_PER_SEC = 650;
const MOBILE_HORIZONTAL_DURATION = 1.45;

export default function ThemeWaveOverlay({
  waveId,
  targetTheme,
  originX,
  zIndex = 30,
  docHeight,
  onComplete,
  children,
}) {
  const clipPathRef = useRef(null);
  const crestGroupRef = useRef(null);
  const progress = useMotionValue(0);
  const clipId = `theme-water-clip-${waveId}`;

  useEffect(() => {
    const totalHeight = Math.max(docHeight || 4000, window.innerHeight);
    const isMobile = window.innerWidth < 768;

    const buildWaveGeometry = (p) => {
      const w = window.innerWidth;

      if (isMobile) {
        // MOBILE: Horizontal wavy fill from the switch (originX) to the left edge
        const startX = typeof originX === "number" ? originX : w - 96;
        const endX = -50;
        const currentX = startX + (endX - startX) * p;
        // Expand quickly from the switch to the right screen edge so nav links immerse immediately
        const rightX = Math.min(w + 20, startX + p * (w - startX + 40) * 5);
        const phase = p * Math.PI * 10;

        const segmentHeight = 44;
        const segments = Math.max(16, Math.ceil(totalHeight / segmentHeight));
        const points = [];

        for (let i = 0; i <= segments; i++) {
          const ratio = i / segments;
          const y = ratio * totalHeight;
          const primaryWave = Math.sin((y / 130) * Math.PI + phase) * 18;
          const secondaryRipple =
            Math.cos((y / 70) * Math.PI - phase * 1.35) * 7;
          points.push({ x: currentX + primaryWave + secondaryRipple, y });
        }

        // Right-to-left horizontal water polygon clip path
        let clipD = `M ${rightX.toFixed(1)} 0 L ${rightX.toFixed(1)} ${totalHeight}`;
        for (let i = points.length - 1; i >= 0; i--) {
          clipD += ` L ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)}`;
        }
        clipD += " Z";

        if (clipPathRef.current) {
          clipPathRef.current.setAttribute("d", clipD);
        }

        // Vertical luminous crest ribbon riding the leftward-moving wave front
        if (crestGroupRef.current) {
          let ribbonD = `M ${(points[0].x - 8).toFixed(1)} ${points[0].y.toFixed(1)}`;
          for (let i = 1; i < points.length; i++) {
            ribbonD += ` L ${(points[i].x - 8).toFixed(1)} ${points[i].y.toFixed(1)}`;
          }
          for (let i = points.length - 1; i >= 0; i--) {
            ribbonD += ` L ${(points[i].x + 28).toFixed(1)} ${points[i].y.toFixed(1)}`;
          }
          ribbonD += " Z";
          crestGroupRef.current.setAttribute("d", ribbonD);
        }
        return;
      }

      // DESKTOP & TABLET: Vertical top-down wavy water fill
      const startY = -90;
      const endY = totalHeight + 130;
      const currentY = startY + (endY - startY) * p;
      const phase = p * Math.PI * 16;

      const segments = 24;
      const points = [];
      for (let i = 0; i <= segments; i++) {
        const ratio = i / segments;
        const x = ratio * w;
        const primaryWave = Math.sin(ratio * Math.PI * 3 + phase) * 24;
        const secondaryRipple =
          Math.cos(ratio * Math.PI * 5.5 - phase * 1.35) * 10;
        points.push({ x, y: currentY + primaryWave + secondaryRipple });
      }

      let clipD = `M 0 0 L ${w} 0 L ${w} ${points[points.length - 1].y.toFixed(1)}`;
      for (let i = points.length - 1; i >= 0; i--) {
        clipD += ` L ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)}`;
      }
      clipD += " Z";

      if (clipPathRef.current) {
        clipPathRef.current.setAttribute("d", clipD);
      }

      if (crestGroupRef.current) {
        let ribbonD = `M ${points[0].x.toFixed(1)} ${(points[0].y - 36).toFixed(1)}`;
        for (let i = 1; i < points.length; i++) {
          ribbonD += ` L ${points[i].x.toFixed(1)} ${(points[i].y - 36).toFixed(1)}`;
        }
        for (let i = points.length - 1; i >= 0; i--) {
          ribbonD += ` L ${points[i].x.toFixed(1)} ${(points[i].y + 8).toFixed(1)}`;
        }
        ribbonD += " Z";
        crestGroupRef.current.setAttribute("d", ribbonD);
      }
    };

    buildWaveGeometry(0);
    const unsubscribe = progress.on("change", buildWaveGeometry);

    const duration = isMobile
      ? MOBILE_HORIZONTAL_DURATION
      : Math.max(4.5, totalHeight / WAVE_SPEED_PX_PER_SEC);

    const controls = animate(progress, 1, {
      duration,
      ease: isMobile ? [0.25, 0.85, 0.35, 1] : "linear",
      onComplete: () => onComplete?.(waveId),
    });

    return () => {
      unsubscribe();
      controls.stop();
    };
  }, [waveId, targetTheme, originX, docHeight, onComplete, progress]);

  return (
    <>
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none fixed left-0 top-0 overflow-hidden"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path ref={clipPathRef} d="M 0 0 L 0 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Clipped Incoming Theme Layer */}
      <MotionConfig reducedMotion="always">
        <div
          data-theme={targetTheme}
          data-wave-mirror="true"
          aria-hidden="true"
          style={{
            zIndex,
            clipPath: `url(#${clipId})`,
            WebkitClipPath: `url(#${clipId})`,
          }}
          className="pointer-events-none absolute inset-0 overflow-hidden bg-cream text-ink select-none"
        >
          {children}
        </div>
      </MotionConfig>

      {/* Luminous Wavy Water Crest Riding the Leading Edge */}
      <svg
        aria-hidden="true"
        data-theme={targetTheme}
        style={{ zIndex: zIndex + 1 }}
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path ref={crestGroupRef} d="M 0 0 Z" fill="var(--wave-crest)" />
      </svg>
    </>
  );
}
