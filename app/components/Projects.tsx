// src/components/Projects.tsx
"use client";

import Image from "next/image";
import React, { useEffect, useState, useSyncExternalStore } from "react";
import {
  motion,
  AnimatePresence,
  useDragControls,
  useReducedMotion,
} from "framer-motion";
import { projects } from "../data/projects";
import { Icons } from "./ui/icons";
import { CategoryTheme, Project } from "../types";
import FadeUp from "./animations/FadeUp";
import { useSpotlight } from "../hooks/useSpotlight";

// Kulay ng category dot (galing sa `categoryTheme` ng bawat project)
const categoryDot: Record<CategoryTheme, string> = {
  emerald: "bg-emerald-500 dark:bg-emerald-400",
  blue: "bg-blue-500 dark:bg-blue-400",
  amber: "bg-amber-500 dark:bg-amber-400",
  neutral: "bg-brand-muted",
};

// Phone = bottom sheet, sm pataas = centered modal
const MOBILE_QUERY = "(max-width: 639px)";
const subscribeMobile = (callback: () => void) => {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

function CategoryPill({ project }: { project: Project }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 text-[10px] font-mono border border-brand-border px-2 py-0.5 rounded-full text-brand-muted">
      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0 ${categoryDot[project.categoryTheme]}`}
      />
      {project.category}
    </span>
  );
}

function TechTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="text-[10px] font-mono text-brand-muted bg-brand-card px-1.5 py-0.5 rounded-md border border-brand-border"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export default function Projects() {
  // State para sa napiling project na i-pe-preview
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const spotlight = useSpotlight();
  const dragControls = useDragControls();
  const reduceMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );

  const closePreview = () => setSelectedProject(null);

  // Escape para isara + i-lock ang page scroll habang bukas ang preview
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  const sheetMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : isMobile
      ? { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } }
      : {
          initial: { opacity: 0, scale: 0.96, y: 8 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, scale: 0.96, y: 8 },
        };

  return (
    <section id="projects" className="space-y-4 scroll-mt-20">
      <FadeUp className="flex items-center justify-between">
        <h2 className="text-xs font-mono tracking-wider text-brand-muted uppercase">
          <span className="text-emerald-600 dark:text-emerald-400">02</span> —
          Featured Projects
        </h2>
        <span className="text-xs font-mono text-brand-muted">
          {projects.length} Works
        </span>
      </FadeUp>

      {/* Project Cards List */}
      <div className="space-y-4">
        {projects.map((project: Project, index: number) => (
          <FadeUp key={project.id} delay={index * 75}>
            <motion.div
              role="button"
              tabIndex={0}
              aria-label={`Preview ${project.title}`}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              {...spotlight}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.975 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="spotlight-card group flex flex-col sm:flex-row gap-3.5 sm:gap-4 items-start -mx-3 p-3 rounded-[14px] hover:bg-brand-card/60 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-emerald-500"
            >
              <span className="spotlight-light" />

              {/* Thumbnail: buong image (walang crop), full-width sa phone, nasa gilid sa desktop */}
              {project.imageSrc && (
                <div className="w-full sm:w-40 rounded-[12px] ring-1 ring-black/5 dark:ring-white/[0.06] bg-brand-card overflow-hidden shrink-0">
                  <Image
                    src={project.imageSrc}
                    alt=""
                    width={project.imageWidth}
                    height={project.imageHeight}
                    sizes="(min-width: 640px) 160px, 100vw"
                    className="block w-full h-auto group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              )}

              {/* Details */}
              <div className="space-y-2 flex-1 min-w-0 w-full">
                <h3 className="text-[15px] leading-snug font-semibold tracking-tight text-brand-light group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <CategoryPill project={project} />
                <p className="text-xs text-brand-muted leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <TechTags tags={project.tags} />
                <span className="inline-flex items-center gap-1 pt-0.5 text-[10.5px] font-mono text-brand-muted group-hover:text-brand-light group-hover:gap-2 transition-all">
                  Preview <Icons.arrowRight className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>

      {/* Project Preview: bottom sheet sa phone, modal sa desktop */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-preview"
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4"
            initial={{ opacity: 1 }}
            exit={{ opacity: 1 }}
          >
            {/* Backdrop — tap para isara */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={closePreview}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-preview-title"
              {...sheetMotion}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              drag={isMobile && !reduceMotion ? "y" : false}
              dragListener={false}
              dragControls={dragControls}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 100 || info.velocity.y > 500) {
                  closePreview();
                }
              }}
              className="relative w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-2xl border border-b-0 sm:border-b border-brand-border bg-brand-bg px-5 pt-2 sm:pt-5 pb-[calc(env(safe-area-inset-bottom,0px)+1.25rem)] sm:pb-5 space-y-4 shadow-2xl"
            >
              {/* Drag handle (phone lang) — i-swipe pababa para isara */}
              <div
                onPointerDown={(e) => dragControls.start(e)}
                className="sm:hidden -mx-5 flex justify-center pt-1 pb-2 touch-none cursor-grab"
                aria-hidden="true"
              >
                <span className="h-1.5 w-10 rounded-full bg-brand-border" />
              </div>

              {/* Header & Close Button */}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <h3
                    id="project-preview-title"
                    className="text-lg leading-snug font-bold tracking-tight text-brand-light"
                  >
                    {selectedProject.title}
                  </h3>
                  <CategoryPill project={selectedProject} />
                </div>
                <button
                  onClick={closePreview}
                  aria-label="Close preview"
                  className="shrink-0 p-2 rounded-lg border border-brand-border text-brand-muted hover:text-brand-light hover:bg-brand-card active:scale-90 transition-all"
                >
                  <Icons.close className="w-4 h-4" />
                </button>
              </div>

              {/* Full Image Display */}
              {selectedProject.imageSrc && (
                <div className="rounded-[14px] border border-brand-border overflow-hidden bg-brand-card flex items-center justify-center">
                  <Image
                    src={selectedProject.imageSrc}
                    alt={selectedProject.title}
                    width={selectedProject.imageWidth}
                    height={selectedProject.imageHeight}
                    sizes="(min-width: 640px) 640px, 100vw"
                    className="w-full h-auto max-h-80 object-contain"
                  />
                </div>
              )}

              {/* Description & Links */}
              <p className="text-[13px] text-brand-muted leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-brand-border">
                <TechTags tags={selectedProject.tags} />

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-brand-light text-brand-bg hover:opacity-90 active:scale-95 transition-all"
                    >
                      <Icons.external className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl active:scale-95 transition-all ${
                        selectedProject.liveUrl
                          ? "border border-brand-border text-brand-light hover:bg-brand-card"
                          : "bg-brand-light text-brand-bg hover:opacity-90"
                      }`}
                    >
                      <Icons.github className="w-4 h-4" />
                      View Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
