"use client";

import { useId, useState, type ReactNode } from "react";

/**
 * Hides its children behind a "Show more" toggle. The children are rendered
 * on the server and only revealed here, so the hidden cards stay static HTML.
 */
export default function ShowMore({
  children,
  footer,
}: {
  children: ReactNode;
  footer?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
      <div id={id} hidden={!open}>
        {children}
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="sticker-sm inline-flex items-center gap-2 rounded-full bg-surface px-6 py-3 font-semibold transition hover:-translate-y-0.5 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hoodie"
        >
          {open ? "Show fewer projects" : "Show more projects"}
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className={`size-4 transition ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        {footer}
      </div>
    </>
  );
}
