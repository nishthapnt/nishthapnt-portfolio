import Image from "next/image";
import type { CSSProperties } from "react";
import SectionHeading from "@/components/SectionHeading";
import { STAR_PATH } from "@/components/icons";
import { skillGroups } from "@/data/portfolio";

/* star stickers scattered around the portrait */
const STARS: { className: string; fill: string; rotate: number; delay: string }[] = [
  { className: "-left-[4%] top-[6%] w-[19%]", fill: "var(--color-sun)", rotate: -14, delay: "0s" },
  { className: "right-[4%] -top-[3%] w-[12%]", fill: "var(--color-coral)", rotate: 12, delay: "0.8s" },
  { className: "-right-[7%] top-[44%] w-[10%]", fill: "var(--color-pink)", rotate: -8, delay: "1.6s" },
  { className: "-left-[8%] bottom-[20%] w-[13%]", fill: "var(--color-sky)", rotate: 18, delay: "2.3s" },
  { className: "right-[6%] -bottom-[4%] w-[15%]", fill: "var(--color-sun)", rotate: 22, delay: "1.2s" },
  { className: "left-[16%] -bottom-[2%] w-[8%]", fill: "var(--color-leaf)", rotate: -20, delay: "3s" },
];

function StarSticker({
  className,
  fill,
  rotate,
  delay,
}: (typeof STARS)[number]) {
  return (
    <svg
      viewBox="-2 -2 28 28"
      aria-hidden
      className={`star-sticker pointer-events-none absolute z-10 h-auto drop-shadow-[0_4px_6px_rgb(48_38_58/0.3)] ${className}`}
      style={{ "--r": `${rotate}deg`, "--d": delay } as CSSProperties}
    >
      <path
        d={STAR_PATH}
        fill={fill}
        stroke="#fff"
        strokeWidth={3}
        strokeLinejoin="round"
        paintOrder="stroke"
      />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              kicker="About"
              before="Hi, I’m"
              highlight="Nishtha."
              after="I build software that ships."
              color="var(--color-sun)"
            />
            <div className="space-y-5 text-lg leading-relaxed text-ink/85 sm:text-xl">
              <p className="reveal-step" style={{ "--i": 0 } as CSSProperties}>
                I&rsquo;m a full-stack engineer who ships production
                features end to end and{" "}
                <strong className="font-semibold text-ink">connects them to the systems a business already runs on</strong>:
                REST APIs, webhooks, databases and third-party services.
              </p>
              <p className="reveal-step" style={{ "--i": 1 } as CSSProperties}>
                Most of my recent work has been integration and automation:
                n8n and Inngest workflows with retries and polling, data flows
                between services, and LLM features such as structured outputs,
                embeddings and prompt design built into real products. I own
                what I ship, from the first build through deployment and
                fixing what breaks in production.
              </p>
              <p className="reveal-step" style={{ "--i": 2 } as CSSProperties}>
                I am completing a B.Tech in Computer Science and Engineering
                at Birla Institute of Applied Sciences. I also practise
                illustration and visual design; selected work is shown
                below.
              </p>
            </div>
          </div>

          <figure className="reveal relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <Image
              src="/images/nishtha-sticker.webp"
              alt="Illustrated portrait of Nishtha wearing headphones and holding a pencil"
              width={770}
              height={793}
              sizes="(max-width: 1024px) 384px, 440px"
              className="relative block h-auto w-full -rotate-2 drop-shadow-[0_14px_22px_rgb(48_38_58/0.28)] transition duration-300 hover:rotate-0 hover:scale-[1.02]"
            />
            {STARS.map((star, i) => (
              <StarSticker key={i} {...star} />
            ))}
          </figure>
        </div>

        {/* skills */}
        <div className="mt-24">
          <h3 className="reveal mb-8 font-hand text-2xl font-bold">
            Technical skills
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, gi) => (
              <div
                key={g.title}
                className="reveal-step sticker group relative rounded-2xl bg-surface/70 p-5 pt-7 transition duration-300 hover:-translate-y-1 sm:p-6 sm:pt-8"
                style={{ "--i": gi % 3 } as CSSProperties}
              >
                <span
                  className="sticker-sm absolute -top-3.5 left-5 rounded-full px-3 py-0.5 text-sm font-bold transition duration-300 group-hover:-rotate-3"
                  style={{
                    background: g.color,
                    color: g.color === "var(--color-hoodie)" ? "var(--theme-on-hoodie)" : "var(--color-night)",
                  }}
                >
                  {g.title}
                </span>
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-cream px-3 py-1 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-surface hover:shadow-[0_4px_10px_-4px_rgb(48_38_58/0.3)]"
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
