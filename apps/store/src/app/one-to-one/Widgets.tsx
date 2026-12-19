"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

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

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
    <path d={dir === "left" ? "M15.4 7.4 14 6l-6 6 6 6 1.4-1.4-4.6-4.6z" : "M8.6 7.4 10 6l6 6-6 6-1.4-1.4 4.6-4.6z"} />
  </svg>
);

/** Horizontal snap carousel: arrows on desktop, swipe on touch, click-drag with a mouse. */
type Slide = string | { src: string; alt: string };

/**
 * Snap carousel with arrows and mouse drag. "photo" shows square tiles, four
 * across; "screenshot" shows tall phone screenshots, three across, each
 * opening full size so the text can be read.
 */
export function Gallery({
  images,
  alt,
  variant = "photo",
}: {
  images: Slide[];
  alt: string;
  variant?: "photo" | "screenshot";
}) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollWidth - el.clientWidth - el.scrollLeft <= 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const page = (dir: number) => {
    const el = track.current!;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth; // + gap-5
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const onDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.button !== 0 || e.pointerType !== "mouse") return; // touch already scrolls natively
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLUListElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    e.currentTarget.scrollLeft = drag.current.left - dx;
  };
  const onUp = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    dragged.current = drag.current?.moved ?? false;
    drag.current = null;
  };

  const btn =
    "absolute top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-line bg-card p-2.5 text-brand shadow-[0_12px_36px_rgba(43,51,125,0.18)] transition hover:bg-brand hover:text-white disabled:pointer-events-none disabled:opacity-0 sm:block";

  return (
    <div className="relative">
      <button type="button" onClick={() => page(-1)} disabled={atStart} aria-label="Previous" className={`${btn} -left-3 lg:-left-5`}>
        <Arrow dir="left" />
      </button>
      <ul
        ref={track}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClickCapture={(e) => {
          // A mouse drag ends in a click; don't let it open the screenshot.
          if (dragged.current) e.preventDefault();
          dragged.current = false;
        }}
        tabIndex={0}
        aria-label={alt}
        className="gallery-track flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        {images.map((slide) => {
          const { src, alt: label } = typeof slide === "string" ? { src: slide, alt } : slide;
          return variant === "screenshot" ? (
            <li
              key={src}
              className="shrink-0 basis-[85%] snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
            >
              {/* Crops differ in length: short ones sit centred (my-auto); a long one
                  overflows, auto margins collapse to 0, so it reads from the top and fades out. */}
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                className="group relative flex aspect-[3/5] flex-col overflow-hidden rounded-3xl border border-line bg-[#efeae2] shadow-[0_2px_24px_rgba(43,51,125,0.06)] transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_60px_rgba(43,51,125,0.16)]"
              >
                <Image
                  src={src}
                  alt={label}
                  width={563}
                  height={900}
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 400px"
                  loading="lazy"
                  draggable={false}
                  className="my-auto h-auto w-full shrink-0 select-none"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#efeae2] to-transparent" />
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-card/95 px-4 py-1.5 text-xs font-semibold text-brand shadow-[0_8px_24px_rgba(43,51,125,0.15)] transition group-hover:bg-brand group-hover:text-white">
                  Read full message ↗
                </span>
              </a>
            </li>
          ) : (
            <li
              key={src}
              className="shrink-0 basis-full snap-start sm:basis-[calc((100%-2.5rem)/3)] lg:basis-[calc((100%-3.75rem)/4)]"
            >
              <Image
                src={src}
                alt={label}
                width={800}
                height={800}
                loading="lazy"
                draggable={false}
                className="aspect-square w-full select-none rounded-3xl border border-line bg-card object-contain shadow-[0_2px_24px_rgba(43,51,125,0.06)]"
              />
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => page(1)} disabled={atEnd} aria-label="Next" className={`${btn} -right-3 lg:-right-5`}>
        <Arrow dir="right" />
      </button>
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
