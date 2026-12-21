"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, ExternalLink, Sparkles } from "lucide-react";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { briefUrl, profile } from "@/lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.21, 0.47, 0.32, 0.97] as [number, number, number, number] } },
};

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 sm:pt-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/[0.07] blur-[120px]" />

      <div className="container-shell relative grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div variants={container} initial="hidden" animate="visible" className="relative z-10">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2 text-xs font-medium text-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <motion.p variants={item} className="mt-8 font-mono text-sm text-violet-300/80">
            <span className="text-slate-500">// </span>Bonjour, je suis
          </motion.p>

          <motion.h1 variants={item} className="mt-3 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block text-white">{profile.shortName}</span>
            <span className="mt-2 block text-gradient bg-[length:200%_auto] animate-gradient-shift">
              {profile.role}
            </span>
            <span className="mt-1 block text-2xl font-medium text-slate-400 sm:text-3xl">
              & ingénieur IA agentique
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-7 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.headline} Du back-end Django au front-end Next.js, en passant par les systèmes multi-agents et la formation.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href={briefUrl} target="_blank" rel="noreferrer" className="btn-primary group">
              Demander un devis
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link href="/projets" className="btn-ghost group">
              Voir mes projets
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/devis" className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-medium text-slate-400 transition-colors hover:text-white">
              Comment ça marche ?
              <Sparkles className="h-4 w-4 text-violet-300" />
            </Link>
            <a
              href="/cv_klaus_samba_gloire_japhet_v3.pdf"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              <Download className="h-4 w-4" />
              CV
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/8 pt-7">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-xs text-slate-500">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.25, ease: "easeOut" }}
          className="relative h-[340px] w-full sm:h-[440px] lg:h-[620px]"
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16),transparent_65%)]" />
          <SceneCanvas />

          <div className="pointer-events-none absolute inset-0 z-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="absolute inset-4"
            >
              <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-orange-400/40" />
              <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-cyan-400/40" />
              <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-orange-400/40" />
              <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-cyan-400/40" />

              <div className="absolute left-0 top-0 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                sys.online
              </div>
              <div className="absolute right-0 top-0 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                3 devices / 1 codebase
              </div>
              <div className="absolute bottom-0 left-0 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                responsive.engine · v2.6
              </div>
              <div className="absolute bottom-0 right-0 flex items-end gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.span
                    key={i}
                    animate={{ height: [4, 12, 4] }}
                    transition={{ duration: 0.9 + i * 0.15, repeat: Infinity, ease: "easeInOut" }}
                    className="w-0.5 rounded-full bg-orange-400/70"
                  />
                ))}
              </div>
            </motion.div>

            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-[#080a12]/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
              responsive.system · live sync
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-600">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-violet-400/70" />
        </motion.div>
      </div>
    </section>
  );
}
