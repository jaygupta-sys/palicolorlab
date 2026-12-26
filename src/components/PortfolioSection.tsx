"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  CATEGORY_THUMBNAILS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolioData";

// 8 radial pie-wedge polygons around center (50%, 50%) for the camera-lens collage
const LENS_WEDGES = [
  {
    src: "/Gallery _ Pali Color Lab/imgi_11_a (10).jpg",
    clip: "polygon(50% 50%, 10% 0%, 49% 0%)",
    origin: "50% 50%",
  },
  {
    src: "/Gallery _ Pali Color Lab/imgi_12_a (11).jpg",
    clip: "polygon(50% 50%, 51% 0%, 92% 0%)",
    origin: "50% 50%",
  },
  {
    src: "/Gallery _ Pali Color Lab/imgi_28_Cinematography.jpg",
    clip: "polygon(50% 50%, 94% 2%, 100% 49%)",
    origin: "50% 50%",
  },
  {
    src: "/Gallery _ Pali Color Lab/imgi_5_a (4).jpg",
    clip: "polygon(50% 50%, 100% 51%, 94% 98%)",
    origin: "50% 50%",
  },
  {
    src: "/Gallery _ Pali Color Lab/imgi_7_a (6).jpg",
    clip: "polygon(50% 50%, 92% 100%, 51% 100%)",
    origin: "50% 50%",
  },
  {
    src: "/Gallery _ Pali Color Lab/imgi_10_a (9).jpg",
    clip: "polygon(50% 50%, 49% 100%, 8% 100%)",
    origin: "50% 50%",
  },
  {
    src: "/Gallery _ Pali Color Lab/imgi_19_a (18).jpg",
    clip: "polygon(50% 50%, 6% 98%, 0% 51%)",
    origin: "50% 50%",
  },
  {
    src: "/Gallery _ Pali Color Lab/imgi_23_a (4).jpg",
    clip: "polygon(50% 50%, 0% 49%, 8% 0%)",
    origin: "50% 50%",
  },
];

