import Image from "next/image";
import type { CSSProperties } from "react";
import SectionHeading from "@/components/SectionHeading";
import ShowMore from "@/components/ShowMore";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { featuredProjects, moreProjects, profile, type Project } from "@/data/portfolio";

/** Browser-window screenshot sitting on a tilted, coloured backing card. */
function Preview({ project, index }: { project: Project; index: number }) {
  const tilt = index % 2 ? "-rotate-2 group-hover:-rotate-4" : "rotate-2 group-hover:rotate-4";
  return (
    <div className="relative">
      <div
        aria-hidden
        className={`absolute inset-0 rounded-2xl opacity-90 shadow-lg transition duration-300 ${tilt}`}
        style={{ background: project.color }}
      />
      <div className="relative overflow-hidden rounded-2xl bg-surface shadow-[0_10px_30px_-12px_rgb(48_38_58/0.35)] ring-1 ring-ink/5 dark:ring-white/25 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_-14px_rgb(48_38_58/0.45)]">
        <div className="flex items-center gap-1.5 border-b border-ink/10 bg-cream/70 dark:border-white/15 px-3 py-2" aria-hidden>
          <span className="size-2.5 rounded-full bg-coral" />
          <span className="size-2.5 rounded-full bg-sun" />
          <span className="size-2.5 rounded-full bg-leaf" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="object-cover object-top transition duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  // The live link sits on the screenshot, title and arrow (not the whole card),
  // so the Highlights toggle below isn't nested inside a link.
  const external = p.link ? { href: p.link, target: "_blank", rel: "noreferrer" } : null;
  const onSun = p.color === "var(--color-sun)";

  return (
    <article className="reveal-step group flex flex-col" style={{ "--i": index % 3 } as CSSProperties}>
      {external ? (
        <a {...external} tabIndex={-1} aria-hidden className="block">
          <Preview project={p} index={index} />
        </a>
      ) : (
        <Preview project={p} index={index} />
      )}

      <div className="mt-7 flex flex-1 flex-col px-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-ink/60">{p.kind}</p>
            <h3 className="font-display text-2xl leading-tight">
              {external ? (
                <a {...external} className="rounded-sm hover:underline hover:decoration-2 hover:underline-offset-4">
                  {p.title}
                  <span className="sr-only"> (opens live site)</span>
                </a>
              ) : (
                p.title
              )}
            </h3>
          </div>
          {external && (
            <a
              {...external}
              tabIndex={-1}
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-white shadow-md transition group-hover:rotate-45"
              style={{ background: p.color, color: onSun ? "var(--color-night)" : undefined }}
            >
              <ArrowUpRightIcon className="size-4" />
            </a>
          )}
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{p.description}</p>

        {p.points && p.points.length > 0 && (
          <details className="project-details group/details mt-4">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full py-0.5 text-sm font-semibold text-ink/70 transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
              <span className="group-open/details:hidden">Show highlights</span>
              <span className="hidden group-open/details:inline">Hide highlights</span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="size-4 transition-transform duration-300 group-open/details:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <ul className="mt-3 space-y-2 border-l-2 pl-4 text-[14px] leading-relaxed text-ink/75" style={{ borderColor: p.color }}>
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </details>
        )}

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {p.tags.map((t) => (
            <li
              key={t}
              className="rounded-full px-2.5 py-0.5 text-xs font-semibold transition duration-300 group-hover:-translate-y-0.5"
              style={{ background: `color-mix(in srgb, ${p.color} 18%, var(--color-surface))` }}
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t-2 border-dashed border-ink/20 px-5 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          kicker="Projects"
          before="Selected"
          highlight="work"
          color="var(--color-sky)"
        />

        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <ShowMore
          footer={
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-sun px-6 py-3 font-semibold text-night shadow-[0_8px_20px_-8px_rgb(48_38_58/0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgb(48_38_58/0.5)]"
          >
            <GitHubIcon className="size-5" />
            View more on GitHub
            <ArrowUpRightIcon className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          }
        >
          <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={featuredProjects.length + i} />
            ))}
          </div>
        </ShowMore>
      </div>
    </section>
  );
}
