import type { CSSProperties } from "react";
import SectionHeading from "@/components/SectionHeading";
import { achievement, education } from "@/data/portfolio";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

const CARD =
  "rounded-2xl border border-ink/10 bg-surface/50 transition duration-300 hover:-translate-y-1 hover:border-ink/15 hover:bg-surface/70 hover:shadow-[0_14px_30px_-16px_rgb(48_38_58/0.35)]";

export default function Milestones() {
  return (
    <section
      id="milestones"
      className="scroll-mt-20 border-t-2 border-dashed border-ink/20 px-5 py-14 sm:px-10 sm:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          kicker="Achievements"
          before="Recognition &"
          highlight="education"
          color="var(--color-leaf)"
          compact
        />

        <div className="grid gap-5 lg:grid-cols-5">
          {/* achievement */}
          <article
            className={`reveal-step group p-6 sm:p-7 lg:col-span-3 ${CARD}`}
            style={step(0)}
          >
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-ink/60">
              <span className="shine rounded-full bg-sun/70 px-2.5 py-0.5 text-night">
                {achievement.place}
              </span>
              {achievement.year}
            </p>
            <h3 className="mt-3 text-xl font-bold leading-snug">{achievement.title}</h3>
            <p className="mt-1 text-ink/80">{achievement.project}</p>
            <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-ink/70">
              {achievement.points.map((pt, i) => (
                <li key={pt} className="reveal-step flex gap-2.5" style={step(i + 1)}>
                  <span
                    aria-hidden
                    className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-ink/40 transition-colors duration-300 group-hover:bg-leaf"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* education */}
          <ul
            className={`reveal-step divide-y divide-ink/10 px-6 sm:px-7 lg:col-span-2 ${CARD}`}
            style={step(1)}
          >
            {education.map((e, i) => (
              <li
                key={e.school}
                className="reveal-step group/row relative py-5"
                style={step(i + 2)}
              >
                <span
                  aria-hidden
                  className="absolute -left-6 top-5 bottom-5 w-[3px] origin-top scale-y-0 rounded-r-full bg-leaf transition-transform duration-300 group-hover/row:scale-y-100 sm:-left-7"
                />
                <div className="transition-transform duration-300 group-hover/row:translate-x-1">
                  <p className="text-sm font-semibold text-ink/60">{e.period}</p>
                  <h3 className="mt-0.5 font-bold leading-snug">{e.school}</h3>
                  <p className="mt-0.5 text-ink/75">{e.degree}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
