import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, MapPin, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { briefUrl, capabilities, profile, techMarquee, type Project } from "@/lib/data";

export function TechMarquee() {
  const items = [...techMarquee, ...techMarquee];
  return (
    <div className="relative overflow-hidden border-y border-white/8 bg-white/[0.015] py-5 mask-fade-x">
      <div className="flex w-max animate-marquee items-center gap-10">
        {items.map((tech, i) => (
          <span key={`${tech}-${i}`} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-slate-500">
            {tech}
            <span className="h-1 w-1 rounded-full bg-violet-500/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function AboutPreview() {
  return (
    <section className="section-pad">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="relative mx-auto h-[340px] w-full max-w-md sm:h-[420px]">
            <div className="absolute inset-0 rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10" />
            <div className="absolute inset-4 rounded-[1.7rem] border border-white/8 bg-[#080a13]/80 backdrop-blur-xl" />
            <div className="absolute inset-4 overflow-hidden rounded-[1.7rem]">
              <div className="grid-bg h-full w-full opacity-70" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute -inset-12 rounded-full border border-violet-500/20" />
                  <div className="absolute -inset-24 rounded-full border border-cyan-400/10" />
                  <div className="relative h-56 w-56 overflow-hidden rounded-[2rem] border border-white/15 shadow-glow">
                    <Image
                      src="/profile.jpg"
                      alt="Portrait de Klaus Samba"
                      fill
                      sizes="224px"
                      className="object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080a13]/80 via-transparent to-transparent" />
                    <span className="on-image on-image-badge absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#080a13]/80 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-violet-200 backdrop-blur-md">
                      Klauza Dev
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-2xl border border-white/10 bg-[#0b0d18] px-5 py-4 shadow-2xl">
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Localisation</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-medium text-white">
                <MapPin className="h-4 w-4 text-violet-400" /> Brazzaville, Congo
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            index="01"
            eyebrow="À propos"
            title={
              <>
                Un développeur, <span className="text-gradient">un pédagogue</span>, un esprit curieux.
              </>
            }
          />
          <Reveal delay={0.1}>
            <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-slate-400">
              <p>{profile.bio[0]}</p>
              <p>{profile.bio[1]}</p>
            </div>
            <Link href="/a-propos" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-all hover:gap-3">
              En savoir plus <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured);
  return (
    <section className="section-pad">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            index="04"
            eyebrow="Projets à la une"
            title={
              <>
                Des produits <span className="text-gradient">concrets</span>, pas des démos.
              </>
            }
            description="Deux projets récents qui illustrent ma vision du développement : robustesse métier et intelligence appliquée."
          />
          <Reveal delay={0.1}>
            <Link href="/projets" className="btn-ghost shrink-0 !px-5 !py-3">
              Tous les projets <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <section className="section-pad">
      <div className="container-shell">
        <SectionHeading
          index="02"
          eyebrow="Ce que je fais"
          title={
            <>
              Full stack par conviction, <span className="text-gradient-cyan">IA par curiosité</span>.
            </>
          }
          description="Quatre domaines complémentaires, du modèle de données à l'agent intelligent en passant par la transmission."
          align="center"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability, i) => (
            <Reveal key={capability.title} delay={i * 0.08}>
              <div className="card-hover glass card-shine group h-full rounded-3xl p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/10 text-violet-300 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Icon name={capability.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-white">{capability.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{capability.description}</p>
                <ul className="mt-6 space-y-2 border-t border-white/8 pt-5">
                  {capability.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="h-1 w-1 rounded-full bg-cyan-400" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="section-pad pt-6">
      <div className="container-shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-violet-600/20 via-[#0c0e1a] to-cyan-500/10 px-6 py-16 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-violet-500/20 blur-[100px]" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-200">
                <Sparkles className="h-3.5 w-3.5" /> 06 / Contact
              </span>
              <h2 className="heading-lg mx-auto mt-7 max-w-3xl text-white">
                Vous avez un projet en tête ? <span className="text-gradient">Construisons-le ensemble.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-slate-400">
                Une idée, un besoin, une envie de discuter IA ou architecture ? Écrivez-moi, je réponds avec plaisir.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a href={briefUrl} target="_blank" rel="noreferrer" className="btn-primary group">
                  Remplir le formulaire de devis
                  <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <Link href="/devis" className="btn-ghost group">
                  Voir le processus
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center rounded-full px-4 py-3.5 text-sm text-slate-400 transition-colors hover:text-white">
                  {profile.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
