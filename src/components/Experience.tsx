import SectionHeading from "@/components/SectionHeading";
import { SparkleIcon } from "@/components/icons";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t-2 border-dashed border-ink/20 px-5 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          kicker="Experience"
          before="Building software in"
          highlight="production"
          color="var(--color-coral)"
        />

        <ol className="relative space-y-10 border-l-2 border-ink/10 pl-6 sm:ml-3 sm:space-y-12 sm:pl-12">
          {experience.map((job) => (
            <li key={job.company} className="reveal relative">
              {/* timeline marker */}
              <span
                aria-hidden
                className="absolute -left-[2.15rem] top-6 size-5 rounded-full ring-4 ring-cream sm:-left-[3.65rem] sm:size-6"
                style={{ background: job.color }}
              />
              <article className="sticker rounded-3xl bg-white/70 p-6 sm:p-8">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold leading-snug sm:text-2xl">{job.role}</h3>
                    <p
                      className="mt-1 w-fit font-hand text-lg font-bold underline decoration-[3px] underline-offset-4"
                      style={{ textDecorationColor: job.color }}
                    >
                      {job.company}
                    </p>
                  </div>
                  <span className="sticker-sm w-fit shrink-0 rounded-full bg-cream px-3.5 py-1 text-sm font-semibold">
                    {job.period}
                  </span>
                </header>

                <ul className="mt-5 space-y-3 text-[17px] leading-relaxed text-ink/85">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <SparkleIcon fill={job.color} className="mt-1.5 size-4 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
                      style={{ background: `color-mix(in srgb, ${job.color} 16%, white)` }}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
