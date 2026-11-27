import type { CSSProperties } from "react";
import { GitHubIcon, LinkedInIcon, MailIcon, STAR_PATH } from "@/components/icons";
import { navLinks, profile } from "@/data/portfolio";

// Cached so the year is fixed into the prerendered page (Cache Components
// forbids reading the clock during prerender).
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

/* first name in the hero's tilted, colourful lettering (no navy: it would
   vanish on the footer's navy background) */
const LETTER_COLORS = [
  "var(--color-coral)",
  "var(--color-sun)",
  "var(--color-pink)",
  "var(--color-leaf)",
  "var(--color-sky)",
];
const TILTS = [-6, 4, -3, 6, -5, 3, -4];
const LIFTS = [3, -5, 2, -3, 4, -4, 2];

const STARS = [
  { className: "-left-[0.2em] top-[0.02em] size-[0.22em]", fill: "var(--color-sun)", delay: "0s" },
  { className: "-right-[0.16em] -top-[0.06em] size-[0.17em]", fill: "var(--color-coral)", delay: "0.9s" },
  { className: "right-[1.6em] -top-[0.2em] size-[0.1em]", fill: "var(--color-pink)", delay: "1.6s" },
  { className: "-left-[0.08em] bottom-[0.3em] size-[0.09em]", fill: "var(--color-sky)", delay: "2.2s" },
];

const linkUnderline =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size,color] duration-300 hover:bg-[length:100%_2px] hover:text-sun";

export default function Footer() {
  const firstName = profile.name.split(" ")[0].toUpperCase();
  const socials = [
    { label: "GitHub", href: profile.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
    { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon },
  ];

  return (
    <footer className="mt-2.5 overflow-hidden bg-frame px-5 pb-8 pt-14 text-paper sm:mt-4 sm:px-10 sm:pt-16 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="reveal flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-hand text-lg font-bold text-sun">Thanks for scrolling all the way down.</p>
            <p className="mt-2 max-w-sm text-paper/75">
              Full-stack software, integrations and automation, shipped to production.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium text-paper/80">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={linkUnderline}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={profile.resume} target="_blank" rel="noreferrer" className={linkUnderline}>
                  Resume
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* big name */}
        <div className="flex justify-center py-12 sm:py-16">
          <p
            aria-label={profile.name}
            className="relative flex select-none font-display text-[min(18vw,11rem)] leading-[0.85]"
          >
            {[...firstName].map((ch, i) => (
              <span
                key={i}
                aria-hidden
                className="reveal-step inline-block"
                style={{ "--i": i * 0.6 } as CSSProperties}
              >
                <span
                  className="hero-letter"
                  style={
                    {
                      "--c": LETTER_COLORS[i % LETTER_COLORS.length],
                      "--r": `${TILTS[i % TILTS.length]}deg`,
                      "--y": `${LIFTS[i % LIFTS.length] / 100}em`,
                    } as CSSProperties
                  }
                >
                  {ch}
                </span>
              </span>
            ))}

            {STARS.map((s) => (
              <svg
                key={s.className}
                viewBox="0 0 24 24"
                aria-hidden
                className={`pointer-events-none absolute ${s.className}`}
              >
                <path
                  className="hero-twinkle"
                  style={{ "--d": s.delay } as CSSProperties}
                  d={STAR_PATH}
                  fill={s.fill}
                />
              </svg>
            ))}
          </p>
        </div>

        <div className="flex flex-col-reverse items-center gap-5 border-t border-paper/20 pt-6 text-sm text-paper/65 sm:flex-row sm:justify-between">
          <p>
            &copy; <CopyrightYear /> {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="flex size-10 items-center justify-center rounded-xl bg-paper/10 text-paper transition duration-300 hover:-translate-y-1 hover:-rotate-6 hover:bg-sun hover:text-night"
              >
                <Icon className="size-[18px]" />
              </a>
            ))}
            <a
              href="#home"
              className="group ml-2 inline-flex items-center gap-1.5 rounded-full bg-paper/10 px-4 py-2 font-semibold text-paper transition hover:bg-sun hover:text-night"
            >
              Back to top
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="size-4 transition duration-300 group-hover:-translate-y-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
