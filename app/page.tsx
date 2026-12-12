import About from "./components/About";
import FadeIn from "./components/animations/FadeIn";
import FadeUp from "./components/animations/FadeUp";
import Certificates from "./components/Certifications";
import EducationPage from "./components/EducationPage";
import MobileNav from "./components/MobileNav";
import Projects from "./components/Projects";
import Sidebar from "./components/Sidebar";
import TechStack from "./components/TechStack";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-20 pb-10 lg:py-16 lg:flex lg:gap-16 items-start">
      <FadeIn
        delay={0.1}
        className="w-full lg:w-1/3 lg:shrink-0 lg:sticky lg:top-16"
      >
        <Sidebar />
      </FadeIn>

      <main className="w-full lg:w-2/3 space-y-12 mt-10 lg:mt-0">
        <FadeIn delay={0.2}>
          <About />
        </FadeIn>

        <Projects />
        <Certificates />
        <TechStack />

        <FadeUp>
          <footer className="pt-6 border-t border-brand-border flex items-center justify-between text-xs font-mono text-brand-muted">
            <p>Built with passion and curiosity.</p>
            <p>© 2026 Annol</p>
          </footer>
        </FadeUp>
      </main>
      <MobileNav />
    </div>
  );
}
