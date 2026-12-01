"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { fill } from "@/lib/whatsapp";
import Icon from "@/components/ui/Icon";

/** Full-screen photos of one product: swipe, arrows, keyboard and thumbnails. Mounted only while open. */
export default function PhotoGallery({ photos, title, copy, onClose }) {
  const dialog = useRef(null);
  const strip = useRef(null);
  const [index, setIndex] = useState(0);
  const many = photos.length > 1;

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);

  // scrollIntoView on the slide itself works in both reading directions (Arabic scrolls the other way).
  const go = (i) => {
    const next = (i + photos.length) % photos.length;
    strip.current?.children[next]?.scrollIntoView({ behavior: "instant", block: "nearest", inline: "center" });
    setIndex(next);
  };

  // The visible slide follows the finger: keep the counter and the thumbnails in step.
  useEffect(() => {
    if (!many) return undefined;
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setIndex(Number(e.target.dataset.i))),
      { root: strip.current, threshold: 0.6 }
    );
    [...strip.current.children].forEach((c) => seen.observe(c));
    return () => seen.disconnect();
  }, [many]);

  const onKeyDown = (e) => {
    if (!many || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault();
    const rtl = getComputedStyle(strip.current).direction === "rtl";
    go(index + ((e.key === "ArrowRight") !== rtl ? 1 : -1));
  };

  const round = "focus-ring flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30";

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-[#0A1428]/95 p-0 text-white backdrop:bg-[#0A1428]/80"
    >
      <div className="flex h-full flex-col gap-3 p-3 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-sm font-semibold sm:text-base">
            {title}
            {many && (
              <span className="ms-3 font-medium text-white/70" aria-live="polite">
                {index + 1} / {photos.length}
              </span>
            )}
          </p>
          <button type="button" onClick={() => dialog.current?.close()} aria-label={copy.close} className={`${round} shrink-0`}>
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <div ref={strip} className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto">
            {photos.map((ph, i) => (
              <div key={ph.src} data-i={i} className="flex h-full w-full shrink-0 snap-center items-center justify-center">
                <Image
                  src={ph.src}
                  alt={fill(copy.alt, { name: title, n: i + 1 })}
                  width={ph.width}
                  height={ph.height}
                  sizes="100vw"
                  priority={i === 0}
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
          {many && (
            <>
              <button type="button" onClick={() => go(index - 1)} aria-label={copy.previous} className={`${round} absolute start-1 top-1/2 -translate-y-1/2 bg-black/45`}>
                <Icon name="arrow" size={20} className="rotate-180 rtl:rotate-0" />
              </button>
              <button type="button" onClick={() => go(index + 1)} aria-label={copy.next} className={`${round} absolute end-1 top-1/2 -translate-y-1/2 bg-black/45`}>
                <Icon name="arrow" size={20} className="rtl:rotate-180" />
              </button>
            </>
          )}
        </div>

        {many && (
          <div className="no-scrollbar mx-auto flex max-w-full gap-2 overflow-x-auto p-1">
            {photos.map((ph, i) => (
              <button
                key={ph.src}
                type="button"
                onClick={() => go(i)}
                aria-label={fill(copy.alt, { name: title, n: i + 1 })}
                aria-current={i === index}
                className={`focus-ring h-16 w-12 shrink-0 overflow-hidden rounded-lg ring-2 transition ${i === index ? "ring-gold" : "opacity-60 ring-transparent hover:opacity-100"}`}
              >
                <Image src={ph.src} alt="" width={48} height={64} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}
