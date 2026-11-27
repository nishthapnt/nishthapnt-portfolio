"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import SectionHeading from "@/components/SectionHeading";
import { XIcon } from "@/components/icons";
import { designs } from "@/data/portfolio";

const tilt = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3"];

export default function Designs() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const selected = index === null ? null : designs[index];

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  // wraps around at either end
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + designs.length) % designs.length));

  return (
    <section
      id="designs"
      className="scroll-mt-20 border-t-2 border-dashed border-ink/20 px-5 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading
            index="05"
            kicker="Design"
            before="Illustration &"
            highlight="visual design"
            color="var(--color-pink)"
          >
            <p>
              Selected illustration and visual design work, produced
              alongside my software engineering practice. Select an image to
              view it in full.
            </p>
          </SectionHeading>
        </div>

        <ul className="grid grid-cols-2 gap-5 sm:gap-8 lg:col-span-3">
          {designs.map((d, i) => (
            <li key={d.src} className="reveal-drop" style={{ "--i": i % 2 } as CSSProperties}>
              <button
                type="button"
                onClick={() => open(i)}
                className={`sticker group block w-full rounded-lg bg-white p-2.5 text-night pb-3 text-left transition hover:z-10 duration-300 hover:-translate-y-1.5 hover:rotate-0 hover:scale-[1.04] sm:p-3 sm:pb-4 ${tilt[i % tilt.length]}`}
              >
                <span className="relative block aspect-[5/6] overflow-hidden rounded">
                  <Image
                    src={d.src}
                    alt={d.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 340px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="mt-2 block text-center font-hand text-lg font-bold sm:text-xl">
                  {d.title}
                </span>
                <span className="sr-only">Open larger view</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={selected?.title}
        className="dialog-pop m-auto max-h-[92svh] w-[min(64rem,94vw)] overflow-hidden rounded-3xl bg-cream p-0 shadow-2xl text-ink backdrop:bg-night/75 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="flex max-h-[92svh] flex-col md:flex-row">
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-night">
              <Image
                src={selected.src}
                alt={selected.title}
                width={selected.width}
                height={selected.height}
                sizes="(max-width: 768px) 94vw, 700px"
                className="h-auto max-h-[60svh] w-auto object-contain md:max-h-[92svh]"
              />
            </div>
            <div className="flex flex-col p-6 md:w-72 md:pt-16">
              <h3 className="font-display text-3xl">{selected.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/80">{selected.description}</p>

              {designs.length > 1 && (
                <div className="mt-6 flex items-center gap-3 md:mt-auto">
                  {[
                    { by: -1, label: "Previous design", d: "M15 18 9 12l6-6" },
                    { by: 1, label: "Next design", d: "m9 18 6-6-6-6" },
                  ].map((b) => (
                    <button
                      key={b.by}
                      type="button"
                      onClick={() => step(b.by)}
                      aria-label={b.label}
                      className="sticker-sm flex size-10 items-center justify-center rounded-full bg-surface transition hover:-translate-y-0.5 hover:bg-sun hover:text-night"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d={b.d} />
                      </svg>
                    </button>
                  ))}
                  <span className="ml-1 text-sm font-semibold text-ink/60" aria-live="polite">
                    {(index ?? 0) + 1} / {designs.length}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
        <form method="dialog" className="absolute right-3 top-3">
          <button
            aria-label="Close"
            className="sticker-sm flex size-10 items-center justify-center rounded-full bg-cream transition hover:bg-sun hover:text-night"
          >
            <XIcon className="size-5" />
          </button>
        </form>
      </dialog>
    </section>
  );
}
