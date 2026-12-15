import About from "./components/About";
import FadeIn from "./components/animations/FadeIn";
import FadeUp from "./components/animations/FadeUp";
import Certificates from "./components/Certifications";
import EducationPage from "./components/EducationPage";
import MobileNav from "./components/MobileNav";
import Projects from "./components/Projects";
import Sidebar from "./components/Sidebar";
import TechStack from "./components/TechStack";
import { siteConfig } from "./data/siteConfig";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  description: siteConfig.bio,
  url: siteConfig.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Zamboanga City",
    addressCountry: "PH",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Western Mindanao State University",
  },
  knowsAbout: [
    "React Native",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Web development",
    "Mobile app development",
  ],
  sameAs: siteConfig.socials
    .filter((social) => social.url.startsWith("https://"))
    .map((social) => social.url),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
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

          <TechStack />
          <Projects />
          <Certificates />

          <FadeUp>
            <footer className="pt-6 border-t border-brand-border flex items-center justify-between text-xs font-mono text-brand-muted">
              <p>Built with passion and curiosity.</p>
              <p>© 2026 Annol</p>
            </footer>
          </FadeUp>
        </main>
        <MobileNav />
      </div>
    </>
  );
}
