"use client";

import React from "react";

const SOCIAL_ITEMS = [
  {
    name: "Instagram",
    href: "#contact",
    bgStyle:
      "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-none stroke-white" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-white stroke-none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "#contact",
    bgColor: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-white">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.3-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.5V21h3z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#contact",
    bgColor: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-white">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#contact",
    bgColor: "#0A66C2",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M6.5 8.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM5.2 10h2.6v8.5H5.2V10zm4.4 0h2.5v1.2h.1c.4-.7 1.3-1.4 2.6-1.4 2.8 0 3.3 1.8 3.3 4.2v4.5h-2.6v-4c0-1 0-2.2-1.4-2.2s-1.6 1-1.6 2.1v4.1H9.6V10z" />
      </svg>
    ),
  },
  {
    name: "Threads",
    href: "#contact",
    bgColor: "#1E1916",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-none stroke-white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.5 12c0 2.5-1.8 4.2-4.2 4.2-2.2 0-3.8-1.4-3.8-3.5 0-2 1.5-3.4 3.6-3.4 1.7 0 2.9 1 3 2.5.1 1.6-.7 3.1-2.2 3.1" />
        <path d="M19 10.5A7.5 7.5 0 1 0 16.8 18" />
      </svg>
    ),
  },
  {
    name: "Google",
    href: "#contact",
    bgColor: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
        <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" />
        <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3.1v2.6A10 10 0 0 0 12 22z" />
        <path fill="#FBBC05" d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9l3.3-2.6z" />
        <path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/919872789602",
    external: true,
    bgColor: "#25D366",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-white">
        <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.9-1.3A9.5 9.5 0 1 0 12 2.5zm5.2 13.4c-.2.6-1.3 1.1-1.8 1.2-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.4-5.1-4.6-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.6.3.7.9 2.2 1 2.4.1.2.1.4 0 .6-.1.2-.2.3-.3.5-.2.2-.3.4-.5.5-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1.2-.2.8-1 1-1.3.2-.3.4-.3.7-.2.3.1 1.9.9 2.2 1.1.3.2.5.2.6.4.1.2.1.8-.1 1.4z" />
      </svg>
    ),
  },
];

export function SocialDock() {
  return (
    <aside
      aria-label="Social Media Links"
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2.5 md:flex xl:right-4"
    >
      <a
        href="#top"
        aria-label="Back to top"
        title="Back to top"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1E1916] shadow-[0_4px_14px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:scale-110 active:scale-95 xl:h-10 xl:w-10"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-none stroke-current"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      </a>
      {SOCIAL_ITEMS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target={"external" in item && item.external ? "_blank" : undefined}
          rel={
            "external" in item && item.external
              ? "noopener noreferrer"
              : undefined
          }
          aria-label={item.name}
          title={item.name}
          style={{
            background: item.bgStyle ?? item.bgColor,
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:scale-110 active:scale-95 xl:h-10 xl:w-10"
        >
          {item.icon}
        </a>
      ))}
    </aside>
  );
}
