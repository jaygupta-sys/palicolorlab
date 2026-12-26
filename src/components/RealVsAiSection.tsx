"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { Check, MoveHorizontal, X } from "lucide-react";

interface ComparisonSample {
  id: string;
  label: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

const COMPARISON_SAMPLES: ComparisonSample[] = [
  {
    id: "bridal-jewelry",
    label: "Bridal Jewelry & Detail",
    src: "/Gallery _ Pali Color Lab/imgi_12_a (11).jpg",
    alt: "Bridal jewelry and mehndi detail by Pali Color Lab",
    objectPosition: "object-[50%_30%]",
  },
  {
    id: "heritage-wedding",
    label: "Wedding Portrait",
    src: "/Gallery _ Pali Color Lab/imgi_11_a (10).jpg",
    alt: "Sikh wedding couple portrait by Pali Color Lab",
    objectPosition: "object-center",
  },
  {
    id: "coastal-editorial",
    label: "Pre-Wedding Editorial",
    src: "/Gallery _ Pali Color Lab/imgi_5_a (4).jpg",
    alt: "Coastal pre-wedding editorial by Pali Color Lab",
    objectPosition: "object-center",
  },
];

const COMPARISON_ROWS = [
  {
    num: "01",
    ai: "Synthetic skin & warped details",
    real: "Every expression & heirloom detail, sharp",
  },
  {
    num: "02",
    ai: "Plastic, waxy lighting & textures",
    real: "True gold, fabric, and natural light",
  },
  {
    num: "03",
    ai: "Colours drift from real life",
    real: "True-tone colour calibrated in our lab",
  },
  {
    num: "04",
    ai: "Generic, artificial templates",
    real: "Authentic moments & real emotion",
  },
  {
    num: "05",
    ai: "Looks like everyone else's feed",
    real: "A timeless story that is yours alone",
  },
];

export function RealVsAiSection() {
  const [selectedSampleIdx, setSelectedSampleIdx] = useState(0);
  const [sliderPct, setSliderPct] = useState(46);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeSample = COMPARISON_SAMPLES[selectedSampleIdx];

  const updateSliderFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(92, Math.max(8, rawPct));
    setSliderPct(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="real-vs-ai"
      aria-label="Real Photography vs AI Generated"
      className="relative w-full bg-[#F4EEE6] py-16 text-[#1E1916] sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-start justify-between gap-12 px-6 sm:px-10 md:pr-16 lg:flex-row lg:items-center lg:gap-14 lg:px-14 lg:pr-20 xl:px-16 xl:pr-24">
        {/* Left Column: Interactive Drag Comparison Slider + Thumbnails */}
        <div className="w-full lg:w-[48%]">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[1.04/1] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-xl bg-[#1E1916] shadow-[0_22px_56px_rgba(30,25,22,0.18)]"
          >
            {/* Base Layer: OUR PHOTOGRAPH (Crisp, True-Color Original) */}
            <Image
              src={activeSample.src}
              alt={activeSample.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className={`pointer-events-none object-cover ${
                activeSample.objectPosition ?? "object-center"
              }`}
            />

            {/* Top Clipped Layer: AI GENERATED Simulation */}
            <div
              style={{
                clipPath: `inset(0 ${100 - sliderPct}% 0 0)`,
              }}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={activeSample.src}
                alt={`AI simulated look of ${activeSample.alt}`}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                style={{
                  filter:
                    "saturate(1.55) contrast(1.12) hue-rotate(-14deg) brightness(0.96) blur(0.8px)",
                }}
                className={`object-cover ${
                  activeSample.objectPosition ?? "object-center"
                }`}
              />
              {/* Subtle synthetic sheen overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0B2239]/25 via-transparent to-[#F59E0B]/15 mix-blend-overlay" />
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-[#B93822] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-sm">
              AI GENERATED
            </span>
            <span className="pointer-events-none absolute right-4 top-4 z-10 rounded-full bg-white px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1E1916] shadow-sm">
              OUR PHOTOGRAPH
            </span>

            {/* Vertical Divider + Circular Handle */}
            <div
              style={{ left: `${sliderPct}%` }}
              className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
            >
              <div className="h-full w-[2px] bg-white/95 shadow-[0_0_10px_rgba(0,0,0,0.45)]" />
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1E1916] shadow-[0_6px_22px_rgba(0,0,0,0.3)]">
                <MoveHorizontal className="h-4.5 w-4.5" />
              </div>
            </div>
          </div>

          {/* Thumbnail Switcher */}
          <div className="mt-4 flex items-center gap-3">
            {COMPARISON_SAMPLES.map((sample, idx) => {
              const isActive = idx === selectedSampleIdx;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedSampleIdx(idx)}
                  aria-label={`Compare ${sample.label}`}
                  className={`relative h-14 w-14 overflow-hidden rounded-lg border-2 transition-all sm:h-16 sm:w-16 ${
                    isActive
                      ? "border-[#C2592B] shadow-md scale-105"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={sample.src}
                    alt={sample.label}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Copy + 01-05 Comparison Table */}
        <div className="w-full lg:w-[48%]">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C2592B]">
            REAL VS AI
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#1E1916] sm:text-4xl lg:text-[3rem]">
            Your moments
            <br />
            aren&apos;t a prompt.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#4B433C] sm:text-[15px]">
            AI can invent a pretty picture. It can&apos;t photograph{" "}
            <strong className="font-semibold text-[#1E1916]">your</strong>{" "}
            story. Drag the slider and look closely at the skin tones, the
            jewelry detail, the fabric texture, and the light.
          </p>

          {/* 01 - 05 Comparison Table */}
          <div className="mt-8 border-t border-[#1E1916]/10 pt-3">
            <div className="grid grid-cols-[34px_1fr_1fr] gap-3 pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B6259]">
              <span />
              <span>AI GENERATED</span>
              <span>REAL PHOTOGRAPHY</span>
            </div>

            <div className="divide-y divide-[#1E1916]/10 border-t border-[#1E1916]/10">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.num}
                  className="grid grid-cols-[34px_1fr_1fr] items-start gap-3 py-3.5 text-xs sm:text-[13px]"
                >
                  <span className="font-bold tabular-nums text-[#C2592B]">
                    {row.num}
                  </span>

                  <div className="flex items-start gap-1.5 text-[#5C534B]">
                    <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B93822]" />
                    <span className="leading-snug">{row.ai}</span>
                  </div>

                  <div className="flex items-start gap-1.5 font-medium text-[#1E1916]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B85428]" />
                    <span className="leading-snug">{row.real}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
