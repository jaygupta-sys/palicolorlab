"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, useInView } from "framer-motion";
import { NUMBERS_CARDS } from "@/data/portfolioData";

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        setDisplayValue(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export function NumbersSection() {
  return (
    <section
      id="services"
      aria-label="In Numbers — Pali Color Lab"
      className="relative w-full bg-[#F4EEE6] py-16 text-[#1E1916] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 md:pr-16 lg:px-14 lg:pr-20 xl:px-16 xl:pr-24">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C2592B]">
          IN NUMBERS
        </span>
        <h2 className="mt-2.5 max-w-xl text-3xl font-extrabold leading-[1.08] tracking-tight text-[#1E1916] sm:text-4xl lg:text-[2.85rem]">
          Our craft
          <br />
          on one contact sheet.
        </h2>

        {/* 4 Contact-Sheet Gradient Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NUMBERS_CARDS.map((card) => (
            <article
              key={card.id}
              style={{ backgroundImage: card.gradient }}
              className="group flex flex-col justify-between overflow-hidden rounded-xl p-4 text-white shadow-[0_14px_38px_rgba(30,25,22,0.12)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
            >
              {/* Photo Frame with Index Pill */}
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-lg bg-black/15">
                <Image
                  src={card.image}
                  alt={card.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                    card.imagePosition ?? "object-center"
                  }`}
                />
                <span className="absolute right-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-[#1E1916] shadow-sm">
                  {card.indexLabel}
                </span>
              </div>

              {/* Animated Count-Up Stat */}
              <div className="pb-2 pt-5">
                <div className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <AnimatedCounter
                    target={card.targetNumber}
                    suffix={card.suffix}
                  />
                </div>
                <p className="mt-1.5 text-xs font-medium leading-snug text-white/90 sm:text-[13px]">
                  {card.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
