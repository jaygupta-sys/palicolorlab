"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/heroSlides";
import { Navbar } from "@/components/Navbar";
import { BubbleTitle } from "@/components/BubbleTitle";
import { SocialDock } from "@/components/SocialDock";

const SLIDE_DURATION_MS = 5000;
const WORD_CYCLE_MS = 1400;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredWordIdx, setHoveredWordIdx] = useState<number | null>(null);
  const [autoWordIdx, setAutoWordIdx] = useState(0);

  const totalSlides = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    setHoveredWordIdx(null);
    setAutoWordIdx(0);
  }, [activeIndex]);

  useEffect(() => {
    if (hoveredWordIdx !== null) return;
    const wordTimer = setInterval(() => {
      setAutoWordIdx((prev) => (prev + 1) % 3);
    }, WORD_CYCLE_MS);
    return () => clearInterval(wordTimer);
  }, [hoveredWordIdx, activeIndex]);

  useEffect(() => {
    const timer = setInterval(goToNext, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [goToNext, activeIndex]);

  const primaryText = currentSlide.isLightTheme ? "text-[#231B16]" : "text-white";
  const mutedText = currentSlide.isLightTheme
    ? "text-[#231B16]/85"
    : "text-white/90";
  const dividerBorder = currentSlide.isLightTheme
    ? "border-[#231B16]/30"
    : "border-white/40";
  const primaryCta = currentSlide.isLightTheme
    ? "bg-[#231B16] text-white hover:bg-[#382C25]"
    : "bg-white text-[#18181B] hover:bg-white/90";
  const secondaryCta = currentSlide.isLightTheme
    ? "border-[#231B16]/45 text-[#231B16] hover:bg-[#231B16]/10"
    : "border-white/55 text-white hover:bg-white/12";
  const controlBorder = currentSlide.isLightTheme
    ? "border-[#231B16]/25 text-[#231B16] hover:bg-[#231B16]/10"
    : "border-white/30 text-white hover:bg-white/15";

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalSlides).padStart(2, "0");

  return (
    <section
      id="top"
      aria-label="Pali Color Lab Featured Photography"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden lg:h-[100svh] lg:min-h-[680px]"
    >
      {/* Crossfading Gradient Layers */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            style={{ backgroundImage: slide.gradient }}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Subtle studio ambient glow matching current slide */}
        <div
          style={{ backgroundImage: currentSlide.ambientGlow }}
          className="absolute inset-0 transition-all duration-1000"
        />
      </div>

      {/* Top Navigation */}
      <Navbar isLightTheme={currentSlide.isLightTheme} />

      {/* Right-Edge Floating Social Media Dock */}
      <SocialDock />

      {/* Two-Column Hero Content (~48% left / ~48% right square frame) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-start gap-5 px-5 pb-3 pt-1 sm:px-10 md:pr-16 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:pr-20 lg:py-0 xl:px-16 xl:pr-24">
        {/* Left Column on Desktop / Second on Mobile (~48%) */}
        <div className="order-2 flex w-full flex-col justify-center lg:order-1 lg:w-[48%]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              {/* Small Uppercase Category Label */}
              <span
                className={`mb-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors duration-500 sm:mb-3 sm:text-xs ${mutedText}`}
              >
                {currentSlide.category}
              </span>

              {/* Extremely Large Bold Headline with Animated Bubble Cutouts */}
              <h1 className="sr-only">
                {currentSlide.headlineTop} {currentSlide.headlineBottom}
              </h1>
              <BubbleTitle
                text={currentSlide.headlineTop}
                gradientColors={currentSlide.headlineGradient}
              />

              {/* Hover-Expanding 3-Word Subtitle (like reference: work. products. photos.) */}
              <div
                onMouseLeave={() => setHoveredWordIdx(null)}
                className="-mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 sm:gap-x-3.5"
              >
                {currentSlide.interactiveWords.map((word, idx) => {
                  const activeWord = hoveredWordIdx ?? autoWordIdx;
                  const isExpanded = idx === activeWord;
                  return (
                    <button
                      key={word}
                      type="button"
                      onMouseEnter={() => setHoveredWordIdx(idx)}
                      onFocus={() => setHoveredWordIdx(idx)}
                      onBlur={() => setHoveredWordIdx(null)}
                      onClick={() => setHoveredWordIdx(idx)}
                      style={{
                        color: currentSlide.headlineColor,
                      }}
                      className={`cursor-pointer select-none border-0 bg-transparent p-0 text-left font-display lowercase tracking-[-0.025em] transition-all duration-300 ease-out focus:outline-none ${
                        isExpanded
                          ? "text-[clamp(2.4rem,5.6vw,4.3rem)] leading-[0.95] opacity-100"
                          : "text-base opacity-85 hover:opacity-100 sm:text-lg lg:text-xl"
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {/* Supporting Tagline */}
              <p
                className={`mt-2.5 max-w-md text-sm font-medium leading-relaxed transition-colors duration-500 sm:mt-3 sm:text-[15px] ${primaryText}`}
              >
                {currentSlide.tagline}
              </p>

              {/* Three Compact Information Blocks with Vertical Dividers (order-3 on mobile below CTAs, order-none on lg) */}
              <div className="order-2 mt-4 grid max-w-lg grid-cols-3 gap-2.5 sm:mt-7 sm:gap-5 lg:order-none">
                {currentSlide.infoBlocks.map((block) => (
                  <div
                    key={block.title}
                    className={`border-l pl-2.5 transition-colors duration-500 sm:pl-4 ${dividerBorder}`}
                  >
                    <p
                      className={`text-xs font-bold leading-snug sm:text-base lg:text-lg ${primaryText}`}
                    >
                      {block.title}
                    </p>
                    <p
                      className={`mt-0.5 line-clamp-1 text-[10px] leading-snug sm:line-clamp-none sm:text-xs ${mutedText}`}
                    >
                      {block.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Two CTA Buttons (side-by-side full-width grid on mobile, inline on sm+) */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#portfolio"
              className={`flex items-center justify-center rounded-full px-4 py-3 text-center text-xs font-semibold tracking-wide shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] sm:px-7 sm:py-3.5 sm:text-sm ${primaryCta}`}
            >
              Explore Our Work
            </a>
            <a
              href="#contact"
              className={`flex items-center justify-center rounded-full border px-4 py-3 text-center text-xs font-semibold tracking-wide transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] sm:px-7 sm:py-3.5 sm:text-sm ${secondaryCta}`}
            >
              Book a Shoot
            </a>
          </div>
        </div>

        {/* Right Column on Desktop / First on Mobile (~48%) — Large Almost-Square Photography Frame */}
        <div className="order-1 relative flex w-full items-center justify-center lg:order-2 lg:w-[48%] lg:justify-end">
          <div className="relative aspect-[1.04/1] w-full max-w-[560px] max-h-[42svh] overflow-hidden rounded-xl shadow-[0_20px_52px_rgba(0,0,0,0.24)] sm:max-h-[50svh] lg:aspect-[1.06/1] lg:max-h-[72svh] lg:max-w-[620px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{
                  opacity: { duration: 0.75, ease: "easeInOut" },
                  scale: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
                }}
                className="absolute inset-0"
              >
                <Image
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  fill
                  priority={activeIndex === 0}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className={`object-cover ${currentSlide.imagePosition ?? "object-center"}`}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Slider Navigation & Slide Counter */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-6 pb-5 pt-2 sm:px-10 sm:pb-7 lg:px-14 xl:px-16">
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Slide Counter */}
          <span
            className={`text-xs font-semibold tabular-nums tracking-widest transition-colors duration-500 sm:text-sm ${primaryText}`}
          >
            {formattedCurrent}{" "}
            <span className="opacity-50">/ {formattedTotal}</span>
          </span>

          {/* Dash Indicators */}
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Hero slides"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1}: ${slide.category}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                    isActive ? "w-10 sm:w-12" : "w-4 hover:w-6 sm:w-5"
                  } ${
                    currentSlide.isLightTheme
                      ? "bg-[#231B16]/25"
                      : "bg-white/30"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={activeIndex}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: SLIDE_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left" }}
                      className={`absolute inset-0 block rounded-full ${
                        currentSlide.isLightTheme ? "bg-[#231B16]" : "bg-white"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Manual Prev / Next Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous slide"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 active:scale-95 sm:h-10 sm:w-10 ${controlBorder}`}
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 active:scale-95 sm:h-10 sm:w-10 ${controlBorder}`}
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
