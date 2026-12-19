import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Lightbulb, Target } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { projects as defaultProjects } from "@/lib/data";
import { readContent } from "@/lib/content";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return defaultProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { projects } = await readContent();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const { projects } = await readContent();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pt-32 sm:pt-40">
      <div className={`relative overflow-hidden border-b border-white/8 bg-gradient-to-br ${project.accent}`}>
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
        <div
          className="pointer-events-none absolute -left-32 -top-40 h-[28rem] w-[28rem] rounded-full opacity-20 blur-[110px]"
          style={{ background: project.glow }}
        />
        <div className="container-shell relative py-14 sm:py-20">
          <Reveal>
            <Link href="/projets" className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Tous les projets
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <Reveal delay={0.05}>
              <div className="flex items-center gap-4">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#0b0d18]/70"
                  style={{ color: project.glow }}
                >
                  <Icon name={project.icon} className="h-6 w-6" />
                </span>
                <span className="tag">{project.category}</span>
                <span className="tag">{project.year}</span>
              </div>
              <h1 className="heading-xl mt-7 text-white">{project.title}</h1>
              <p className="mt-3 font-display text-xl text-slate-300 sm:text-2xl">{project.subtitle}</p>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400">{project.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="btn-primary group !py-3">
                    {link.label}
                    <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-5 py-3 text-xs font-medium text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" /> {project.status}
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#080b14] shadow-2xl">
                  <Image
                    src={project.preview}
                    alt={`Aperçu de ${project.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="glass rounded-2xl p-5 text-center">
                      <p className="font-display text-2xl font-bold text-white sm:text-3xl">{metric.value}</p>
                      <p className="mt-2 text-[11px] leading-tight text-slate-400">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.025] p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-violet-300" />
                  <h2 className="font-display text-xl font-bold text-white">Le défi</h2>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-slate-400">{project.challenge}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.025] p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-5 w-5 text-cyan-300" />
                  <h2 className="font-display text-xl font-bold text-white">L&apos;approche</h2>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-slate-400">{project.approach}</p>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-8">
            <div className="glass rounded-3xl p-7 sm:p-9">
              <p className="eyebrow">Vue d&apos;ensemble</p>
              <p className="mt-5 max-w-4xl text-[15px] leading-[1.85] text-slate-300">{project.description}</p>
            </div>
          </Reveal>

          <div className="mt-16">
            <p className="eyebrow">Fonctionnalités clés</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((feature, i) => (
                <Reveal key={feature.title} delay={(i % 3) * 0.07}>
                  <div className="card-hover h-full rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                    <span className="font-mono text-xs" style={{ color: project.glow }}>
                      0{i + 1}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-14">
            <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-8">
              <div>
                <p className="eyebrow">Stack technique</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag !px-4 !py-2">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-shell">
          <Link href={`/projets/${next.slug}`} className="card-hover glass group flex items-center justify-between rounded-3xl p-7 sm:p-9">
            <div>
              <p className="eyebrow">Projet suivant</p>
              <p className="mt-3 font-display text-2xl font-bold text-white">{next.title}</p>
              <p className="mt-1 text-sm text-slate-400">{next.subtitle}</p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all group-hover:border-violet-400/40 group-hover:text-white">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </div>
      </section>
    </article>
  );
}
