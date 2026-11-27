"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { MenuIcon, XIcon } from "@/components/icons";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * Floating pill nav. Hidden while the hero is on screen (the hero has its own
 * top bar), then slides in and tracks which section is being read.
 */
export default function Nav() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  // Slide the dark pill under whichever link is current.
  useLayoutEffect(() => {
    const place = () => {
      const pill = pillRef.current;
      const list = listRef.current;
      const link = list?.querySelector<HTMLElement>("a[aria-current]");
      if (!pill || !list) return;
      if (!link) {
        pill.style.opacity = "0";
        return;
      }
      // measure against the list (links sit in positioned <li>s above the pill)
      const l = link.getBoundingClientRect();
      const box = list.getBoundingClientRect();
      pill.style.opacity = "1";
      pill.style.width = `${l.width}px`;
      pill.style.height = `${l.height}px`;
      pill.style.transform = `translate(${l.left - box.left}px, ${l.top - box.top}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  useEffect(() => {
    const hero = document.getElementById("home");
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
        if (entry.isIntersecting) setOpen(false);
      },
      { threshold: 0.08 },
    );
    if (hero) heroObserver.observe(hero);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of navLinks) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }
    return () => {
      heroObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-3 z-50 flex justify-center px-3 transition duration-300 sm:top-5 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-[150%] opacity-0"
      }`}
      inert={!visible}
    >
      <nav
        aria-label="Sections"
        className="sticker relative flex w-full max-w-3xl items-center justify-between gap-2 rounded-full bg-cream/95 py-1.5 pl-2 pr-1.5 backdrop-blur"
      >
        <a
          href="#home"
          className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 font-display text-lg leading-none"
        >
          <Image
            src="/images/face.webp"
            alt=""
            width={64}
            height={64}
            loading="eager"
            className="size-8 rounded-full"
          />
          <span className="sr-only sm:not-sr-only">Nishtha</span>
        </a>

        <ul
          ref={listRef}
          className="relative hidden items-center gap-0.5 text-[15px] font-medium md:flex"
        >
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-full bg-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none"
          />
          {navLinks.map((l) => (
            <li key={l.id} className="relative">
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className="block rounded-full px-3.5 py-2 transition-colors duration-300 hover:bg-ink/10 aria-[current]:text-cream aria-[current]:hover:bg-transparent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <ThemeToggle className="size-9 rounded-full hover:bg-ink/10" />
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-sun px-4 py-1.5 text-[15px] font-semibold text-night transition hover:bg-coral hover:text-paper"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-9 items-center justify-center rounded-full bg-ink/5 md:hidden"
          >
            {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>

        {open && (
          <ul
            id="mobile-menu"
            className="sticker absolute inset-x-0 top-[calc(100%+0.6rem)] flex flex-col rounded-3xl bg-cream p-2 text-lg font-medium md:hidden"
          >
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.id ? "true" : undefined}
                  className="block rounded-2xl px-4 py-2.5 aria-[current]:bg-ink aria-[current]:text-cream"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