function LensApertureCollage({
  isHovered,
}: {
  isHovered: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div
      ref={ref}
      className="relative aspect-square w-full overflow-hidden rounded-xl bg-white"
    >
      {/* 8 Iris Blades Opening Like a Camera Lens */}
      {LENS_WEDGES.map((wedge, idx) => (
        <motion.div
          key={wedge.src}
          style={{
            clipPath: wedge.clip,
            transformOrigin: wedge.origin,
          }}
          initial={{ rotate: -42, scale: 0.72, opacity: 0 }}
          animate={
            isInView
              ? {
                  rotate: isHovered ? 5 : 0,
                  scale: isHovered ? 1.04 : 1,
                  opacity: 1,
                }
              : { rotate: -42, scale: 0.72, opacity: 0 }
          }
          transition={{
            duration: isHovered ? 0.45 : 0.95,
            delay: isHovered ? 0 : idx * 0.055,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-0"
        >
          <Image
            src={wedge.src}
            alt="Pali Color Lab portfolio showcase slice"
            fill
            sizes="(max-width: 1024px) 90vw, 38vw"
            className="object-cover object-center"
          />
        </motion.div>
      ))}

      {/* Subtle White Blade Seams & Central Aperture Ring */}
      <motion.div
        initial={{ scale: 2.6, opacity: 0.9 }}
        animate={
          isInView
            ? { scale: isHovered ? 1.25 : 1, opacity: 1 }
            : { scale: 2.6, opacity: 0.9 }
        }
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_2px_12px_rgba(0,0,0,0.2)]"
      >
        <span className="h-3 w-3 rounded-full border-2 border-[#C2592B]/40" />
      </motion.div>
    </div>
  );
}

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("All work");
  const [lensHovered, setLensHovered] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const galleryGridRef = useRef<HTMLDivElement | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      "All work": PORTFOLIO_ITEMS.length,
    };
    for (const cat of PORTFOLIO_CATEGORIES) {
      counts[cat] = PORTFOLIO_ITEMS.filter((item) => item.category === cat).length;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All work") return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectCategory = (cat: PortfolioCategory, scrollToGrid = false) => {
    setSelectedCategory(cat);
    if (scrollToGrid && galleryGridRef.current) {
      galleryGridRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowRight") {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
      }
      if (e.key === "ArrowLeft") {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(
          filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem, filteredItems]);

  return (
    <section
      id="portfolio"
      aria-label="The Portfolio — Pali Color Lab"
      className="relative w-full bg-[#F4EEE6] pb-24 pt-12 text-[#1E1916] sm:pb-28 sm:pt-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 md:pr-16 lg:px-14 lg:pr-20 xl:px-16 xl:pr-24">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#1E1916] sm:text-5xl lg:text-[3.5rem]">
            The portfolio.
          </h2>
          <p className="max-w-xs text-xs font-medium leading-relaxed text-[#5C534B] sm:text-right sm:text-sm">
            Every frame lit, styled and retouched in house.
            <br />
            Tap any image to see it full size.
          </p>
        </div>

        {/* Bento Overview: Left Animated Lens Card + Right 6 Category Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Large Camera-Lens Collage Card */}
          <button
            type="button"
            onClick={() => handleSelectCategory("All work", true)}
            onMouseEnter={() => setLensHovered(true)}
            onMouseLeave={() => setLensHovered(false)}
            className={`group flex flex-col justify-between rounded-2xl border bg-white p-3 text-left transition-all duration-300 lg:col-span-5 ${
              selectedCategory === "All work"
                ? "border-[#C2592B] shadow-[0_14px_38px_rgba(194,89,43,0.14)]"
                : "border-[#1E1916]/8 shadow-[0_8px_28px_rgba(30,25,22,0.05)] hover:border-[#C2592B]/50"
            }`}
          >
            <LensApertureCollage isHovered={lensHovered} />
            <div className="px-1 pb-1 pt-3">
              <p className="text-sm font-bold text-[#1E1916]">All work</p>
              <p className="text-xs text-[#6B6259]">
                {categoryCounts["All work"]} photos
              </p>
            </div>
          </button>

          {/* Right 6 Category Cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat, true)}
                  className={`group flex flex-col justify-between rounded-2xl border bg-white p-2.5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#C2592B] shadow-[0_12px_32px_rgba(194,89,43,0.16)]"
                      : "border-[#1E1916]/8 shadow-[0_6px_22px_rgba(30,25,22,0.04)] hover:-translate-y-0.5 hover:border-[#C2592B]/50"
                  }`}
                >
                  <div className="relative aspect-[4/3.1] w-full overflow-hidden rounded-xl bg-[#EAE2D6]">
                    <Image
                      src={CATEGORY_THUMBNAILS[cat]}
                      alt={cat}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-1 pb-0.5 pt-2.5">
                    <p className="truncate text-xs font-bold text-[#1E1916] sm:text-sm">
                      {cat}
                    </p>
                    <p className="text-[11px] text-[#6B6259]">
                      {categoryCounts[cat]} photos
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Pill Bar */}
        <div
          ref={galleryGridRef}
          className="mt-12 flex flex-wrap items-center gap-2.5 scroll-mt-24 sm:mt-14"
        >
          {(["All work", ...PORTFOLIO_CATEGORIES] as PortfolioCategory[]).map(
            (cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                    isActive
                      ? "border-[#231B16] bg-[#231B16] text-white shadow-sm"
                      : "border-[#1E1916]/15 bg-white/70 text-[#2C2520] hover:border-[#1E1916]/40 hover:bg-white"
                  }`}
                >
                  {cat}{" "}
                  <span
                    className={`ml-1 text-[11px] ${
                      isActive ? "text-white/75" : "text-[#7A7067]"
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            }
          )}
        </div>

        {/* Masonry Gallery Grid (preserves natural portrait & landscape ratios) */}
        <div className="mt-8 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setLightboxItem(item)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl bg-white shadow-[0_8px_28px_rgba(30,25,22,0.06)] focus:outline-none"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={900}
                height={item.aspect === "portrait" ? 1200 : 680}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1E1916] opacity-90 shadow-sm backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                {item.category}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Size Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                const idx = filteredItems.findIndex(
                  (i) => i.id === lightboxItem.id
                );
                setLightboxItem(
                  filteredItems[
                    (idx - 1 + filteredItems.length) % filteredItems.length
                  ]
                );
              }}
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-5xl overflow-hidden rounded-xl"
            >
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                width={1600}
                height={1200}
                className="max-h-[82vh] w-auto rounded-xl object-contain"
              />
              <div className="mt-2 flex items-center justify-between text-xs text-white/80">
                <span className="font-semibold uppercase tracking-wider">
                  {lightboxItem.category}
                </span>
                <span>{lightboxItem.alt}</span>
              </div>
            </div>

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                const idx = filteredItems.findIndex(
                  (i) => i.id === lightboxItem.id
                );
                setLightboxItem(
                  filteredItems[(idx + 1) % filteredItems.length]
                );
              }}
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
