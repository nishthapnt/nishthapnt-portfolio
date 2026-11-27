import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div>
          <div className="max-w-3xl">
            <SectionHeading
              index="01"
              kicker="About"
              before="Software that plugs into"
              highlight="real"
              after="systems."
              color="var(--color-sun)"
            />
            <div className="reveal space-y-5 text-lg leading-relaxed text-ink/85 sm:text-xl">
              <p>
                I&rsquo;m a full-stack engineer who ships production
                features end to end and{" "}
                <strong className="font-semibold text-ink">connects them to the systems a business already runs on</strong>:
                REST APIs, webhooks, databases and third-party services.
              </p>
              <p>
                Most of my recent work has been integration and automation:
                n8n and Inngest workflows with retries and polling, data flows
                between services, and LLM features such as structured outputs,
                embeddings and prompt design built into real products. I own
                what I ship, from the first build through deployment and
                fixing what breaks in production.
              </p>
              <p>
                I am completing a B.Tech in Computer Science and Engineering
                at Birla Institute of Applied Sciences. I also practise
                illustration and visual design; selected work is shown
                below.
              </p>
            </div>
          </div>
        </div>

        {/* skills */}
        <div className="mt-24">
          <h3 className="reveal mb-8 font-hand text-2xl font-bold">
            Technical skills
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g) => (
              <div
                key={g.title}
                className="reveal sticker relative rounded-2xl bg-white/70 p-5 pt-7 sm:p-6 sm:pt-8"
              >
                <span
                  className="sticker-sm absolute -top-3.5 left-5 rounded-full px-3 py-0.5 text-sm font-bold"
                  style={{
                    background: g.color,
                    color: g.color === "var(--color-hoodie)" ? "var(--color-cream)" : undefined,
                  }}
                >
                  {g.title}
                </span>
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-cream px-3 py-1 text-sm font-medium"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
