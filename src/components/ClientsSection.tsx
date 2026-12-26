"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import {
  ORBITAL_HIGHLIGHTS,
  SHOWCASE_COLUMN_LEFT,
  SHOWCASE_COLUMN_RIGHT,
  type ShowcaseCard,
} from "@/data/clientsSection";

function ShowcaseMarqueeColumn({
  cards,
  durationSec,
  reverse = false,
}: {
  cards: ShowcaseCard[];
  durationSec: number;
  reverse?: boolean;
}) {
  const repeated = [...cards, ...cards];

  return (
    <div className="relative h-[460px] overflow-hidden sm:h-[520px]">
      <motion.div
        animate={{ y: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          duration: durationSec,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex flex-col gap-4"
      >
        {repeated.map((card, idx) => (
          <article
            key={`${card.id}-${idx}`}
            className="group rounded-2xl bg-white p-2.5 shadow-[0_10px_30px_rgba(30,25,22,0.06)] transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(30,25,22,0.12)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAE2D6]">
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 50vw, 22vw"
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                  card.imagePosition ?? "object-center"
                }`}
              />
            </div>

            <div className="mt-2.5 flex items-start gap-2.5 px-1 pb-1">
              <span
                style={{ backgroundColor: card.badgeColor }}
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-sm"
              >
                {card.badgeText}
              </span>
              <div className="min-w-0">
                <h3 className="truncate text-xs font-bold text-[#1E1916] sm:text-sm">
                  {card.title}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#5C534B]">
                  {card.subtitle}
                </p>
              </div>
            </div>
          </article>
        ))}
      </motion.div>
    </div>
  );
}

export function ClientsSection() {
  const [selectedId, setSelectedId] = useState(ORBITAL_HIGHLIGHTS[0].id);
  const [isOrbitHovered, setIsOrbitHovered] = useState(false);

  const activeHighlight =
    ORBITAL_HIGHLIGHTS.find((h) => h.id === selectedId) ??
    ORBITAL_HIGHLIGHTS[0];

  useEffect(() => {
    if (isOrbitHovered) return;
    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const idx = ORBITAL_HIGHLIGHTS.findIndex((h) => h.id === prev);
        return ORBITAL_HIGHLIGHTS[(idx + 1) % ORBITAL_HIGHLIGHTS.length].id;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [isOrbitHovered]);

  return (
    <section
      id="work"
      aria-label="Our Clients and Featured Work"
      className="relative w-full overflow-hidden bg-[#F4EEE6] py-16 text-[#1E1916] sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-14 px-6 sm:px-10 md:pr-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-14 lg:pr-20 xl:px-16 xl:pr-24">
        {/* Left Column: Heading + Interactive Concentric Orbital Showcase */}
        <div className="flex w-full flex-col lg:w-[50%]">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C2592B]">
            OUR CRAFT & CLIENTS
          </span>
          <h2 className="mt-2.5 max-w-md text-3xl font-extrabold leading-[1.08] tracking-tight text-[#1E1916] sm:text-4xl lg:text-[2.75rem]">
            Moments & brands that trusted our lens.
          </h2>

          {/* Concentric Planetary Orbital Rings + Center Spotlight Card */}
          <div
            onMouseEnter={() => setIsOrbitHovered(true)}
            onMouseLeave={() => setIsOrbitHovered(false)}
            className="relative mx-auto mt-10 flex h-[380px] w-[380px] items-center justify-center sm:h-[490px] sm:w-[490px] lg:mx-0 lg:h-[520px] lg:w-[520px]"
          >
            {/* Ring Tracks */}
            <div className="pointer-events-none absolute inset-[2%] rounded-full border border-[#1E1916]/10" />
            <div className="pointer-events-none absolute inset-[12%] rounded-full border border-[#1E1916]/10" />
            <div className="pointer-events-none absolute inset-[22%] rounded-full border border-[#1E1916]/10" />

            {/* Rotating Ring Groups (Planetary Orbit) */}
            {(
              [
                {
                  ring: "outer",
                  radiusPct: 48,
                  duration: 64,
                  direction: 1,
                },
                {
                  ring: "middle",
                  radiusPct: 38,
                  duration: 48,
                  direction: -1,
                },
                {
                  ring: "inner",
                  radiusPct: 28,
                  duration: 36,
                  direction: 1,
                },
              ] as const
            ).map(({ ring, radiusPct, duration, direction }) => {
              const items = ORBITAL_HIGHLIGHTS.filter((h) => h.ring === ring);
              return (
                <motion.div
                  key={ring}
                  animate={{ rotate: direction * 360 }}
                  transition={{
                    duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="pointer-events-none absolute inset-0"
                >
                  {items.map((item) => {
                    const isSelected = item.id === activeHighlight.id;
                    const rad = (item.angleDeg * Math.PI) / 180;
                    const leftPct = 50 + radiusPct * Math.cos(rad);
                    const topPct = 50 + radiusPct * Math.sin(rad);

                    return (
                      <div
                        key={item.id}
                        style={{
                          left: `${leftPct}%`,
                          top: `${topPct}%`,
                        }}
                        className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                      >
                        <motion.button
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          onMouseEnter={() => setSelectedId(item.id)}
                          aria-label={item.label}
                          animate={{ rotate: -direction * 360 }}
                          transition={{
                            duration,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className={`flex flex-col items-center justify-center rounded-full border text-center transition-[transform,border-color,box-shadow] duration-300 focus:outline-none ${
                            isSelected
                              ? "z-30 h-14 w-14 scale-115 border-[#C2592B] bg-white text-[#1E1916] shadow-[0_10px_28px_rgba(194,89,43,0.28)] sm:h-16 sm:w-16"
                              : item.darkBadge
                                ? "z-10 h-11 w-11 border-[#1E1916] bg-[#1E1916] text-white shadow-[0_4px_14px_rgba(30,25,22,0.18)] hover:scale-110 sm:h-13 sm:w-13"
                                : "z-10 h-11 w-11 border-[#1E1916]/12 bg-white text-[#1E1916] shadow-[0_4px_14px_rgba(30,25,22,0.08)] hover:scale-110 hover:border-[#C2592B]/60 sm:h-13 sm:w-13"
                          }`}
                        >
                          {item.badgeLines.map((line) => (
                            <span
                              key={line}
                              className="block px-1 text-[7px] font-extrabold leading-[1.1] tracking-tight sm:text-[8px]"
                            >
                              {line}
                            </span>
                          ))}
                        </motion.button>
                      </div>
                    );
                  })}
                </motion.div>
              );
            })}

            {/* Center Spotlight Review Card */}
            <div className="relative z-20 flex h-[176px] w-[176px] flex-col items-center justify-center rounded-full bg-white p-4 text-center shadow-[0_20px_55px_rgba(30,25,22,0.12)] sm:h-[214px] sm:w-[214px] sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHighlight.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5C534B]">
                    {activeHighlight.label}
                  </span>

                  <div
                    className="mt-1.5 flex items-center gap-0.5"
                    aria-label={`${activeHighlight.rating} out of 5 stars`}
                  >
                    {Array.from({ length: activeHighlight.rating }).map(
                      (_, idx) => (
                        <Star
                          key={idx}
                          className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]"
                        />
                      )
                    )}
                  </div>

                  <p className="mt-2 line-clamp-4 text-[10px] font-medium leading-relaxed text-[#2C2520] sm:text-[11px]">
                    &ldquo;{activeHighlight.quote}&rdquo;
                  </p>

                  <span className="mt-2 text-[9px] font-bold text-[#C2592B] sm:text-[10px]">
                    {activeHighlight.author}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Studio Summary + 2-Column Vertical Marquee Cards */}
        <div className="flex w-full flex-col lg:w-[46%]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-5">
            <span className="font-display text-3xl tracking-tight text-[#1E1916] sm:text-4xl lg:text-[2.65rem]">
              Ludhiana
            </span>
            <p className="max-w-xs text-xs font-medium leading-relaxed text-[#4B433C] sm:text-sm">
              from wedding storytelling to commercial shoots and archival lab
              prints.
            </p>
          </div>

          <span className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C2592B]">
            WHAT WE CAPTURE & PRINT
          </span>

          {/* Two-Column Scrolling Showcase with Soft Top & Bottom Fade */}
          <div
            className="mt-4 grid grid-cols-2 gap-4"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          >
            <ShowcaseMarqueeColumn
              cards={SHOWCASE_COLUMN_LEFT}
              durationSec={26}
            />
            <ShowcaseMarqueeColumn
              cards={SHOWCASE_COLUMN_RIGHT}
              durationSec={30}
              reverse
            />
          </div>
        </div>
      </div>
    </section>
  );
}
