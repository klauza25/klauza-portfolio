import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  LockKeyhole,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { briefUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "Demander un devis",
  description:
    "Décrivez votre projet en 7 étapes avec ProjectBrief et recevez une proposition adaptée à votre besoin, votre budget et vos délais.",
};

const steps = [
  {
    icon: MessageSquare,
    title: "Vous décrivez votre idée",
    text: "Avec vos mots, sans jargon technique. Le questionnaire vous guide étape par étape.",
  },
  {
    icon: FileText,
    title: "Je reçois un brief structuré",
    text: "Vos réponses sont converties en brief Markdown : contexte, utilisateurs, fonctionnalités, contraintes, budget.",
  },
  {
    icon: Sparkles,
    title: "Je prépare une proposition",
    text: "J'analyse le besoin et je vous réponds avec une proposition alignée sur vos objectifs, votre budget et vos délais.",
  },
];

const covered = [
  "Votre identité et vos coordonnées",
  "Le type de solution et les utilisateurs",
  "Les fonctionnalités indispensables",
  "Les repères de design et références",
  "Les contraintes techniques et le budget",
  "Les informations complémentaires",
  "La validation du récapitulatif",
];

export default function DevisPage() {
  return (
    <>
      <PageHeader
        index="06"
        eyebrow="Demander un devis"
        title={
          <>
            De votre idée à un <span className="text-gradient">devis clair</span>.
          </>
        }
        description="Un questionnaire guidé de 7 étapes pour cadrer votre projet. Vous répondez, je reçois un brief structuré, et je commence à concevoir votre application."
      />

      <section className="section-pad pt-8">
        <div className="container-shell">
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="card-hover glass h-full rounded-3xl p-7">
                  <span className="font-mono text-xs text-violet-400/70">0{i + 1}</span>
                  <step.icon className="mt-5 h-6 w-6 text-cyan-300" />
                  <h2 className="mt-4 font-display text-lg font-bold text-white">{step.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <Reveal>
              <p className="eyebrow">Le questionnaire</p>
              <h2 className="heading-lg mt-4 text-white">7 étapes, tout ce qu&apos;il faut.</h2>
              <p className="mt-5 text-[15px] leading-relaxed text-slate-400">
                Le formulaire est conçu pour aller à l&apos;essentiel : assez de détails pour chiffrer correctement,
                pas assez pour vous décourager. Vos réponses sont enregistrées automatiquement sur votre appareil, vous
                pouvez vous arrêter et reprendre plus tard.
              </p>
              <ul className="mt-7 space-y-3">
                {covered.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[2rem] border border-violet-400/25 bg-gradient-to-br from-violet-600/20 via-[#0d1020] to-cyan-500/10 p-8 sm:p-10">
                <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-[90px]" />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-200">
                    <Sparkles className="h-3.5 w-3.5" /> ProjectBrief
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-bold text-white">Prêt à démarrer ?</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Quelques minutes suffisent pour poser les bases d&apos;une collaboration claire et sereine.
                  </p>
                  <a href={briefUrl} target="_blank" rel="noreferrer" className="btn-primary mt-8 w-full group">
                    Remplir le formulaire de devis
                    <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-xs text-slate-300">
                      <Clock3 className="h-4 w-4 shrink-0 text-cyan-300" /> 5 à 8 min
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-xs text-slate-300">
                      <LockKeyhole className="h-4 w-4 shrink-0 text-emerald-300" /> Confidentiel
                    </div>
                    <div className="col-span-2 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-xs text-slate-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-300" /> Sans engagement, aucun paiement
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16">
            <div className="glass flex flex-col items-start justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-9">
              <div>
                <h3 className="font-display text-lg font-bold text-white">Vous préférez écrire directement ?</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Vous pouvez aussi me contacter par e-mail ou utiliser le formulaire simple du portfolio.
                </p>
              </div>
              <Link href="/contact" className="btn-ghost shrink-0 !py-3">
                Aller au contact <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
