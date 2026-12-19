"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/lib/data";

export function SkillBars({ skills, color }: { skills: Skill[]; color: string }) {
  const barColor =
    color === "violet"
      ? "from-violet-500 to-fuchsia-400"
      : color === "cyan"
        ? "from-cyan-500 to-sky-400"
        : color === "lime"
          ? "from-lime-500 to-emerald-400"
          : "from-amber-500 to-orange-400";

  return (
    <div className="space-y-5">
      {skills.map((skill, i) => (
        <div key={skill.name}>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm font-medium text-slate-200">{skill.name}</p>
            <span className="font-mono text-xs text-slate-500">{skill.level}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${barColor}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, delay: i * 0.06, ease: "easeOut" }}
            />
          </div>
          {skill.note && <p className="mt-1.5 text-xs text-slate-500">{skill.note}</p>}
        </div>
      ))}
    </div>
  );
}
