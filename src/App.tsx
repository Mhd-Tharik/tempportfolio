// ─── App.tsx ───────────────────────────────────────────────────────────────
// Root component — assembles all portfolio sections in order.

import { AmbientBackground } from "./components/portfolio/Background";
import { Navbar }            from "./components/portfolio/Navbar";
import { Hero }              from "./components/portfolio/Hero";
import { About }             from "./components/portfolio/About";
import { Skills }            from "./components/portfolio/Skills";
import { Projects }          from "./components/portfolio/Projects";
import { Journey }           from "./components/portfolio/Journey";
import { Certifications }    from "./components/portfolio/Certifications";
import { Contact }           from "./components/portfolio/Contact";
import { Footer }            from "./components/portfolio/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen text-foreground">
      <AmbientBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
