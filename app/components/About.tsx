import React from "react";
import { FiMapPin } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";

export default function About() {
  return (
    <section id="about" className="space-y-4 scroll-mt-20">
      {/* Mobile-only header (nakatago sa desktop dahil nasa Sticky Sidebar na) */}
      <h2 className="text-xs font-mono tracking-wider text-brand-muted uppercase lg:hidden">
        <span className="text-emerald-600 dark:text-emerald-400">00</span> —
        About
      </h2>

      {/* Main Bio Paragraph */}
      <div className="space-y-3 text-sm text-brand-light/90 leading-relaxed">
        <p>
          I graduated with a{" "}
          <LuGraduationCap
            aria-hidden="true"
            className="inline-block h-[1.1em] w-[1.1em] -translate-y-px align-middle text-brand-muted"
          />{" "}
          <strong className="font-medium text-brand-light">
            BS in Information Technology
          </strong>{" "}
          from{" "}
          <strong className="font-medium text-brand-light">
            Western Mindanao State University
          </strong>
          , and I&apos;m based in{" "}
          <FiMapPin
            aria-hidden="true"
            className="inline-block h-[1.05em] w-[1.05em] -translate-y-px align-middle text-brand-muted"
          />{" "}
          <strong className="font-medium text-brand-light">
            Zamboanga City
          </strong>
          , Philippines. I enjoy creating simple, functional, and
          user-friendly digital experiences. I like turning ideas into real
          products while continuously improving my skills through every
          project I build.
        </p>
        <p>
          I&apos;m passionate about learning new technologies, exploring
          creative solutions, and building applications that are useful and
          enjoyable to use.
        </p>
      </div>
    </section>
  );
}
