import type { CSSProperties, ReactNode } from "react";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Section title in the hero's voice: a hand-written kicker, then a chunky
 * display heading where one word sits on a coloured marker swipe.
 */
export default function SectionHeading({
  index,
  kicker,
  before,
  highlight,
  after,
  color,
  compact = false,
  children,
}: {
  index: string;
  kicker: string;
  before?: string;
  highlight: string;
  after?: string;
  color: string;
  /** smaller heading for quieter sections */
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`max-w-3xl ${compact ? "mb-8 sm:mb-10" : "mb-12 sm:mb-16"}`}>
      <p className="reveal-step font-hand text-lg font-bold text-ink/70 sm:text-xl" style={step(0)}>
        <span style={{ color }}>{index}</span> &middot; {kicker}
      </p>
      <h2
        style={step(1)}
        className={`reveal-step mt-2 font-display leading-[0.95] ${
          compact ? "text-3xl sm:text-4xl" : "text-[2.6rem] sm:text-6xl"
        }`}
      >
        {before && <>{before} </>}
        <span className="relative inline-block">
          <span
            aria-hidden
            className="absolute inset-x-[-0.12em] bottom-[0.04em] h-[0.42em] -rotate-1 rounded-sm opacity-90 marker-draw"
            style={{ background: color }}
          />
          <span className="relative">{highlight}</span>
        </span>
        {after && <> {after}</>}
      </h2>
      {children && (
        <div className="reveal-step mt-5 text-lg leading-relaxed text-ink/80" style={step(2)}>
          {children}
        </div>
      )}
    </div>
  );
}
