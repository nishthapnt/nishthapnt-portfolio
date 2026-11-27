import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { STAR_PATH } from "@/components/icons";

const STARS = [
  { className: "-left-6 top-2 size-9", fill: "var(--color-sun)", delay: "0s" },
  { className: "-right-4 top-10 size-6", fill: "var(--color-coral)", delay: "0.9s" },
  { className: "right-6 -top-6 size-4", fill: "var(--color-pink)", delay: "1.6s" },
  { className: "-left-2 bottom-6 size-4", fill: "var(--color-sky)", delay: "2.2s" },
];

export default function NotFound() {
  return (
    <main className="flex flex-1 p-2.5 sm:p-4">
      <div className="flex flex-1 flex-col items-center justify-center rounded-[22px] bg-cream px-6 py-20 text-center shadow-[0_20px_60px_-20px_rgb(0_0_0/0.45)] sm:rounded-[34px]">
        <div className="hero-rise relative">
          <Image
            src="/images/face.webp"
            alt="Cartoon of Nishtha looking puzzled"
            width={200}
            height={200}
            loading="eager"
            className="size-36 -rotate-6 drop-shadow-[0_12px_20px_rgb(0_0_0/0.3)] sm:size-44"
          />
          {STARS.map((s) => (
            <svg key={s.className} viewBox="0 0 24 24" aria-hidden className={`absolute ${s.className}`}>
              <path className="hero-twinkle" style={{ "--d": s.delay } as CSSProperties} d={STAR_PATH} fill={s.fill} />
            </svg>
          ))}
        </div>

        <p className="hero-fade mt-10 font-hand text-lg font-bold text-coral" style={{ "--d": "200ms" } as CSSProperties}>
          404 &middot; Page not found
        </p>
        <h1
          className="hero-fade mt-2 max-w-xl font-display text-5xl leading-[0.95] sm:text-6xl"
          style={{ "--d": "300ms" } as CSSProperties}
        >
          This page wandered off.
        </h1>
        <p className="hero-fade mt-4 max-w-md text-lg text-ink/75" style={{ "--d": "400ms" } as CSSProperties}>
          The link might be old or mistyped. Everything else is on the home page.
        </p>
        <Link
          href="/"
          className="hero-fade sticker-sm mt-8 inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3 font-semibold text-night transition hover:-translate-y-0.5"
          style={{ "--d": "500ms" } as CSSProperties}
        >
          <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11.5 5.5 5 12l6.5 6.5" />
          </svg>
          Back home
        </Link>
      </div>
    </main>
  );
}
