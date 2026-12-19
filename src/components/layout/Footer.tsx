import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { briefUrl, navigation, profile } from "@/lib/data";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/10 bg-[#06070d]/70">
      <div className="container-shell py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center">
                <Image src="/logo-mark.png" alt="" width={44} height={44} className="h-11 w-11 object-contain" />
              </span>
              <span>
                <span className="block font-display font-bold text-white">{profile.shortName}</span>
                <span className="block font-mono text-[10px] tracking-[0.18em] text-slate-500">&lt;Klauza Dev/&gt;</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Développeur Full Stack & ingénieur IA agentique. Je conçois des produits web intelligents,
              robustes et réellement utiles, depuis Brazzaville.
            </p>
            <div className="mt-6 flex gap-2.5">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:text-white"
                >
                  <Icon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">Navigation</p>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/admin" className="text-sm text-violet-300 transition-colors hover:text-white">
                  Administration ↗
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Restons en contact</p>
            <a
              href={briefUrl}
              target="_blank"
              rel="noreferrer"
              className="group mb-4 flex items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-white"
            >
              Demander un devis
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
            >
              {profile.email}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={`tel:${profile.phoneHref}`} className="mt-3 block text-sm text-slate-400 transition-colors hover:text-white">
              {profile.phone}
            </a>
            <p className="mt-4 text-sm text-slate-500">{profile.location}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Samba Klaus Gloire Japhet. Tous droits réservés.</p>
          <p className="flex items-center gap-1.5">
            Conçu avec <Heart className="h-3 w-3 fill-rose-400 text-rose-400" /> et beaucoup de café à Brazzaville.
          </p>
        </div>
      </div>
    </footer>
  );
}
