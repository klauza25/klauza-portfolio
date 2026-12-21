"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { briefUrl, navigation, profile } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";

const primaryHrefs = ["/", "/projets", "/competences", "/contact"];
const secondaryHrefs = ["/a-propos", "/experiences", "/formation", "/devis"];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const primary = navigation.filter((item) => primaryHrefs.includes(item.href));
  const secondary = navigation.filter((item) => secondaryHrefs.includes(item.href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open || moreOpen
          ? "border-b border-white/10 bg-[#06070d]/85 backdrop-blur-2xl"
          : "border-b border-transparent"
      }`}
    >
      <nav
        className="container-shell relative z-50 flex h-16 items-center justify-between gap-4 py-3 lg:h-18 lg:py-4 xl:h-20"
        aria-label="Navigation principale"
      >
        <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Accueil — Klaus Samba">
          <span className="relative flex h-9 w-9 items-center justify-center transition-transform duration-500 group-hover:rotate-12 lg:h-10 lg:w-10">
            <Image src="/logo-mark.png" alt="" width={40} height={40} className="h-full w-full object-contain" priority />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-sm font-bold tracking-tight text-white">{profile.shortName}</span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-slate-500">&lt;Klauza Dev/&gt;</span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-300 xl:px-3.5 ${
                isActive(item.href) ? "text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {isActive(item.href) && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {item.label}
            </Link>
          ))}

          <div className="relative ml-1">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${
                secondary.some((item) => isActive(item.href)) ? "text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Plus
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${moreOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Fermer le menu Plus"
                    onClick={() => setMoreOpen(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="glass-strong absolute left-0 top-full z-50 mt-2 w-56 rounded-2xl p-2 shadow-2xl"
                  >
                    {secondary.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMoreOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                          isActive(item.href)
                            ? "bg-white/[0.07] text-white"
                            : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                        }`}
                      >
                        {item.label}
                        <span className="font-mono text-[10px] text-slate-600">{item.index}</span>
                      </Link>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:gap-2.5">
          <ThemeToggle />
          <a
            href={briefUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-[11px] font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.03] md:inline-flex lg:px-4 lg:py-2.5 lg:text-xs xl:px-5"
          >
            <span className="hidden xl:inline">Demander un devis</span>
            <span className="xl:hidden">Devis</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <span
            className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2 text-[11px] font-medium text-emerald-200 xl:inline-flex"
            title={profile.availability}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Disponible
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/5 bg-[#06070d]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="container-shell flex flex-col py-5">
              {navigation.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-4 border-b border-white/5 py-3 font-display text-lg ${
                      isActive(item.href) ? "text-violet-300" : "text-slate-300"
                    }`}
                  >
                    <span className="font-mono text-xs text-slate-600">{item.index}</span>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <a
                href={briefUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-5 w-full !py-3 !text-xs"
              >
                Demander un devis <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
