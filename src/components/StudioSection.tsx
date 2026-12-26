"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export function StudioSection() {
  return (
    <section
      id="studio"
      aria-label="The Studio — Pali Color Lab"
      style={{
        background:
          "radial-gradient(circle at 20% 78%, rgba(244, 178, 172, 0.85) 0%, transparent 52%), radial-gradient(circle at 66% 82%, rgba(248, 224, 146, 0.85) 0%, transparent 50%), linear-gradient(135deg, #F5E6D8 0%, #E7D0BA 45%, #F2C3BD 75%, #F5DE9E 100%)",
      }}
      className="relative w-full overflow-hidden py-20 text-[#231B16] sm:py-24 lg:py-28"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center justify-between gap-12 px-6 sm:px-10 md:pr-16 lg:flex-row lg:gap-16 lg:px-14 lg:pr-20 xl:px-16 xl:pr-24">
        {/* Left Editorial Manifesto (~54%) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-[54%]"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#A84724]">
            THE STUDIO
          </span>
          <h2 className="mt-4 text-2xl font-normal leading-[1.28] tracking-[-0.015em] text-[#231B16] sm:text-3xl lg:text-[2.2rem]">
            We don&apos;t just take pictures. We craft the light that makes
            every moment unforgettable. Every expression real, every skin tone
            natural, every print calibrated inside our Ludhiana lab to stay
            true for generations.
          </h2>
        </motion.div>

        {/* Right Studio / Editorial Frame (~40%) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-[40%]"
        >
          <div className="relative aspect-[1.06/1] w-full overflow-hidden rounded-xl shadow-[0_24px_60px_rgba(35,27,22,0.16)]">
            <Image
              src="/Gallery _ Pali Color Lab/imgi_8_a (7).jpg"
              alt="Soft natural-light studio and editorial portrait by Pali Color Lab"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
