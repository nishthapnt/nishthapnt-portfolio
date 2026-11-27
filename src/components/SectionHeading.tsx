import type { ReactNode } from "react";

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
  children,
}: {
  index: string;
  kicker: string;
  before?: string;
  highlight: string;
  after?: string;
  color: string;
  children?: ReactNode;
}) {
  return (
    <div className="reveal mb-12 max-w-3xl sm:mb-16">
      <p className="font-hand text-lg font-bold text-ink/70 sm:text-xl">
        <span style={{ color }}>{index}</span> &middot; {kicker}
      </p>
      <h2 className="mt-2 font-display text-[2.6rem] leading-[0.95] sm:text-6xl">
        {before && <>{before} </>}
        <span className="relative inline-block">
          <span
            aria-hidden
            className="absolute inset-x-[-0.12em] bottom-[0.04em] h-[0.42em] -rotate-1 rounded-sm opacity-90"
            style={{ background: color }}
          />
          <span className="relative">{highlight}</span>
        </span>
        {after && <> {after}</>}
      </h2>
      {children && (
        <div className="mt-5 text-lg leading-relaxed text-ink/80">{children}</div>
      )}
    </div>
  );
}
