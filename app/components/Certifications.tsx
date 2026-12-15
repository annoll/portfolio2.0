"use client";

import Image from "next/image";
import { certifications } from "../data/certifications";
import { Certification } from "../types";
import { Icons } from "./ui/icons";
import FadeUp from "./animations/FadeUp";
import { useSpotlight } from "../hooks/useSpotlight";

export default function Certifications() {
  const spotlight = useSpotlight();
  return (
    <section id="certs" className="space-y-3 scroll-mt-20">
      {/* Section Header */}
      <FadeUp className="flex items-center justify-between">
        <h2 className="text-xs font-mono tracking-wider text-brand-muted uppercase">
          <span className="text-emerald-600 dark:text-emerald-400">03</span> —
          Certifications
        </h2>
        <span className="text-xs font-mono text-brand-muted">
          {certifications.length} Completed
        </span>
      </FadeUp>

      {/* Certifications List */}
      <div className="space-y-2 font-mono text-xs">
        {certifications.map((cert: Certification, index: number) => (
          <FadeUp key={cert.id} delay={index * 75}>
            <div
              {...spotlight}
              className="spotlight-card p-3 rounded-[14px] border border-brand-border bg-brand-card/30 hover:border-brand-muted/60 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 group"
            >
              <span className="spotlight-light" />
              {/* Issuer logo — puting tile para kita ang logo sa light at dark */}
              {cert.logoSrc && (
                <span className="w-9 h-9 shrink-0 rounded-[10px] border border-brand-border bg-white grid place-items-center">
                  <Image
                    src={cert.logoSrc}
                    alt=""
                    width={18}
                    height={18}
                    className="w-[18px] h-[18px] object-contain"
                  />
                </span>
              )}

              <div className="space-y-0.5 flex-1 min-w-0">
                <p className="text-brand-light font-sans font-medium text-sm">
                  {cert.title}
                </p>
                <p className="text-brand-muted text-[11px] font-mono">
                  {cert.issuer} · {cert.year}
                </p>
              </div>

              <div className="flex items-center shrink-0">
                {cert.credentialUrl && cert.credentialUrl !== "#" && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative p-1.5 -m-1.5 rounded-md text-brand-muted hover:text-brand-light hover:bg-brand-card active:scale-90 transition-all"
                    title="View Credential"
                  >
                    <Icons.external className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
