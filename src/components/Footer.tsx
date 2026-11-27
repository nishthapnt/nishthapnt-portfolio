import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { navLinks, profile } from "@/data/portfolio";

// Cached so the year is fixed into the prerendered page (Cache Components
// forbids reading the clock during prerender).
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  const socials = [
    { label: "GitHub", href: profile.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
    { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon },
  ];

  return (
    <footer className="mt-2.5 bg-frame px-5 pb-8 pt-14 text-cream sm:mt-4 sm:px-10 sm:pt-16 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-4xl sm:text-5xl">{profile.name}</p>
            <p className="mt-2 max-w-sm text-cream/75">
              Full-stack software, integrations and automation, shipped to production.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-cream/80 transition hover:text-sun">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={profile.resume} target="_blank" rel="noreferrer" className="text-cream/80 transition hover:text-sun">
                  Resume
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center gap-5 border-t border-cream/20 pt-6 text-sm text-cream/65 sm:flex-row sm:justify-between">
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
                className="flex size-10 items-center justify-center rounded-xl bg-cream/10 text-cream transition hover:-translate-y-0.5 hover:bg-sun hover:text-ink"
              >
                <Icon className="size-[18px]" />
              </a>
            ))}
            <a
              href="#home"
              className="ml-2 rounded-full bg-cream/10 px-4 py-2 font-semibold text-cream transition hover:bg-sun hover:text-ink"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
