import About from "@/components/About";
import Contact from "@/components/Contact";
import Designs from "@/components/Designs";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Milestones from "@/components/Milestones";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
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
