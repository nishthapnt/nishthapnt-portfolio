import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { featuredProjects, moreProjects, profile, type Project } from "@/data/portfolio";

const projects = [...featuredProjects, ...moreProjects];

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
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_-12px_rgb(48_38_58/0.35)] ring-1 ring-ink/5 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_-14px_rgb(48_38_58/0.45)]">
        <div className="flex items-center gap-1.5 border-b border-ink/10 bg-cream/70 px-3 py-2" aria-hidden>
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
  const body = (
    <>
      <Preview project={p} index={index} />
      <div className="mt-7 flex flex-1 flex-col px-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-ink/60">{p.kind}</p>
            <h3 className="font-display text-2xl leading-tight">{p.title}</h3>
          </div>
          {p.link && (
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-white shadow-md transition group-hover:rotate-45"
              style={{ background: p.color, color: p.color === "var(--color-sun)" ? "var(--color-ink)" : undefined }}
            >
              <ArrowUpRightIcon className="size-4" />
            </span>
          )}
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{p.description}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
              style={{ background: `color-mix(in srgb, ${p.color} 14%, white)` }}>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  const className = "reveal group flex flex-col";
  return p.link ? (
    <a href={p.link} target="_blank" rel="noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <article className={className}>{body}</article>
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
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <div className="reveal mt-16 flex justify-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-sun px-6 py-3 font-semibold shadow-[0_8px_20px_-8px_rgb(48_38_58/0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgb(48_38_58/0.5)]"
          >
            <GitHubIcon className="size-5" />
            View more on GitHub
            <ArrowUpRightIcon className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
