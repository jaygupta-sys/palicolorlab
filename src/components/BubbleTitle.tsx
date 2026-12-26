"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";

interface BubbleTitleProps {
  text: string;
  gradientColors: [string, string];
}

// High-density rising bubbles distributed across the full width.
// Slow, graceful nonstop vertical rise from bottom (cy = 180) to top (cy = -25).
const RISING_BUBBLES = [
  { x: 16, r: 4.8, dur: 9.2, delay: 0.0 },
  { x: 34, r: 7.5, dur: 11.4, delay: -4.1 },
  { x: 52, r: 3.6, dur: 8.6, delay: -2.3 },
  { x: 70, r: 6.2, dur: 10.4, delay: -6.5 },
  { x: 88, r: 8.5, dur: 12.2, delay: -1.7 },
  { x: 106, r: 4.2, dur: 9.0, delay: -5.8 },
  { x: 124, r: 6.8, dur: 10.8, delay: -3.6 },
  { x: 142, r: 9.2, dur: 12.8, delay: -8.2 },
  { x: 160, r: 4.0, dur: 8.8, delay: -0.9 },
  { x: 178, r: 7.2, dur: 11.0, delay: -5.9 },
  { x: 196, r: 5.4, dur: 9.6, delay: -2.1 },
  { x: 214, r: 8.2, dur: 12.0, delay: -7.8 },
  { x: 232, r: 4.4, dur: 8.9, delay: -4.2 },
  { x: 250, r: 6.8, dur: 10.2, delay: -1.5 },
  { x: 268, r: 9.5, dur: 13.2, delay: -9.7 },
  { x: 286, r: 4.6, dur: 9.4, delay: -3.9 },
  { x: 304, r: 7.4, dur: 11.2, delay: -6.1 },
  { x: 322, r: 3.8, dur: 8.4, delay: -1.9 },
  { x: 340, r: 6.6, dur: 10.0, delay: -5.5 },
  { x: 358, r: 8.4, dur: 12.1, delay: -8.0 },
  { x: 376, r: 5.0, dur: 9.5, delay: -2.4 },
  { x: 394, r: 7.6, dur: 11.1, delay: -6.3 },
  { x: 412, r: 5.2, dur: 9.8, delay: -0.6 },
  { x: 430, r: 8.8, dur: 12.5, delay: -5.7 },
  { x: 448, r: 4.2, dur: 8.9, delay: -3.7 },
  { x: 466, r: 6.6, dur: 10.6, delay: -7.9 },
  { x: 484, r: 5.6, dur: 9.7, delay: -1.8 },
  { x: 502, r: 8.0, dur: 11.6, delay: -4.4 },
  { x: 520, r: 4.6, dur: 9.2, delay: -2.2 },
  { x: 538, r: 7.0, dur: 10.9, delay: -7.6 },
  { x: 556, r: 5.8, dur: 10.1, delay: -1.2 },
  { x: 574, r: 4.4, dur: 8.8, delay: -4.0 },
  // Second wave for continuous density
  { x: 26, r: 5.2, dur: 9.8, delay: -6.2 },
  { x: 96, r: 5.6, dur: 9.4, delay: -5.6 },
  { x: 168, r: 6.4, dur: 11.0, delay: -8.1 },
  { x: 240, r: 5.8, dur: 10.4, delay: -3.5 },
  { x: 312, r: 6.2, dur: 10.0, delay: -6.4 },
  { x: 384, r: 5.4, dur: 9.3, delay: -4.3 },
  { x: 456, r: 7.2, dur: 11.4, delay: -9.5 },
  { x: 528, r: 6.0, dur: 10.5, delay: -3.8 },
];

export function BubbleTitle({ text, gradientColors }: BubbleTitleProps) {
  const uid = useId().replace(/:/g, "");
  const maskId = `bubble-mask-${uid}`;
  const gradId = `title-grad-${uid}`;

  const isLong = text.length > 5;
  const viewBoxWidth = isLong ? 600 : 460;
  const fontSize = isLong ? 120 : 158;

  return (
    <div className="relative w-full max-w-[660px] select-none">
      <svg
        viewBox={`0 0 ${viewBoxWidth} 160`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={text}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradientColors[0]} />
            <stop offset="100%" stopColor={gradientColors[1]} />
          </linearGradient>

          <mask id={maskId}>
            <rect width={viewBoxWidth} height="168" fill="white" />
            {RISING_BUBBLES.filter((b) => b.x < viewBoxWidth - 6).map(
              (b, i) => (
                <motion.circle
                  key={i}
                  cx={b.x}
                  r={b.r}
                  fill="black"
                  initial={{ cy: 180 }}
                  animate={{ cy: -25 }}
                  transition={{
                    duration: b.dur,
                    repeat: Infinity,
                    ease: "linear",
                    delay: b.delay,
                  }}
                />
              )
            )}
          </mask>
        </defs>

        <text
          x="0"
          y="142"
          fill={`url(#${gradId})`}
          mask={`url(#${maskId})`}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: `${fontSize}px`,
            fontWeight: 900,
            letterSpacing: "-0.04em",
          }}
        >
          {text}
        </text>
      </svg>
    </div>
  );
}
