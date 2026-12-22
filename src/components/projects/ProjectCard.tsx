"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties, MouseEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Project } from "@/lib/data";

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  const techTagClass = compact ? "tag !px-2.5 !py-1 !text-[10px]" : "tag";

  return (
    <Link
      href={`/projets/${project.slug}`}
      onMouseMove={handleMove}
      style={{ "--glow": project.glow } as CSSProperties}
      className={`card-shine card-hover glass group relative flex h-full flex-col overflow-hidden ${
        compact ? "rounded-2xl" : "rounded-3xl"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent" />

      <div
        className={`relative w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#080b14] ${
          compact ? "aspect-[16/7]" : "aspect-[16/9]"
        }`}
      >
        <Image
          src={project.preview}
          alt={`Aperçu de ${project.title}`}
          fill
          sizes={compact ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 768px) 100vw, 50vw"}
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b14]/85 via-transparent to-transparent" />
        <span className="on-image on-image-badge absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#080b14]/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-300 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: project.glow }} />
          Aperçu
        </span>
      </div>

      <div className={`relative flex flex-1 flex-col ${compact ? "p-3 sm:p-4" : "p-6 sm:p-7"}`}>
        <div className="flex items-start justify-between">
          <span
            className={`flex items-center justify-center border border-white/15 bg-[#0c0e19]/70 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 ${
              compact ? "h-8 w-8 rounded-xl" : "h-11 w-11 rounded-2xl"
            }`}
            style={{ color: project.glow }}
          >
            <Icon name={project.icon} className={compact ? "h-4 w-4" : "h-5 w-5"} />
          </span>
          <span className="flex items-center gap-2">
            <span className="tag !text-[10px]">{project.year}</span>
            <span
              className={`flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition-all duration-300 group-hover:border-white/30 group-hover:text-white ${
                compact ? "h-7 w-7" : "h-8 w-8"
              }`}
            >
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </div>

        <div className={`flex-1 ${compact ? "mt-3" : "mt-6"}`}>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: project.glow }}>
            {project.category}
          </p>
          <h3
            className={
              compact
                ? "mt-1.5 font-display text-base font-bold text-white"
                : "mt-2 font-display text-xl font-bold text-white sm:text-2xl"
            }
          >
            {project.title}
          </h3>
          <p className={`mt-1.5 font-medium text-slate-300 ${compact ? "text-xs" : "text-sm"}`}>{project.subtitle}</p>
          <p
            className={`${compact ? "mt-2 line-clamp-2 text-xs" : "mt-3 line-clamp-3 text-sm"} leading-relaxed text-slate-400`}
          >
            {project.summary}
          </p>
        </div>

        <div
          className={`flex flex-wrap border-t border-white/8 ${
            compact ? "mt-3 gap-1.5 pt-3" : "mt-6 gap-2 pt-5"
          }`}
        >
          {project.stack.slice(0, compact ? 2 : 4).map((tech) => (
            <span key={tech} className={techTagClass}>
              {tech}
            </span>
          ))}
          {project.stack.length > (compact ? 2 : 4) && (
            <span className={techTagClass}>+{project.stack.length - (compact ? 2 : 4)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
