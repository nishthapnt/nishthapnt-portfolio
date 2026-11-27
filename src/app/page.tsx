import About from "@/components/About";
import Contact from "@/components/Contact";
import Designs from "@/components/Designs";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Milestones from "@/components/Milestones";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import { education, profile, skillGroups } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

// Structured data so search engines can show a richer result for the name.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl.toString(),
  image: new URL("/opengraph-image", siteUrl).toString(),
  sameAs: [profile.github, profile.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Nainital", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education[0].school },
  knowsAbout: skillGroups.flatMap((g) => g.skills).slice(0, 20),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // escape "<" so the JSON can never close the script tag early
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main className="flex-1">
        <Hero />
        {/* the rest of the page is one cream sheet inside the same navy frame */}
        <div className="px-2.5 sm:px-4">
          <div className="overflow-hidden rounded-[22px] bg-cream shadow-[0_20px_60px_-20px_rgb(0_0_0/0.45)] sm:rounded-[34px]">
            <About />
            <Experience />
            <Projects />
            <Milestones />
            <Designs />
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
