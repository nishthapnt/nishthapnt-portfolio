import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

type Letter = { ch: string; color: string; rotate: number; lift: number };

const PORT: Letter[] = [
  { ch: "P", color: "var(--color-coral)", rotate: -7, lift: 4 },
  { ch: "O", color: "var(--color-sun)", rotate: 5, lift: -6 },
  { ch: "R", color: "var(--color-hoodie)", rotate: -3, lift: 2 },
  { ch: "T", color: "var(--color-leaf)", rotate: 7, lift: -3 },
];

const FOLIO: Letter[] = [
  { ch: "F", color: "var(--color-pink)", rotate: -5, lift: 5 },
  { ch: "O", color: "var(--color-sky)", rotate: 4, lift: -4 },
  { ch: "L", color: "var(--color-coral)", rotate: -4, lift: 3 },
  { ch: "I", color: "var(--color-sun)", rotate: 6, lift: -5 },
  { ch: "O", color: "var(--color-hoodie)", rotate: -3, lift: 2 },
];

const FOCUS = [
  ["Full-Stack", "Web Apps"],
  ["API", "Integrations"],
  ["Workflow", "Automation"],
  ["LLM", "Features"],
  ["NASA Space Apps", "2nd Place"],
];

const SOCIALS: { label: string; href: string; icon: ReactNode }[] = [
  { label: "GitHub", href: profile.github, icon: <GitHubIcon className="size-[18px]" /> },
  { label: "LinkedIn", href: profile.linkedin, icon: <LinkedInIcon className="size-[18px]" /> },
  { label: "Email", href: `mailto:${profile.email}`, icon: <MailIcon className="size-[18px]" /> },
];

function Sparkle({
  className,
  fill = "var(--color-sun)",
  delay = "0s",
}: {
  className: string;
  fill?: string;
  delay?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
    >
      <path
        className="hero-twinkle"
        style={{ "--d": delay } as CSSProperties}
        d="M10.95 3.87Q12.00 1.80 13.05 3.87L14.57 6.85Q15.29 8.27 16.87 8.52L20.17 9.04Q22.46 9.40 20.82 11.04L18.46 13.40Q17.33 14.53 17.58 16.11L18.10 19.41Q18.47 21.70 16.40 20.64L13.42 19.13Q12.00 18.40 10.58 19.13L7.60 20.64Q5.53 21.70 5.90 19.41L6.42 16.11Q6.67 14.53 5.54 13.40L3.18 11.04Q1.54 9.40 3.83 9.04L7.13 8.52Q8.71 8.27 9.43 6.85Z"
        fill={fill}
      />
    </svg>
  );
}

