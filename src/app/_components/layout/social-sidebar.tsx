"use client";

import { useCallback, useState } from "react";

import { BRAND } from "~/config/brand";

/* ------------------------------------------------------------------ */
/*  Inline SVG brand icons                                             */
/* ------------------------------------------------------------------ */

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[22px] shrink-0">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[22px] shrink-0">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[22px] shrink-0">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[22px] shrink-0">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Social items config                                                */
/* ------------------------------------------------------------------ */

const SOCIAL_ITEMS = [
  { icon: FacebookIcon, label: "Like", href: BRAND.social.facebook, ariaLabel: "Like us on Facebook" },
  { icon: InstagramIcon, label: "Follow", href: BRAND.social.instagram, ariaLabel: "Follow us on Instagram" },
  { icon: YouTubeIcon, label: "Watch", href: BRAND.social.youtube, ariaLabel: "Watch us on YouTube" },
  { icon: LinkedInIcon, label: "Connect", href: BRAND.social.linkedin, ariaLabel: "Connect on LinkedIn" },
] as const;

/* Each pill is absolutely positioned at a fixed top offset within the dock.
   This guarantees zero layout coupling — expanding one pill can never shift
   the vertical position of its siblings. */
const SIZE = 46;
const GAP = 6;
const EXPANDED_W = 130;
const TOTAL_H = SOCIAL_ITEMS.length * SIZE + (SOCIAL_ITEMS.length - 1) * GAP;

export function SocialSidebar() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleEnter = useCallback((label: string) => setExpanded(label), []);
  const handleLeave = useCallback(() => setExpanded(null), []);

  const handleTap = useCallback(
    (label: string, e: React.MouseEvent) => {
      if (expanded !== label) {
        e.preventDefault();
        setExpanded(label);
      }
    },
    [expanded],
  );

  return (
    <aside
      aria-label="Social media links"
      className="fixed right-0 top-1/2 z-40 hidden md:block"
      style={{ height: TOTAL_H, marginTop: -TOTAL_H / 2 }}
      onMouseLeave={handleLeave}
    >
      {SOCIAL_ITEMS.map(({ icon: Icon, label, href, ariaLabel }, i) => {
        const isOpen = expanded === label;
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            onMouseEnter={() => handleEnter(label)}
            onClick={(e) => handleTap(label, e)}
            className="absolute right-0 flex items-center justify-end overflow-hidden rounded-l-xl bg-brand-deep text-white"
            style={{
              top: i * (SIZE + GAP),
              height: SIZE,
              width: isOpen ? EXPANDED_W : SIZE,
              transition: "width .28s cubic-bezier(.4,0,.2,1), box-shadow .28s ease",
              boxShadow: isOpen
                ? "0 4px 20px -4px rgba(214,51,108,.45)"
                : "0 2px 8px -2px rgba(0,0,0,.2)",
            }}
          >
            {/* Label */}
            <span
              className="whitespace-nowrap pl-4 text-[0.84rem] font-semibold"
              style={{
                opacity: isOpen ? 1 : 0,
                transition: "opacity .22s ease",
              }}
            >
              {label}
            </span>
            {/* Icon — always pinned to the right */}
            <span
              className="grid shrink-0 place-items-center"
              style={{ width: SIZE, height: SIZE }}
            >
              <Icon />
            </span>
          </a>
        );
      })}
    </aside>
  );
}
