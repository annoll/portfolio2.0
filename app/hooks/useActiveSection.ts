// src/hooks/useActiveSection.ts
"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState<string>("");
  // String key para hindi mag-reset ang observers tuwing may bagong array sa bawat render
  const idsKey = sectionIds.join(",");

  useEffect(() => {
    const ids = idsKey.split(",");
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        // Ginagawang focal point ang gitna-itaas ng screen (-20% top, -65% bottom)
        { rootMargin: "-20% 0px -65% 0px" },
      );

      observer.observe(element);
      observers.push(observer);
    });

    // Ang huling section ay hindi umaabot sa focal point kapag maikli ito,
    // kaya i-activate ito kapag nasa dulo na ng page
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) setActiveSection(ids[ids.length - 1]);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, [idsKey]);

  return activeSection;
}
