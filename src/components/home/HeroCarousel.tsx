"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/carousel/mobile.jpg",
    alt: "Smartphone montrant des applications mobiles",
    label: "Développement mobile",
  },
  {
    src: "/carousel/developpement.jpg",
    alt: "Code source affiché sur un écran",
    label: "Développement web",
  },
  {
    src: "/carousel/code.jpg",
    alt: "Ordinateur portable avec un environnement de développement",
    label: "Applications desktop",
  },
  {
    src: "/carousel/frontend.jpg",
    alt: "Code frontend affiché sur un ordinateur portable",
    label: "Stacks frontend",
  },
  {
    src: "/carousel/backend.jpg",
    alt: "Serveurs et connexions pour le backend",
    label: "Stacks backend & données",
  },
  {
    src: "/carousel/formation.jpg",
    alt: "Groupe de personnes travaillant ensemble sur des ordinateurs",
    label: "Formation et collaboration",
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[active];

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused]);

  const showPrevious = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  return (
    <div
      className="relative h-[340px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#080a12] shadow-2xl sm:h-[420px] lg:h-[500px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Développement web et formation"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative h-full w-full" aria-live="polite">
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          sizes="(max-width: 1024px) 90vw, 540px"
          className="object-cover"
          priority={active === 0}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05060b]/90 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 pr-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300">
            0{active + 1} / 0{slides.length}
          </p>
          <p className="mt-1 font-display text-lg font-bold text-white">{slide.label}</p>
        </div>
      </div>

      <div className="absolute right-4 top-4 flex gap-2">
        <button
          type="button"
          onClick={showPrevious}
          aria-label="Image précédente"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#05060b]/70 text-white backdrop-blur transition-colors hover:border-emerald-400/60 hover:text-emerald-300"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Image suivante"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#05060b]/70 text-white backdrop-blur transition-colors hover:border-emerald-400/60 hover:text-emerald-300"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="absolute bottom-5 right-5 flex items-center gap-1.5">
        {slides.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Afficher l’image ${index + 1}`}
            aria-current={active === index ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all ${
              active === index ? "w-5 bg-emerald-400" : "w-1.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
