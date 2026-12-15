"use client";

import ThemeToggle from "@/app/components/theme-toggle";
import { Icons } from "./ui/icons";
import { siteConfig as profile, siteConfig } from "../data/siteConfig";
import { useActiveSection } from "../hooks/useActiveSection";
import Link from "next/link";
import Image from "next/image";

const navItems = [
  { id: "about", label: "About", number: "00" },
  { id: "stack", label: "Tech Stack", number: "01" },
  { id: "projects", label: "Projects", number: "02" },
  { id: "certs", label: "Certifications", number: "03" },
];

const sectionIds = navItems.map((item) => item.id);

export default function Sidebar() {
  const activeSection = useActiveSection(sectionIds);
  return (
    <aside className="w-full lg:sticky lg:top-16 lg:h-[calc(100vh-8rem)] lg:flex lg:flex-col lg:justify-between mb-10 lg:mb-0">
      <div className="space-y-6">
        {/* Phone: nakagitna, photo sa taas. Desktop: photo sa tabi ng pangalan */}
        <div className="flex flex-col items-center text-center gap-3.5 lg:flex-row lg:text-left">
          <Image
            src="/images/profile.webp"
            alt={`${profile.name} profile photo`}
            width={176}
            height={176}
            priority
            className="w-[88px] h-[88px] lg:w-16 lg:h-16 rounded-full object-cover shrink-0 bg-neutral-200 dark:bg-neutral-700"
          />
          <div className="space-y-2">
            <h1 className="text-[34px] lg:text-3xl leading-[1.05] font-bold tracking-[-0.035em] text-brand-light">
              {profile.name}
            </h1>
            <p className="text-brand-muted text-sm font-mono">{profile.role}</p>
          </div>
        </div>

        <p className="text-[13px] lg:text-xs text-brand-light leading-relaxed text-center lg:text-left mx-auto lg:mx-0 max-w-[32ch] lg:max-w-none">
          {profile.bio}
        </p>

        <nav className="hidden lg:block space-y-2 pt-2 font-mono text-xs">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={`#${item.id}`}
                className={`flex items-center gap-2 transition-all duration-200 ${
                  isActive
                    ? "text-brand-light font-bold translate-x-1"
                    : "text-brand-muted hover:text-brand-light"
                }`}
              >
                <span
                  className={`transition-colors ${
                    isActive
                      ? "text-emerald-500 dark:text-emerald-400 font-bold"
                      : "text-brand-muted"
                  }`}
                >
                  {item.number} -
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-1 lg:pt-0 flex flex-col items-center gap-3 lg:items-stretch lg:block lg:space-y-4">
        {profile.openForWork && (
          <div className="inline-flex items-center gap-2 lg:px-2.5 lg:py-1 lg:rounded-full lg:border lg:border-brand-border lg:bg-brand-card text-[11px] font-mono text-emerald-600 dark:text-emerald-400 w-fit whitespace-nowrap">
            <span className="relative flex w-1.5 h-1.5 shrink-0">
              <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75 motion-reduce:hidden"></span>
              <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            </span>
            <span className="lg:hidden">Open to work</span>
            <span className="hidden lg:inline">
              Open to Entry-Level & Freelance Roles
            </span>
          </div>
        )}

        <div className="flex items-center lg:justify-between lg:border-t lg:border-brand-border lg:pt-4">
          <div className="flex items-center gap-0.5 lg:gap-3.5 text-xs font-mono text-brand-muted">
            {siteConfig.socials.map((item) => {
              const IconComponent =
                Icons[item.iconName as keyof typeof Icons] || Icons.external;
              return (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 grid place-items-center rounded-xl lg:w-auto lg:h-auto lg:rounded-none hover:text-brand-light active:bg-brand-card lg:active:bg-transparent active:scale-90 transition-all"
                  title={item.label}
                >
                  <IconComponent className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          {/* Sa phone, nasa island na ang theme switch */}
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </aside>
  );
}
