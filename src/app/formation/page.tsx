import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, GraduationCap, Languages, Sparkles } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { education, softSkills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Formation",
  description: "Parcours académique et certifications de Klaus Samba : Licence Génie Informatique ESTIM, bac informatique, Coursera.",
};

const continuous = [
  { icon: BookOpen, title: "Apprentissage continu", text: "Veille technologique, documentation et experimentation permanente sur les nouvelles stacks." },
  { icon: Sparkles, title: "IA & agents", text: "Approfondissement de LangGraph, RAG, MCP et des architectures multi-agents." },
  { icon: Languages, title: "Langues", text: "Français et anglais technique (B2) pour lire, écrire et échanger dans un contexte international." },
];

export default function EducationPage() {
  return (
    <>
      <PageHeader
        index="05"
        eyebrow="Formation"
        title={
          <>
            Un socle académique, <span className="text-gradient">une curiosité sans fin</span>.
          </>
        }
        description="Une formation en génie informatique, des certifications ciblées et l'habitude d'apprendre chaque jour."
      />

      <section className="section-pad pt-8">
        <div className="container-shell">
          <div className="grid gap-5 lg:grid-cols-2">
            {education.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.08}>
                <div className="card-hover glass flex h-full gap-5 rounded-3xl p-7 sm:p-8">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="tag !text-[10px]">{item.period}</span>
                    <h2 className="mt-3 font-display text-xl font-bold text-white">{item.title}</h2>
                    <p className="mt-1 text-sm font-medium text-violet-300">{item.school}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <p className="eyebrow">Et après ?</p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {continuous.map(({ icon: IconComponent, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <div className="h-full rounded-3xl border border-white/8 bg-white/[0.02] p-7">
                    <IconComponent className="h-6 w-6 text-cyan-300" />
                    <h3 className="mt-4 font-display text-lg font-bold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-14">
            <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-9">
              <div className="flex items-start gap-4">
                <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-violet-300" />
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Transmettre, c&apos;est aussi apprendre</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                    Formateur en robotique éducative et enseignant en informatique : j&apos;ai appris autant de mes
                    apprenants que d&apos;eux. {softSkills.slice(0, 3).join(", ")} font partie de ma manière de travailler.
                  </p>
                </div>
              </div>
              <Link href="/experiences" className="btn-ghost shrink-0 !py-3">
                Voir mes expériences <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
