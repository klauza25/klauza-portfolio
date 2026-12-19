"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene").then((mod) => mod.HeroScene), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-52 w-52 animate-pulse rounded-full bg-violet-600/20 blur-3xl" />
    </div>
  ),
});

export function SceneCanvas() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <div className="absolute inset-[-10%]">
        <HeroScene />
      </div>
    </div>
  );
}
