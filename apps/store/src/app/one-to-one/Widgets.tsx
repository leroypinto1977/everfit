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
          title="EVHERFIT One-to-One"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play the EVHERFIT One-to-One video"
          className="group absolute inset-0 h-full w-full"
        >
          <Image src={poster} alt="" width={1280} height={854} priority className="h-full w-full object-cover" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-crimson shadow-lg transition group-hover:scale-110 sm:h-20 sm:w-20">
            <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-white" aria-hidden="true">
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
export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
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
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLUListElement>) => {
    if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const onUp = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    drag.current = null;
  };

  const btn =
    "absolute top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-cyan p-2 text-navy shadow-lg transition hover:brightness-110 disabled:pointer-events-none disabled:opacity-0 sm:block";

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
        tabIndex={0}
        aria-label={alt}
        className="gallery-track flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
      >
        {images.map((src) => (
          <li
            key={src}
            className="shrink-0 basis-full snap-start sm:basis-[calc((100%-2.5rem)/3)] lg:basis-[calc((100%-3.75rem)/4)]"
          >
            <Image
              src={src}
              alt={alt}
              width={800}
              height={800}
              loading="lazy"
              draggable={false}
              className="aspect-square w-full select-none rounded-[5px] bg-card object-contain"
            />
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => page(1)} disabled={atEnd} aria-label="Next" className={`${btn} -right-3 lg:-right-5`}>
        <Arrow dir="right" />
      </button>
    </div>
  );
}
