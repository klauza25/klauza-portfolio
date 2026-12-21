import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile, softSkills } from "@/lib/data";

export const metadata: Metadata = {
  title: "À propos",
  description: "Qui suis-je ? Parcours, valeurs et motivations de Klaus Samba, développeur Full Stack à Brazzaville.",
};

export default function AboutPage() {
  const info = [
    { icon: MapPin, label: "Nom", value: profile.name },
    { icon: MapPin, label: "Localisation", value: "Brazzaville, Congo" },
    { icon: Mail, label: "Email", value: profile.email },
    { icon: Phone, label: "Téléphone", value: profile.phone },
    { icon: CalendarDays, label: "Disponibilité", value: "Immédiate" },
  ];

  return (
    <>
      <PageHeader
        index="01"
        eyebrow="À propos"
        title={
          <>
            Développeur, formateur, <span className="text-gradient">curieux</span>.
          </>
        }
        description="Je construis des logiciels et je transmets des connaissances. Deux métiers qui, pour moi, vont toujours de pair."
      />

      <section className="section-pad pt-8">
        <div className="container-shell grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="space-y-6 text-[17px] leading-[1.85] text-slate-300">
              {profile.bio.map((paragraph, i) => (
                <p key={i} className={i === 0 ? "text-lg text-white" : ""}>
                  {paragraph}
                </p>
              ))}
              <p className="rounded-2xl border border-violet-400/20 bg-violet-500/[0.06] p-6 text-base text-violet-100/90">
                Ma conviction : un bon développeur ne se contente pas de faire fonctionner un programme. Il le rend
                compréhensible, maintenable et utile à ceux qui l&apos;utilisent. C&apos;est exactement ce que je cherche
                à transmettre à chaque apprenant que j&apos;accompagne.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/projets" className="btn-primary group">
                Découvrir mes projets <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/contact" className="btn-ghost">
                Me contacter
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative mb-5 h-72 overflow-hidden rounded-3xl border border-white/10 sm:h-80">
              <Image
                src="/profile.jpg"
                alt="Portrait de Klaus Samba"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080a13] via-[#080a13]/10 to-transparent" />
              <div className="on-image absolute bottom-5 left-6">
                <p className="eyebrow">Klaus Samba</p>
                <p className="mt-1 font-display text-2xl font-bold text-white">&lt;Klauza Dev/&gt;</p>
              </div>
            </div>
            <div className="glass overflow-hidden rounded-3xl">
              <div className="border-b border-white/8 px-6 py-5">
                <p className="eyebrow">Fiche d&apos;identité</p>
              </div>
              <div className="divide-y divide-white/8">
                {info.map(({ icon: IconComponent, label, value }) => (
                  <div key={label} className="flex items-start gap-4 px-6 py-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300">
                      <IconComponent className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">{label}</p>
                      <p className="mt-1 text-sm text-slate-200">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-shell">
          <SectionHeading
            index="01.2"
            eyebrow="En chiffres"
            title="Un parcours construit sur le terrain."
            description="Des expériences concrètes, des projets livrés et des apprenants accompagnés."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {profile.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="glass card-hover rounded-3xl p-7 text-center">
                  <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="glass rounded-3xl p-8 sm:p-10">
              <p className="eyebrow">Savoir-être</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {softSkills.map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
