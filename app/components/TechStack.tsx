"use client";

import { techCategories } from "../data/techStacks";
import { Icons } from "./ui/icons";
import { TechCategory, TechSkill } from "../types";
import FadeUp from "./animations/FadeUp";
import { useSpotlight } from "../hooks/useSpotlight";

export default function TechStack() {
  const spotlight = useSpotlight();
  return (
    <section id="stack" className="space-y-4 scroll-mt-20">
      {/* Section Header */}
      <FadeUp className="flex items-center justify-between">
        <h2 className="text-xs font-mono tracking-wider text-brand-muted uppercase">
          <span className="text-emerald-600 dark:text-emerald-400">03</span> —
          Tech Stack
        </h2>
        <span className="text-xs font-mono text-brand-muted">
          Tools & Frameworks
        </span>
      </FadeUp>

      <div className="space-y-3 font-mono text-xs">
        {techCategories.map((category: TechCategory, catIndex: number) => (
          <FadeUp key={category.title} delay={catIndex * 75}>
            <div
              {...spotlight}
              className="spotlight-card p-3 rounded-[14px] border border-brand-border bg-brand-card/30 space-y-2"
            >
              <span className="spotlight-light" />
              <h3 className="text-[11px] font-sans text-brand-muted uppercase tracking-wider">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill: TechSkill, skillIndex: number) => {
                  const IconComponent = skill.iconName
                    ? Icons[skill.iconName as keyof typeof Icons]
                    : null;
                  return (
                    <FadeUp
                      key={skill.name}
                      delay={catIndex * 75 + skillIndex * 45}
                    >
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-brand-border bg-brand-card text-brand-light hover:border-brand-muted active:scale-95 transition-all text-[11px]">
                        {IconComponent && (
                          <IconComponent className="w-3 h-3 text-brand-muted shrink-0" />
                        )}
                        {skill.name}
                      </span>
                    </FadeUp>
                  );
                })}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
