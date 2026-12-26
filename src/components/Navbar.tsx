"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/heroSlides";

interface NavbarProps {
  isLightTheme: boolean;
}

const LOGO_BUBBLES = [
  { x: 26, r: 2.2, dur: 7.5, delay: -0.8 },
  { x: 68, r: 2.8, dur: 8.8, delay: -4.1 },
  { x: 112, r: 2.0, dur: 7.2, delay: -2.2 },
  { x: 156, r: 2.6, dur: 8.4, delay: -5.9 },
  { x: 198, r: 2.2, dur: 7.8, delay: -1.6 },
  { x: 238, r: 2.5, dur: 8.6, delay: -3.7 },
];

export function Navbar({ isLightTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const uid = useId().replace(/:/g, "");
  const logoMaskId = `nav-logo-mask-${uid}`;

  const textColor = isLightTheme ? "text-[#231B16]" : "text-white";
  const wordmarkFill = isLightTheme ? "#231B16" : "#FFFFFF";
  const hoverColor = isLightTheme
    ? "hover:text-[#231B16]/70"
    : "hover:text-white/75";
  const ctaClasses = isLightTheme
    ? "bg-[#231B16] text-white hover:bg-[#382C25]"
    : "bg-white text-[#18181B] hover:bg-white/90";

  return (
    <header className="relative z-30 w-full">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-4 sm:px-10 sm:py-5 lg:px-14 xl:px-16"
      >
        {/* Compact Pali Emblem + Large Stacked Brand Wordmark (matching reference) */}
        <Link
          href="/"
          className="relative flex items-center gap-2.5 sm:gap-3 focus:outline-none"
          aria-label="Pali Color Lab Home"
        >
          <Image
            src="/palilab logo.png"
            alt="Pali Color Lab & Studio"
            width={130}
            height={96}
            priority
            className="h-9 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:h-11 lg:h-12"
          />

          <div className="flex flex-col items-center leading-none">
            <svg
              viewBox="0 0 250 54"
              className="h-8 w-auto sm:h-10 lg:h-12 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <mask id={logoMaskId}>
                  <rect width="250" height="58" fill="white" />
                  {LOGO_BUBBLES.map((b, i) => (
                    <motion.circle
                      key={i}
                      cx={b.x}
                      r={b.r}
                      fill="black"
                      initial={{ cy: 58 }}
                      animate={{ cy: -8 }}
                      transition={{
                        duration: b.dur,
                        repeat: Infinity,
                        ease: "linear",
                        delay: b.delay,
                      }}
                    />
                  ))}
                </mask>
              </defs>
              <text
                x="0"
                y="47"
                fill={wordmarkFill}
                mask={`url(#${logoMaskId})`}
                className="transition-colors duration-500"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "52px",
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                }}
              >
                PALI
              </text>
            </svg>
            <span
              className={`mt-0.5 text-[9px] font-bold uppercase tracking-[0.52em] transition-colors duration-500 sm:text-[10px] lg:text-[11px] ${textColor} opacity-95`}
            >
              COLOR LAB
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-7 md:flex lg:gap-9">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-500 ${textColor} ${hoverColor}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right CTA (desktop/tablet) + Mobile Hamburger Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={`hidden rounded-full px-6 py-2.5 text-xs font-semibold tracking-wide shadow-sm transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] md:inline-flex sm:px-7 sm:py-3 sm:text-sm ${ctaClasses}`}
          >
            Book a Shoot
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors md:hidden ${
              isLightTheme
                ? "text-[#231B16] hover:bg-[#231B16]/10"
                : "text-white hover:bg-white/10"
            }`}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`mx-6 mb-2 rounded-2xl border p-4 backdrop-blur-md md:hidden ${
            isLightTheme
              ? "border-[#231B16]/15 bg-white/85 text-[#231B16]"
              : "border-white/15 bg-black/55 text-white"
          }`}
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-black/10"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
