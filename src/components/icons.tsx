import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export const GitHubIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </Base>
);

export const LinkedInIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </Base>
);

export const MailIcon = (p: IconProps) => (
  <Base {...p}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Base>
);

export const ArrowUpRightIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Base>
);

export const MapPinIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </Base>
);

export const FileIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M8 13h8M8 17h5" />
  </Base>
);

export const GradCapIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M22 10 12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c3 2.5 9 2.5 12 0v-5M22 10v6" />
  </Base>
);

export const XIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Base>
);

export const MenuIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Base>
);

/** Rounded 5-point star used around the hero lettering and portrait. */
export const STAR_PATH =
  "M10.95 3.87Q12.00 1.80 13.05 3.87L14.57 6.85Q15.29 8.27 16.87 8.52L20.17 9.04Q22.46 9.40 20.82 11.04L18.46 13.40Q17.33 14.53 17.58 16.11L18.10 19.41Q18.47 21.70 16.40 20.64L13.42 19.13Q12.00 18.40 10.58 19.13L7.60 20.64Q5.53 21.70 5.90 19.41L6.42 16.11Q6.67 14.53 5.54 13.40L3.18 11.04Q1.54 9.40 3.83 9.04L7.13 8.52Q8.71 8.27 9.43 6.85Z";

/** Little 4-point sparkle used as a bullet / decoration. */
export const SparkleIcon = ({ fill = "currentColor", ...p }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden {...p}>
    <path
      d="M12 1.5c.9 6.1 3.2 8.6 10.5 10.5-7.3 1.9-9.6 4.4-10.5 10.5-.9-6.1-3.2-8.6-10.5-10.5 7.3-1.9 9.6-4.4 10.5-10.5z"
      fill={fill}
    />
  </svg>
);
