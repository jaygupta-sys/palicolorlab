import React from "react";
import Image from "next/image";
import Link from "next/link";

const EXPLORE_LINKS = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Real vs AI", href: "#real-vs-ai" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
];

const FOLLOW_LINKS = [
  { label: "Instagram", href: "#top", external: false },
  { label: "Facebook", href: "#top", external: false },
  { label: "YouTube", href: "#top", external: false },
  { label: "LinkedIn", href: "#top", external: false },
  { label: "Threads", href: "#top", external: false },
  { label: "Google reviews", href: "#reviews", external: false },
  {
    label: "WhatsApp",
    href: "https://wa.me/919872789602",
    external: true,
  },
];

export function FooterSection() {
  return (
    <footer
      id="contact"
      aria-label="Footer — Pali Color Lab"
      className="relative w-full border-t border-[#1E1916]/10 bg-[#F4EEE6] pb-10 pt-16 text-[#1E1916] sm:pt-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 md:pr-16 lg:px-14 lg:pr-20 xl:px-16 xl:pr-24">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column (~40%) */}
          <div className="md:col-span-5">
            <Link
              href="#top"
              className="inline-flex items-center gap-3 focus:outline-none"
            >
              <Image
                src="/palilab logo.png"
                alt="Pali Color Lab & Studio"
                width={120}
                height={88}
                className="h-11 w-auto object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl tracking-[0.04em] text-[#231B16] sm:text-3xl">
                  PALI
                </span>
                <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.48em] text-[#231B16]/85">
                  COLOR LAB
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#4B433C] sm:text-[13px]">
              Wedding, commercial, product photography and archival lab printing
              by Pali Color Lab &amp; Studio. Based in Ludhiana, capturing
              timeless stories across Punjab and beyond.
            </p>
          </div>

          {/* Explore Column */}
          <div className="md:col-span-2">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B6259]">
              EXPLORE
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-[#2C2520] sm:text-[13px]">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#C2592B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B6259]">
              CONTACT
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-[#2C2520] sm:text-[13px]">
              <li>Pali Color Lab &amp; Studio</li>
              <li>Ludhiana, Punjab</li>
              <li>
                <a
                  href="https://wa.me/919872789602"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C2592B]"
                >
                  +91 98727 89602 (WhatsApp)
                </a>
              </li>
              <li>
                <a
                  href="#studio"
                  className="transition-colors hover:text-[#C2592B]"
                >
                  Visit Our Studio
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Column */}
          <div className="md:col-span-2">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B6259]">
              FOLLOW
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-[#2C2520] sm:text-[13px]">
              {FOLLOW_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="transition-colors hover:text-[#C2592B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1E1916]/12 pt-6 text-[11px] text-[#6B6259] sm:flex-row sm:items-center">
          <p className="uppercase tracking-[0.14em]">
            &copy; {new Date().getFullYear()} PALI COLOR LAB, LUDHIANA
          </p>

          <div className="flex items-center gap-2">
            <a href="#top" className="underline-offset-4 hover:underline">
              Privacy policy
            </a>
            <span>&middot;</span>
            <a href="#top" className="underline-offset-4 hover:underline">
              Terms of use
            </a>
          </div>

          <a
            href="#top"
            className="font-bold uppercase tracking-[0.16em] text-[#1E1916] transition-colors hover:text-[#C2592B]"
          >
            BACK TO TOP &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
