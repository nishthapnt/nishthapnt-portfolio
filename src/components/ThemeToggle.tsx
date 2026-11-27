"use client";

import { useLayoutEffect, type MouseEvent } from "react";

// Renamed when dark became the default, so choices saved under the old
// follow-the-system behaviour are ignored.
const KEY = "theme-v2";

/** Runs in <head> before first paint so a saved choice never flashes. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

// Dark unless the visitor has switched to light.
function current(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

/**
 * Sun / moon switch. The page is dark until the visitor picks light;
 * clicking saves the opposite of whatever is showing now. Both icons
 * are rendered and CSS picks one, so server and client markup always match.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  // Strict Mode's dev remount clears attributes the inline script set on <html>.
  useLayoutEffect(() => {
    try {
      const t = localStorage.getItem(KEY);
      if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
    } catch {}
  }, []);

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const next = current() === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(KEY, next);
      } catch {}
    };

    // New theme spreads out in a circle from the button, where supported.
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    const { clientX: x, clientY: y } = e;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={`group flex items-center justify-center transition ${className}`}
    >
      {/* moon: shown in light mode */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="size-[18px] transition duration-500 group-hover:-rotate-12 dark:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z" />
      </svg>
      {/* sun: shown in dark mode */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="hidden size-[18px] transition duration-500 group-hover:rotate-45 dark:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
    </button>
  );
}
