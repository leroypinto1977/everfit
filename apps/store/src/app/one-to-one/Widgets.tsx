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

/** A vertical client video: poster first, the YouTube player only once it's pressed. */
export function VideoTestimonial({ id, poster, name }: { id: string; poster: string; name: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-3xl bg-brand-deep shadow-[0_24px_60px_rgba(43,51,125,0.18)]">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={`${name} on her 100Transform journey`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${name}’s story`}
          className="group absolute inset-0 h-full w-full"
        >
          <Image src={poster} alt="" fill sizes="(max-width: 640px) 70vw, 260px" className="object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_12px_36px_rgba(43,51,125,0.35)] ring-8 ring-white/25 transition group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-brand" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="absolute inset-x-4 bottom-4 text-left">
            <span className="block font-display text-xl font-bold leading-none text-white">{name}</span>
            <span className="mt-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/75">Client story</span>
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
