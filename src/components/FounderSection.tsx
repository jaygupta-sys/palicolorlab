"use client";

import React from "react";
import Image from "next/image";

export function FounderSection() {
  return (
    <section
      id="founder"
      aria-label="Who We Are — Pali Color Lab"
      className="relative w-full bg-[#F4EEE6] py-16 text-[#1E1916] sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-start justify-between gap-12 px-6 sm:px-10 md:pr-16 lg:flex-row lg:items-center lg:gap-16 lg:px-14 lg:pr-20 xl:px-16 xl:pr-24">
        {/* Left Column: Founder Portrait */}
        <div className="w-full lg:w-[44%]">
          <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-lg bg-[#E6DDD0] shadow-[0_20px_54px_rgba(30,25,22,0.14)]">
            <Image
              src="/founder.jpg"
              alt="Founder of Pali Color Lab & Studio, Ludhiana"
              fill
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Right Column: Editorial Story & Quote */}
        <div className="w-full lg:w-[52%]">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6B6259]">
            WHO WE ARE
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1E1916] sm:text-4xl lg:text-[2.85rem]">
            Pali Color Lab
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#6B6259] sm:text-base">
            Photography, Cinema &amp; Color Lab Studio, Ludhiana
          </p>

          <p className="mt-6 text-sm leading-relaxed text-[#2C2520] sm:text-[15px]">
            Pali Color Lab &amp; Studio runs a full-service photography and
            in-house printing house in Ludhiana for weddings, pre-wedding
            cinema, commercial campaigns, and product shoots. Photographers,
            cinematographers, colorists, album designers, and calibrated lab
            print specialists all work together under one roof.
          </p>

          {/* Left-Bordered Editorial Pull Quote */}
          <blockquote className="my-7 border-l-2 border-[#C2592B] pl-5 text-lg font-normal leading-snug text-[#1E1916] sm:text-xl lg:text-[1.35rem]">
            &ldquo;Taking an image, freezing a moment, reveals how rich reality
            truly is.&rdquo;
          </blockquote>

          <div className="space-y-4 text-sm leading-relaxed text-[#3A322C] sm:text-[15px]">
            <p>
              Behind every wedding celebration, commercial catalog, and family
              portrait is a commitment to honest craft: thoughtful lighting,
              natural skin tones, and zero artificial shortcuts.
            </p>
            <p>
              Because our color lab and print studio operate side by side with
              our cameras, every frame is retouched, color-calibrated, and
              finished on archival paper and handcrafted albums so your memories
              last for generations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
