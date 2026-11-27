"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import SectionHeading from "@/components/SectionHeading";
import { GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from "@/components/icons";
import { profile } from "@/data/portfolio";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-ink/10 bg-cream px-4 py-3 text-base transition placeholder:text-ink/40 focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral/60";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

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
          <div className="reveal sticker relative flex flex-col overflow-hidden rounded-3xl bg-frame p-7 text-cream sm:p-10">
            <ul className="space-y-5">
              <li>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/60">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 inline-flex items-center gap-2 text-lg font-semibold underline decoration-sun decoration-2 underline-offset-4 hover:text-sun sm:text-xl"
                >
                  <MailIcon className="size-5" /> {profile.email}
                </a>
              </li>
              <li>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/60">Location</p>
                <p className="mt-1 inline-flex items-center gap-2 text-lg font-semibold sm:text-xl">
                  <MapPinIcon className="size-5" /> {profile.location}
                </p>
              </li>
            </ul>

            <ul className="mt-7 flex gap-3">
              {[
                { label: "GitHub", href: profile.github, Icon: GitHubIcon },
                { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
              ].map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 font-semibold transition hover:bg-sun hover:text-ink"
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
              className="mx-auto mt-8 w-full max-w-sm sm:-mb-10"
            />
          </div>

          {/* form */}
          <form
            onSubmit={onSubmit}
            action={profile.formspree}
            method="POST"
            className="reveal sticker flex flex-col gap-5 rounded-3xl bg-white/80 p-7 sm:p-10"
          >
            <div>
              <label htmlFor="name" className="mb-2 block font-semibold">
                Name
              </label>
              <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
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
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="sticker rounded-xl bg-coral px-6 py-3.5 text-lg font-bold text-white transition hover:-translate-y-0.5 hover:bg-hoodie disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            <p role="status" aria-live="polite" className="min-h-6 text-center text-[15px] font-medium">
              {status === "sent" && <span className="text-leaf">Thank you. Your message has been sent.</span>}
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
