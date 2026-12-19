import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type PageHeaderProps = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description: string;
};

export function PageHeader({ index, eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
      <div className="glow-orb -right-40 -top-40 h-[30rem] w-[30rem] bg-violet-700/15" />
      <div className="container-shell relative">
        <Reveal>
          <nav className="mb-8 flex items-center gap-2 font-mono text-xs text-slate-500" aria-label="Fil d'Ariane">
            <Link href="/" className="transition-colors hover:text-white">
              Accueil
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-violet-300">{eyebrow}</span>
          </nav>
        </Reveal>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.05}>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-violet-400/70">{index} /</span>
              <span className="eyebrow">
                <span className="h-px w-8 bg-gradient-to-r from-violet-400 to-transparent" />
                {eyebrow}
              </span>
            </div>
            <h1 className="heading-xl mt-5 max-w-4xl text-white">{title}</h1>
          </Reveal>
          <Reveal delay={0.12} className="lg:max-w-md">
            <p className="text-base leading-relaxed text-slate-400">{description}</p>
          </Reveal>
        </div>
        <Reveal delay={0.18} className="mt-12">
          <div className="h-px w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent" />
        </Reveal>
      </div>
      <span className="pointer-events-none absolute -right-4 top-20 hidden select-none font-display text-[18rem] font-bold leading-none text-white/[0.018] lg:block">
        {index}
      </span>
    </section>
  );
}
