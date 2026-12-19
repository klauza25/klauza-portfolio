import type { Metadata } from "next";
import { ArrowUpRight, Check, Circle } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { readContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Expériences",
  description: "Parcours professionnel de Klaus Samba : développement web, robotique éducative, enseignement et administration.",
};

export default async function ExperiencesPage() {
  const { experiences } = await readContent();

  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Expériences"
        title={
          <>
            Sur le terrain, <span className="text-gradient">depuis 2023</span>.
          </>
        }
        description="Développement, formation, pédagogie et administration : quatre expériences qui ont façonné ma manière de concevoir des produits utiles."
      />

      <section className="section-pad pt-8">
        <div className="container-shell">
          <div className="relative">
            <div className="absolute bottom-0 left-[19px] top-2 w-px bg-gradient-to-b from-violet-500/60 via-white/10 to-transparent md:left-1/2" />

            <div className="space-y-10">
              {experiences.map((experience, i) => (
                <Reveal key={`${experience.company}-${experience.period}`} delay={i * 0.06}>
                  <div className={`relative grid gap-4 md:grid-cols-2 md:gap-12 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
                    <div className="flex items-start gap-4 md:justify-end md:pr-8">
                      <div className="glass w-full max-w-md rounded-3xl p-6 sm:p-7">
                        <div className="flex items-center justify-between gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                            <Icon name={experience.icon} className="h-5 w-5" />
                          </span>
                          <span className="tag !text-[10px]">{experience.period}</span>
                        </div>
                        <h2 className="mt-5 font-display text-xl font-bold text-white">{experience.role}</h2>
                        <p className="mt-1 text-sm font-medium text-violet-300">{experience.company}</p>
                        <p className="mt-4 text-sm leading-relaxed text-slate-400">{experience.description}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {experience.tags.map((tag) => (
                            <span key={tag} className="tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="relative pl-12 md:pl-8">
                      <span className="absolute left-[11px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-violet-400/50 bg-[#080a12] md:-left-[9px]">
                        <Circle className="h-1.5 w-1.5 fill-violet-400 text-violet-400" />
                      </span>
                      <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-6 sm:p-7">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="eyebrow">Réalisations</p>
                          {experience.current && (
                            <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-[10px] font-medium text-emerald-300">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> En cours
                            </span>
                          )}
                        </div>
                        <ul className="space-y-3.5">
                          {experience.achievements.map((achievement) => (
                            <li key={achievement} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-16">
            <div className="glass flex flex-col items-start justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-8">
              <p className="text-sm text-slate-300">
                Vous cherchez un profil qui code, explique et prend des initiatives ? Parlons-en.
              </p>
              <Link href="/contact" className="btn-primary group !py-3">
                Me contacter <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
