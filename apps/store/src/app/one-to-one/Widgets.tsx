"use client";

import Image from "next/image";
import { useState } from "react";

/** Poster first; the YouTube player only loads once the visitor presses play. */
export function Video({ id, poster }: { id: string; poster: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title="100Transform by EVHERFIT"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play the 100Transform video"
          className="group absolute inset-0 h-full w-full"
        >
          <Image src={poster} alt="" width={1280} height={854} priority className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-brand-deep/50 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_12px_36px_rgba(43,51,125,0.35)] ring-8 ring-white/25 transition group-hover:scale-110 sm:h-20 sm:w-20">
            <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-brand" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

type Slide = string | { src: string; alt: string };

/**
 * Infinite marquee: the list twice over, slid left by exactly one copy (the
 * storefront's `animate-marquee`, -50%), so it loops without a seam. Items
 * carry their own right padding rather than a flex gap, which would leave the
 * halves half a gap apart. Hover or keyboard focus pauses it; with reduced
 * motion it stands still and scrolls by hand instead. "photo" shows square
 * tiles; "screenshot" shows WhatsApp messages, each opening full size.
 */
export function Gallery({
  images,
  alt,
  variant = "photo",
  reverse = false,
}: {
  images: Slide[];
  alt: string;
  variant?: "photo" | "screenshot";
  reverse?: boolean;
}) {
  const slides = images.map((s) => (typeof s === "string" ? { src: s, alt } : s));
  return (
    <div
      role="region"
      aria-label={alt}
      className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)] motion-reduce:overflow-x-auto"
    >
      <ul
        className="animate-marquee flex w-max py-4 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
        style={{ animationDuration: `${slides.length * (variant === "screenshot" ? 7 : 4)}s`, animationDirection: reverse ? "reverse" : undefined }}
      >
        {[...slides, ...slides].map(({ src, alt: label }, i) => {
          const copy = i >= slides.length; // the second pass only exists for the loop
          return (
            <li key={i} aria-hidden={copy || undefined} className="shrink-0 pr-5">
              {variant === "screenshot" ? (
                /* Crops differ in length: short ones sit centred (my-auto); a long one
                   overflows, auto margins collapse to 0, so it reads from the top and fades out. */
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={copy ? -1 : undefined}
                  className="group/card relative flex aspect-[3/5] w-64 flex-col overflow-hidden rounded-3xl border border-line bg-[#efeae2] shadow-[0_2px_24px_rgba(43,51,125,0.06)] transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_60px_rgba(43,51,125,0.16)] sm:w-80"
                >
                  <Image
                    src={src}
                    alt={copy ? "" : label}
                    width={563}
                    height={900}
                    sizes="320px"
                    loading="lazy"
                    className="my-auto h-auto w-full shrink-0"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#efeae2] to-transparent" />
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-card/95 px-4 py-1.5 text-xs font-semibold text-brand shadow-[0_8px_24px_rgba(43,51,125,0.15)] transition group-hover/card:bg-brand group-hover/card:text-white">
                    Read full message ↗
                  </span>
                </a>
              ) : (
                <Image
                  src={src}
                  alt={copy ? "" : label}
                  width={800}
                  height={800}
                  sizes="288px"
                  loading="lazy"
                  className="aspect-square w-60 rounded-3xl border border-line bg-card object-contain shadow-[0_2px_24px_rgba(43,51,125,0.06)] sm:w-72"
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The few line icons the page needs, drawn to match each other. */
const ICONS = {
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M8 15h3" /></>,
  plan: <><rect x="8" y="2" width="8" height="4" rx="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01" /></>,
  check: <><circle cx="12" cy="12" r="10" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  coach: <><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></>,
  shield: <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>,
  trainer: <path d="M14.4 14.4 9.6 9.6M18.66 21.49a2 2 0 1 1-2.83-2.83l-1.77 1.77a2 2 0 1 1-2.83-2.83l6.37-6.36a2 2 0 1 1 2.82 2.83l-1.76 1.76a2 2 0 1 1 2.82 2.83zM21.5 21.5l-1.4-1.4M3.9 3.9 2.5 2.5M6.4 12.77a2 2 0 1 1-2.83-2.83l1.77-1.77a2 2 0 1 1-2.83-2.83l2.83-2.82a2 2 0 1 1 2.83 2.82l1.76-1.76a2 2 0 1 1 2.83 2.83z" />,
  nutrition: <><path d="M12 6.53V3a1 1 0 0 1 1-1" /><path d="M18.24 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.47A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.76 10 3 3 0 0 0 3.65.65 5.5 5.5 0 0 1 5.18 0 3 3 0 0 0 3.65-.65" /></>,
  partner: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  care: <><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" /><path d="M21 16v2a4 4 0 0 1-4 4h-5" /></>,
};

export function Icon({ name, className = "h-6 w-6" }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