function Word({ letters, offset }: { letters: Letter[]; offset: number }) {
  return (
    <span className="flex">
      {letters.map((l, i) => (
        <span
          key={i}
          className="hero-drop"
          style={{ "--i": offset + i } as CSSProperties}
        >
          <span
            className="hero-letter"
            style={
              {
                "--c": l.color,
                "--r": `${l.rotate}deg`,
                "--y": `${l.lift / 100}em`,
              } as CSSProperties
            }
          >
            {l.ch}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="flex min-h-svh p-2.5 sm:p-4">
      <div className="relative flex flex-1 flex-col overflow-hidden rounded-[22px] bg-cream shadow-[0_20px_60px_-20px_rgb(0_0_0/0.45)] [--fs:min(23vw,11rem)] sm:rounded-[34px] lg:[--fs:min(12.5vw,calc((100svh-20rem)*0.55),12rem)]">
        {/* ── top bar ─────────────────────────────── */}
        <header
          className="hero-fade relative z-20 flex items-start justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-8"
          style={{ "--d": "100ms" } as CSSProperties}
        >
          <div>
            <h1 className="font-display text-xl leading-none sm:text-2xl">
              {profile.name}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-ink/75 sm:text-base">
              {profile.role}
            </p>
          </div>

          <nav aria-label="Sections" className="hidden pt-1 lg:block">
            <ul className="flex items-center gap-1 text-[15px] font-medium">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="rounded-full px-3.5 py-2 transition hover:bg-ink hover:text-cream"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="sticker-sm ml-1 rounded-full bg-sun px-4 py-1.5 font-semibold transition hover:-translate-y-0.5"
                >
                  Resume
                </a>
              </li>
            </ul>
          </nav>

          <ul className="flex items-center gap-2 sm:gap-3">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="flex size-9 items-center justify-center rounded-xl bg-white/80 shadow-[0_4px_12px_-4px_rgb(48_38_58/0.25)] transition hover:-translate-y-0.5 hover:bg-sun hover:shadow-[0_8px_18px_-6px_rgb(48_38_58/0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hoodie sm:size-10"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </header>

        {/* short intro, only where there is vertical room for it */}
        <p
          className="hero-fade relative z-20 mt-8 max-w-md px-5 text-lg leading-snug text-ink/85 sm:px-10 sm:text-xl lg:hidden"
          style={{ "--d": "400ms" } as CSSProperties}
        >
          I build full-stack apps and connect them to the systems a business
          already runs on: APIs, databases, webhooks and automated workflows.
        </p>

        {/* ── giant lettering ─────────────────────── */}
        <div className="relative z-0 flex flex-1 items-end justify-center px-4 pt-10 lg:pt-6">
          <div
            aria-hidden
            className="relative flex select-none flex-col items-center font-display text-[length:var(--fs)] leading-[0.82] lg:flex-row lg:gap-[0.04em]"
          >
            <Word letters={PORT} offset={0} />
            <Word letters={FOLIO} offset={4} />

            <Sparkle className="-left-[0.32em] top-[0.05em] size-[0.3em]" />
            <Sparkle
              className="-right-[0.28em] top-[-0.08em] size-[0.24em]"
              fill="var(--color-coral)"
              delay="0.9s"
            />
            <Sparkle
              className="right-[0.6em] top-[-0.34em] size-[0.14em]"
              fill="var(--color-pink)"
              delay="1.6s"
            />
            <Sparkle
              className="-left-[0.18em] bottom-[0.45em] size-[0.13em]"
              fill="var(--color-sky)"
              delay="2.2s"
            />
          </div>
        </div>

        {/* ── avatar at her desk ──────────────────── */}
        <div className="hero-rise relative z-10 mt-[calc(var(--fs)*-0.2)] w-[118%] self-center sm:w-full lg:w-[min(1000px,100%,calc((100svh-13rem-var(--fs)*0.9)*1.77))]">
          {/* desk top continues past the illustration on both sides */}
          <div
            aria-hidden
            className="absolute inset-y-0 right-[calc(100%-1px)] w-[100vw]"
            style={{
              backgroundImage: "url(/images/desk-left.png)",
              backgroundSize: "1px 100%",
              backgroundRepeat: "repeat-x",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-y-0 left-[calc(100%-1px)] w-[100vw]"
            style={{
              backgroundImage: "url(/images/desk-right.png)",
              backgroundSize: "1px 100%",
              backgroundRepeat: "repeat-x",
            }}
          />

          {/* warm lamp light */}
          <div
            aria-hidden
            className="hero-glow pointer-events-none absolute left-[29%] top-[27%] aspect-square w-[32%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          />

          <Image
            src="/images/avatar.png"
            alt="Illustration of Nishtha coding on a sticker-covered laptop under a desk lamp"
            width={1672}
            height={941}
            preload
            sizes="(max-width: 640px) 118vw, (max-width: 1040px) 100vw, 1000px"
            className="relative block h-auto w-full"
          />

        </div>

        {/* ── desk front: what I do ───────────────── */}
        <div className="relative z-10 -mt-[2px] bg-desk px-5 pb-5 pt-4 shadow-[inset_0_8px_0_rgb(0_0_0/0.05)] sm:px-10 sm:pb-6">
          <ul
            className="hero-fade mx-auto flex max-w-5xl flex-wrap justify-center gap-x-5 gap-y-1.5 text-sm text-ink sm:text-base lg:justify-between"
            style={{ "--d": "1300ms" } as CSSProperties}
          >
            {FOCUS.map(([bold, rest]) => (
              <li key={bold}>
                <span className="font-bold">{bold}</span>{" "}
                <span className="text-ink/80">{rest}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
