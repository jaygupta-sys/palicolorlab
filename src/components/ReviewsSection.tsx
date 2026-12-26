"use client";

import React from "react";
import { Star } from "lucide-react";
import {
  REVIEWS_ROW_1,
  REVIEWS_ROW_2,
  REVIEWS_ROW_3,
  type ReviewItem,
} from "@/data/reviewsSection";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3.1v2.6A10 10 0 0 0 12 22z"
      />
      <path
        fill="#FBBC05"
        d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9l3.3-2.6z"
      />
      <path
        fill="#EA4335"
        d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z"
      />
    </svg>
  );
}

function ReviewMarqueeRow({
  items,
  direction,
  durationSec,
}: {
  items: ReviewItem[];
  direction: "rtl" | "ltr";
  durationSec: number;
}) {
  const repeated = [...items, ...items];

  return (
    <div className="review-marquee-row w-full overflow-hidden">
      <div
        style={{
          animation: `${direction === "rtl" ? "marquee-rtl" : "marquee-ltr"} ${durationSec}s linear infinite`,
        }}
        className="review-marquee-track flex w-max gap-5"
      >
        {repeated.map((review, idx) => (
          <article
            key={`${review.id}-${idx}`}
            className="flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border border-[#1E1916]/6 bg-white p-5 shadow-[0_8px_28px_rgba(30,25,22,0.05)] transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(30,25,22,0.1)] sm:w-[345px] sm:p-6"
          >
            <div>
              {/* Header: Google review + 5 stars */}
              <div className="flex items-center gap-2">
                <GoogleIcon />
                <span className="text-xs font-medium text-[#5C534B]">
                  Google review
                </span>
                <div className="ml-0.5 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  ))}
                </div>
              </div>

              {/* Review Text */}
              <p className="mt-3.5 text-[13px] leading-relaxed text-[#2C2520] sm:text-sm">
                {review.quote}
              </p>
            </div>

            {/* Reviewer Footer */}
            <div className="mt-4 flex items-center gap-2.5 pt-1">
              <span
                style={{ backgroundColor: review.avatarBg }}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
              >
                {review.initials}
              </span>
              <span className="truncate text-[11px] font-bold uppercase tracking-[0.12em] text-[#B85428]">
                {review.name}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-label="Client Google Reviews"
      className="relative w-full overflow-hidden bg-[#F4EEE6] pb-20 pt-8 text-[#1E1916] sm:pb-24 sm:pt-12"
    >
      {/* Section Heading */}
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 md:pr-16 lg:px-14 lg:pr-20 xl:px-16 xl:pr-24">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C2592B]">
          IN THEIR WORDS
        </span>
        <h2 className="mt-2.5 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-[#1E1916] sm:text-4xl lg:text-[2.85rem]">
          Kind words from our
          <br />
          clients &amp; families.
        </h2>
      </div>

      {/* 3-Row Alternating Marquee */}
      <div
        className="mt-10 flex flex-col gap-5 sm:mt-12"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        }}
      >
        {/* Row 1: Right to Left */}
        <ReviewMarqueeRow
          items={REVIEWS_ROW_1}
          direction="rtl"
          durationSec={38}
        />

        {/* Row 2: Left to Right */}
        <ReviewMarqueeRow
          items={REVIEWS_ROW_2}
          direction="ltr"
          durationSec={42}
        />

        {/* Row 3: Right to Left */}
        <ReviewMarqueeRow
          items={REVIEWS_ROW_3}
          direction="rtl"
          durationSec={40}
        />
      </div>
    </section>
  );
}
