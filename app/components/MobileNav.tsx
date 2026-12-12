"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useTheme } from "next-themes";
import { useActiveSection } from "../hooks/useActiveSection";
import { siteConfig } from "../data/siteConfig";
import { Icons } from "./ui/icons";

const navItems = [
  { id: "about", label: "About", number: "00" },
  { id: "projects", label: "Projects", number: "01" },
  { id: "certs", label: "Certifications", number: "02" },
  { id: "stack", label: "Tech Stack", number: "03" },
];
const sectionIds = navItems.map((item) => item.id);

// Island sizes (px)
const COMPACT = { width: 200, height: 40, borderRadius: 20 };
const BUMP = { width: 232, height: 44, borderRadius: 22 };
const OPEN_MAX_WIDTH = 360;

const emptySubscribe = () => () => {};

/**
 * Dynamic Island nav (phone + tablet).
 * Compact: kasalukuyang section + scroll progress. Tap para lumaki bilang menu.
 */
export default function MobileNav() {
  const activeSection = useActiveSection(sectionIds);
  const active =
    navItems.find((item) => item.id === activeSection) ?? navItems[0];

  const [open, setOpen] = useState(false);
  const [openWidth, setOpenWidth] = useState(OPEN_MAX_WIDTH);
  const [panelHeight, setPanelHeight] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  // Saglit na lumalaki ang island tuwing magpapalit ng section ("live activity" feel)
  const [prevSection, setPrevSection] = useState(activeSection);
  const [bumping, setBumping] = useState(false);
  if (activeSection !== prevSection) {
    setPrevSection(activeSection);
    if (prevSection !== "") setBumping(true);
  }
  useEffect(() => {
    if (!bumping) return;
    const timer = setTimeout(() => setBumping(false), 650);
    return () => clearTimeout(timer);
  }, [bumping]);

  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();

  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isDark = resolvedTheme === "dark";

  // Sukatin ang menu para alam ng island kung gaano kataas lalaki
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const observer = new ResizeObserver(() =>
      setPanelHeight(panel.offsetHeight),
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  // Habang bukas: Escape, pag-scroll, o resize ay nagsasara / nag-a-adjust
  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 40) setOpen(false);
    };
    const onResize = () =>
      setOpenWidth(Math.min(OPEN_MAX_WIDTH, window.innerWidth - 24));
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const openIsland = () => {
    setOpenWidth(Math.min(OPEN_MAX_WIDTH, window.innerWidth - 24));
    setOpen(true);
  };

  const size = open
    ? { width: openWidth, height: panelHeight, borderRadius: 30 }
    : bumping
      ? BUMP
      : COMPACT;

  const spring = reduceMotion
    ? { duration: 0.15 }
    : { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.9 };
  const fade = reduceMotion ? { duration: 0.1 } : { duration: 0.2 };

  return (
    <div className="lg:hidden">
      {/* Backdrop — tap para isara */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="island-backdrop"
            className="fixed inset-0 z-40 bg-black/25 dark:bg-black/50 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>

      <div className="fixed inset-x-0 top-[calc(env(safe-area-inset-top,0px)+10px)] z-50 flex justify-center pointer-events-none">
        <motion.nav
          aria-label="Sections"
          initial={false}
          animate={size}
          transition={spring}
          className="relative overflow-hidden bg-black text-neutral-100 shadow-[0_10px_30px_rgba(0,0,0,0.25)] dark:shadow-[0_0_0_0.5px_rgba(255,255,255,0.1),0_10px_30px_rgba(0,0,0,0.6)] pointer-events-auto"
        >
          {/* ---- Compact state ---- */}
          <motion.button
            type="button"
            onClick={openIsland}
            aria-expanded={open}
            aria-label={`Current section: ${active.label}. Open navigation`}
            tabIndex={open ? -1 : 0}
            animate={
              open
                ? { opacity: 0, scale: 1.15, filter: "blur(6px)" }
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            transition={fade}
            className="absolute inset-x-0 top-0 h-10 flex items-center gap-2.5 pl-4 pr-2 text-left"
            style={{ pointerEvents: open ? "none" : "auto" }}
          >
            <span className="relative flex w-1.5 h-1.5 shrink-0">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75 motion-reduce:hidden" />
              <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </span>

            <span className="flex-1 overflow-hidden whitespace-nowrap">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={active.id}
                  className="inline-flex items-baseline gap-1.5"
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 10, filter: "blur(3px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10, filter: "blur(3px)" }
                  }
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="font-mono text-[10.5px] text-neutral-400">
                    {active.number}
                  </span>
                  <span className="text-[13px] font-semibold tracking-tight">
                    {active.label}
                  </span>
                </motion.span>
              </AnimatePresence>
            </span>

            {/* Scroll progress ring */}
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 -rotate-90 shrink-0"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                strokeWidth="2.5"
                className="stroke-white/15"
              />
              <motion.circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="stroke-emerald-400"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
          </motion.button>

          {/* ---- Expanded state (menu) ---- */}
          <motion.div
            ref={panelRef}
            inert={!open}
            animate={
              open
                ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                : { opacity: 0, scale: 0.92, filter: "blur(6px)" }
            }
            transition={open ? { ...fade, delay: 0.08 } : fade}
            className="absolute left-1/2 top-0 -translate-x-1/2 px-4 pt-[18px] pb-3.5 space-y-3.5"
            style={{ width: openWidth, pointerEvents: open ? "auto" : "none" }}
          >
            <div className="flex items-center justify-between gap-3 px-1">
              <div>
                <p className="text-[15px] font-semibold tracking-tight">
                  {siteConfig.name}
                </p>
                <p className="font-mono text-[10.5px] text-neutral-400">
                  {siteConfig.role}
                </p>
              </div>
              {siteConfig.openForWork && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-400/10 text-emerald-400 font-mono text-[10px] whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Open to work
                </span>
              )}
            </div>

            <div className="grid gap-0.5">
              {navItems.map((item) => {
                const isActive = item.id === active.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl text-[14.5px] font-medium active:scale-[0.97] active:bg-white/10 transition-all ${
                      isActive ? "bg-white/[0.07]" : ""
                    }`}
                  >
                    <span
                      className={`w-5 font-mono text-[11px] ${
                        isActive ? "text-emerald-400" : "text-neutral-500"
                      }`}
                    >
                      {item.number}
                    </span>
                    {item.label}
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    )}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 px-1">
              <div className="flex items-center gap-1 text-neutral-400">
                {siteConfig.socials.map((item) => {
                  const IconComponent =
                    Icons[item.iconName as keyof typeof Icons] ||
                    Icons.external;
                  return (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                      className="w-9 h-9 grid place-items-center rounded-xl hover:text-white hover:bg-white/10 active:scale-90 transition-all"
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>

              {mounted && (
                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs active:scale-95 transition-transform"
                >
                  {isDark ? (
                    <Icons.sun className="w-3.5 h-3.5" />
                  ) : (
                    <Icons.moon className="w-3.5 h-3.5" />
                  )}
                  {isDark ? "Light" : "Dark"}
                </button>
              )}
            </div>
          </motion.div>
        </motion.nav>
      </div>
    </div>
  );
}
