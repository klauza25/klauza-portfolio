import type { Metadata } from "next";
import { ArrowRight, BrainCircuit, Database, GitBranch, Layers, Workflow } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { SkillBars } from "@/components/skills/SkillBars";
import { readContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Compétences",
  description: "Stack technique de Klaus Samba : Python, Django, React, Next.js, bases de données, IA agentique, RAG et DevOps.",
};

const pipeline = [
  { icon: BrainCircuit, title: "Raisonnement", text: "Décomposition d'objectifs, planification et choix d'outils." },
  { icon: Workflow, title: "Orchestration", text: "LangGraph, séquences et boucles d'agents spécialisés." },
  { icon: Database, title: "Mémoire & RAG", text: "Embeddings, recherche sémantique et contexte pertinent." },
  { icon: GitBranch, title: "Outils & MCP", text: "Appels d'outils, API et protocole MCP pour brancher l'IA au code." },
];

export default async function SkillsPage() {
  const { skillCategories } = await readContent();

  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Compétences"
        title={
          <>
            Mon <span className="text-gradient">arsenal technique</span>.
          </>
        }
        description="Une stack full stack solide, enrichie d'une expertise en IA agentique : du modèle de données au moteur d'agents."
      />

      <section className="section-pad pt-8">
        <div className="container-shell grid gap-5 lg:grid-cols-2">
          {skillCategories.map((category, i) => (
            <Reveal key={category.title} delay={(i % 2) * 0.1}>
              <div className="card-hover glass h-full rounded-3xl p-7 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-violet-300">
                    <Icon name={category.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">{category.title}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{category.description}</p>
                  </div>
                </div>
                <div className="mt-8">
                  <SkillBars skills={category.skills} color={category.color} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-shell">
          <SectionHeading
            index="02.2"
            eyebrow="IA Agentique"
            title={
              <>
                Un <span className="text-gradient-cyan">moteur d&apos;agents</span>, pas un simple chatbot.
              </>
            }
            description="J'assemble raisonnement, mémoire, outils et orchestration pour créer des systèmes capables d'exécuter des tâches de bout en bout."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {pipeline.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-violet-400/15 bg-gradient-to-b from-violet-500/[0.08] to-transparent p-6">
                  <span className="font-mono text-xs text-violet-400/70">0{i + 1}</span>
                  <step.icon className="mt-4 h-6 w-6 text-cyan-300 transition-transform duration-500 group-hover:scale-125" />
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <div className="glass flex flex-col items-start justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-4">
                <Layers className="mt-1 h-5 w-5 shrink-0 text-violet-300" />
                <p className="text-sm leading-relaxed text-slate-300">
                  Ces compétences sont mises en pratique dans <strong className="text-white">ProjectBrief</strong> et
                  la suite <strong className="text-white">Univers Academy</strong>, où l&apos;automatisation intelligente
                  sert avant tout des besoins métier concrets.
                </p>
              </div>
              <Link href="/projets" className="btn-ghost shrink-0 !py-3">
                Voir les projets <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
