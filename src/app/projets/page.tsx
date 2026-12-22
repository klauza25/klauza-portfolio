import type { Metadata } from "next";
import { ArrowUpRight, Check, Lightbulb, Layers, Rocket } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { deployedSites } from "@/lib/data";
import { readContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Projets de Klaus Samba : Univers Academy, ProjectBrief, Estim For Santé, Big Shop BZ, AFAS, portail du ministère du Tourisme et bien d'autres.",
};

const method = [
  { icon: Lightbulb, title: "Comprendre", text: "Clarifier le besoin, les utilisateurs et les contraintes avant d'écrire la première ligne." },
  { icon: Layers, title: "Concevoir", text: "Modéliser les données, découper les modules et choisir la stack adaptée." },
  { icon: Rocket, title: "Livrer", text: "Développer, tester, déployer et itérer avec des retours concrets." },
];

export default async function ProjectsPage() {
  const { projects } = await readContent();

  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Projets"
        title={
          <>
            Des produits qui <span className="text-gradient">résolvent des problèmes</span>.
          </>
        }
        description="Du back-office métier au questionnaire intelligent : chaque projet part d'un besoin réel et se termine par un livrable utilisable."
      />

      <section className="pb-16 pt-8 sm:pb-20">
        <div className="projects-shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 pb-6">
              <p className="eyebrow">{projects.length} projets sélectionnés</p>
              <p className="font-mono text-xs text-slate-500">Cliquez sur une carte pour le cas d&apos;étude complet</p>
            </div>
          </Reveal>
          <div className="mt-6">
            <ProjectGallery projects={projects} />
          </div>
        </div>
      </section>

      <section className="pb-20 pt-0">
        <div className="projects-shell">
          <Reveal>
            <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">Réalisations en ligne</p>
                  <h2 className="mt-3 font-display text-2xl font-bold text-white">Tous les sites déployés.</h2>
                </div>
                <span className="tag">{deployedSites.length} URLs actives</span>
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {deployedSites.map((site) => (
                  <a
                    key={site.url}
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-white/[0.05]"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-slate-200">{site.label}</span>
                      <span className="block truncate font-mono text-[10px] text-slate-500">{site.url.replace(/^https?:\/\//, "")}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="projects-shell">
          <div className="grid gap-5 md:grid-cols-3">
            {method.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="glass h-full rounded-3xl p-7">
                  <step.icon className="h-6 w-6 text-violet-300" />
                  <span className="mt-4 block font-mono text-xs text-slate-600">0{i + 1}</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <div className="glass flex flex-col items-start justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <p className="text-sm leading-relaxed text-slate-300">
                  Chaque projet est documenté : contexte, difficulté, approche, fonctionnalités et stack technique.
                </p>
              </div>
              <Link href="/contact" className="btn-ghost shrink-0 !py-3">
                Parler d&apos;un projet <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
