"use client";

import Image from "next/image";
import { useState, type CSSProperties, type FormEvent } from "react";
import SectionHeading from "@/components/SectionHeading";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon, STAR_PATH } from "@/components/icons";
import { profile } from "@/data/portfolio";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "peer w-full rounded-xl border border-ink/10 bg-cream px-4 py-3 text-base transition placeholder:text-ink/40 hover:border-ink/25 focus:border-transparent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-sun/70 user-invalid:border-coral/70 dark:border-white/12 dark:bg-white/[0.04] dark:hover:border-white/25 dark:focus:bg-white/[0.07] dark:user-invalid:border-coral/70";

/* shown under a field only after the visitor has touched it and left it invalid */
const hint = "mt-1.5 hidden text-sm font-medium text-coral peer-user-invalid:block";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Clipboard API blocked (permissions, insecure origin): older fallback.
      const t = document.createElement("textarea");
      t.value = profile.email;
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.append(t);
      t.select();
      const ok = document.execCommand("copy");
      t.remove();
      if (!ok) return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(profile.formspree, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t-2 border-dashed border-ink/20 px-5 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          kicker="Contact"
          before="Get in"
          highlight="touch"
          color="var(--color-coral)"
        >
          <p>
            I am looking for engineering roles where I build directly with
            the people who will use the software, including forward-deployed
            and integration work. Send a message and I will respond within one
            to two business days.
          </p>
        </SectionHeading>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* info card */}
          <div
            className="reveal-step sticker relative flex flex-col overflow-hidden rounded-3xl bg-frame p-7 text-paper ring-1 ring-white/10 sm:p-10"
            style={{ "--i": 0 } as CSSProperties}
          >
            {/* same twinkling stars as around the hero lettering */}
            {[
              { className: "right-8 top-8 size-7", fill: "var(--color-sun)", delay: "0s" },
              { className: "right-20 top-[4.5rem] hidden size-4 sm:block", fill: "var(--color-coral)", delay: "0.9s" },
              { className: "right-12 top-28 hidden size-3 sm:block", fill: "var(--color-pink)", delay: "1.6s" },
            ].map((star) => (
              <svg
                key={star.className}
                viewBox="0 0 24 24"
                aria-hidden
                className={`pointer-events-none absolute ${star.className}`}
              >
                <path
                  className="hero-twinkle"
                  style={{ "--d": star.delay } as CSSProperties}
                  d={STAR_PATH}
                  fill={star.fill}
                />
              </svg>
            ))}

            <p className="mb-7 inline-flex w-fit items-center gap-2 rounded-full bg-paper/10 px-3 py-1 text-sm font-semibold">
              <span className="size-2 rounded-full bg-[#9bc25a]" />
              Open to engineering roles
            </p>

            <ul className="relative space-y-5">
              <li>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">Email</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-lg font-semibold underline decoration-sun decoration-2 underline-offset-4 hover:text-sun sm:text-xl"
                  >
                    <MailIcon className="size-5" /> {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full bg-paper/10 px-3 py-1 text-sm font-semibold transition hover:bg-sun hover:text-night"
                  >
                    {copied ? (
                      <svg viewBox="0 0 24 24" aria-hidden className="pop-in size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" aria-hidden className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="12" height="12" rx="2.5" />
                        <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
                      </svg>
                    )}
                    <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </li>
              <li>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">Location</p>
                <p className="mt-1 inline-flex items-center gap-2 text-lg font-semibold sm:text-xl">
                  <MapPinIcon className="size-5" /> {profile.location}
                </p>
              </li>
            </ul>

            <ul className="relative mt-7 flex flex-wrap gap-3">
              {[
                { label: "GitHub", href: profile.github, Icon: GitHubIcon },
                { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
                { label: "Resume", href: profile.resume, Icon: FileIcon },
              ].map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 font-semibold transition hover:-translate-y-0.5 hover:bg-sun hover:text-night"
                  >
                    <Icon className="size-4" /> {label}
                  </a>
                </li>
              ))}
            </ul>

            <Image
              src="/images/doodle.webp"
              alt="Line drawing of Nishtha sketching a paper plane in flight"
              width={900}
              height={807}
              sizes="(max-width: 1024px) 80vw, 420px"
              className="float relative mx-auto mt-8 w-full max-w-[15rem] sm:-mb-10 sm:max-w-sm"
            />
          </div>

          {/* form */}
          <form
            onSubmit={onSubmit}
            action={profile.formspree}
            method="POST"
            className="reveal-step sticker flex flex-col gap-5 rounded-3xl bg-surface/80 p-7 sm:p-10 dark:bg-surface dark:ring-1 dark:ring-white/10"
            style={{ "--i": 1 } as CSSProperties}
          >
            {/* spam trap: hidden from people, filled in by bots, dropped by Formspree */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block font-semibold">
                  Name
                </label>
                <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
                <p className={hint}>Please add your name.</p>
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block font-semibold">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={field}
                />
                <p className={hint}>Please enter a valid email address.</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col">
              <label htmlFor="message" className="mb-2 block font-semibold">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Briefly describe the role, project or opportunity"
                className={`${field} flex-1 resize-y`}
              />
              <p className={hint}>Please add a short message.</p>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="sticker group inline-flex items-center justify-center gap-2.5 rounded-xl bg-coral px-6 py-3.5 text-lg font-bold text-white transition hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send message"}
              {status === "sending" ? (
                <svg viewBox="0 0 24 24" aria-hidden className="size-5 animate-spin" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                  <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              ) : (
                /* paper plane takes off on hover */
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden
                  className="size-5 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:-rotate-12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21.5 2.5 10.8 13.2M21.5 2.5l-6.8 19-3.9-8.3-8.3-3.9 19-6.8Z" />
                </svg>
              )}
            </button>

            <p role="status" aria-live="polite" className="min-h-6 text-center text-[15px] font-medium">
              {status === "sent" && (
                <span className="inline-flex items-center gap-2 text-leaf">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden
                    className="pop-in size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" strokeWidth="2" />
                    <path className="tick-draw" d="m7.5 12.5 3 3 6-6.5" />
                  </svg>
                  Thank you. Your message has been sent.
                </span>
              )}
              {status === "error" && (
                <span className="text-coral">
                  Something went wrong. Please email me at {profile.email} instead.
                </span>
              )}
              {status === "idle" && <span className="text-ink/55">Typical response time: one to two business days.</span>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
