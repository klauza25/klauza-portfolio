import type { Metadata } from "next";
import { ArrowUpRight, Clock, ExternalLink, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { briefUrl, profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Klaus Samba pour un projet web, une formation ou une collaboration en IA agentique.",
};

const details = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Téléphone", value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: MapPin, label: "Localisation", value: profile.location, href: undefined },
  { icon: Clock, label: "Disponibilité", value: "Immédiate · Réponse sous 24-48h", href: undefined },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        index="06"
        eyebrow="Contact"
        title={
          <>
            Travaillons <span className="text-gradient">ensemble</span>.
          </>
        }
        description="Vous avez un projet en tête, une question technique ou envie d'échanger sur l'IA agentique ? Écrivez-moi."
      />

      <section className="section-pad pt-8">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Reveal>
              <div className="rounded-3xl border border-violet-400/25 bg-gradient-to-br from-violet-500/[0.14] via-fuchsia-500/[0.05] to-transparent p-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-violet-200">
                  <Sparkles className="h-3 w-3" /> Nouveau
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-white">Vous avez un projet en tête ?</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Remplissez le questionnaire de devis (7 étapes, 5 à 8 minutes). Je reçois un brief structuré et je peux
                  commencer à concevoir votre application.
                </p>
                <a href={briefUrl} target="_blank" rel="noreferrer" className="btn-primary mt-5 w-full !py-3.5 group">
                  Demander un devis
                  <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.04}>
              <div className="space-y-3">
                {details.map(({ icon: IconComponent, label, value, href }) => {
                  const content = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/[0.08] text-violet-300">
                        <IconComponent className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">{label}</span>
                        <span className="mt-1 block break-words text-sm text-slate-200">{value}</span>
                      </span>
                      {href && <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-slate-600 transition-colors group-hover:text-white" />}
                    </>
                  );
                  return href ? (
                    <a key={label} href={href} className="glass group flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:border-violet-400/30">
                      {content}
                    </a>
                  ) : (
                    <div key={label} className="glass flex items-center gap-4 rounded-2xl p-5">
                      {content}
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href="https://github.com/klauza25"
                  target="_blank"
                  rel="noreferrer"
                  className="glass group flex flex-col items-start gap-3 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30"
                >
                  <Icon name="github" className="h-6 w-6 text-violet-300" />
                  <span className="text-sm font-semibold text-white">GitHub</span>
                  <span className="font-mono text-[10px] text-slate-500">@klauza25</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-slate-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </a>
                <a
                  href="https://linkedin.com/in/klaus-gloire-japhet-samba-a63511216"
                  target="_blank"
                  rel="noreferrer"
                  className="glass group flex flex-col items-start gap-3 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30"
                >
                  <Icon name="linkedin" className="h-6 w-6 text-cyan-300" />
                  <span className="text-sm font-semibold text-white">LinkedIn</span>
                  <span className="font-mono text-[10px] text-slate-500">Klaus Samba</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-slate-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.1] to-transparent p-7">
                <span className="flex items-center gap-2 text-sm font-semibold text-violet-200">
                  <Sparkles className="h-4 w-4" /> Ce que je peux vous aider à faire
                </span>
                <ul className="mt-5 space-y-3 text-sm text-slate-300">
                  {[
                    "Concevoir et développer une application web full stack",
                    "Intégrer un moteur IA agentique dans votre produit",
                    "Structurer et chiffrer un projet via une approche guidée",
                    "Former une équipe aux technologies web et à l'IA",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8">
                <p className="eyebrow mb-4">Retrouvez-moi aussi sur</p>
                <div className="flex flex-wrap gap-3">
                  {profile.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="glass flex items-center gap-2 rounded-full px-4 py-2.5 text-xs text-slate-300 transition-all hover:-translate-y-0.5 hover:text-white"
                    >
                      <Icon name={social.icon} className="h-4 w-4" />
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div>
              <div className="mb-5 flex items-center justify-between">
                <p className="eyebrow">Envoyer un message</p>
                <span className="flex items-center gap-2 text-xs text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Formulaire actif
                </span>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
