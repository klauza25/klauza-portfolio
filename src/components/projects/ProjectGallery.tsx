"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/lib/data";

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => ["Tous", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const [active, setActive] = useState("Tous");

  const filtered = active === "Tous" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`relative rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-300 ${
              active === category ? "border-violet-400/40 text-white" : "border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            {active === category && (
              <motion.span
                layoutId="filter-active"
                className="absolute inset-0 -z-10 rounded-full bg-violet-500/15"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {category}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard project={project} compact />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
