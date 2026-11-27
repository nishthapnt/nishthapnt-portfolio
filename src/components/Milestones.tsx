import SectionHeading from "@/components/SectionHeading";
import { GradCapIcon, SparkleIcon } from "@/components/icons";
import { achievement, education } from "@/data/portfolio";

function Medal() {
  return (
    <svg viewBox="0 0 120 150" aria-hidden className="w-24 shrink-0 -rotate-6 sm:w-32">
      <path d="M38 0h22l-8 58H30z" fill="var(--color-coral)" />
      <path d="M82 0H60l8 58h22z" fill="var(--color-sky)" />
      <circle cx="60" cy="98" r="44" fill="var(--color-sun)" />
      <circle cx="60" cy="98" r="32" fill="none" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="3" strokeDasharray="5 5" />
      <text x="60" y="110" textAnchor="middle" fontFamily="var(--font-bricolage)" fontWeight="800" fontSize="34" fill="var(--color-ink)">
        2nd
      </text>
    </svg>
  );
}

export default function Milestones() {
  return (
    <section
      id="milestones"
      className="scroll-mt-20 border-t-2 border-dashed border-ink/20 px-5 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          kicker="Achievements"
          before="Recognition &"
          highlight="education"
          color="var(--color-leaf)"
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* achievement */}
          <article className="reveal sticker relative overflow-hidden rounded-3xl bg-hoodie p-7 text-cream sm:p-10 lg:col-span-3">
            <SparkleIcon fill="var(--color-sun)" className="absolute right-6 top-6 size-8" />
            <SparkleIcon fill="var(--color-pink)" className="absolute bottom-8 right-24 hidden size-4 sm:block" />
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <Medal />
              <div>
                <p className="font-hand text-lg font-bold text-sun">
                  {achievement.place} &middot; {achievement.year}
                </p>
                <h3 className="mt-1 font-display text-3xl leading-tight sm:text-4xl">
                  {achievement.title}
                </h3>
                <p className="mt-3 text-lg font-semibold text-cream/90">{achievement.project}</p>
                <ul className="mt-4 space-y-2.5 leading-relaxed text-cream/80">
                  {achievement.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <SparkleIcon fill="var(--color-sun)" className="mt-1 size-4 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* education */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            {education.map((e, i) => (
              <article
                key={e.school}
                className="reveal sticker flex flex-1 gap-4 rounded-3xl bg-white/70 p-6"
              >
                <span
                  className="flex size-12 shrink-0 items-center justify-center rounded-2xl"
                  style={{ background: i === 0 ? "var(--color-sun)" : "var(--color-pink)" }}
                >
                  <GradCapIcon className="size-6" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink/60">{e.period}</p>
                  <h3 className="mt-0.5 text-lg font-bold leading-snug">{e.school}</h3>
                  <p className="mt-1 text-ink/80">{e.degree}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
