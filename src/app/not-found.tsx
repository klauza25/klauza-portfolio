import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-5 pt-24">
      <div className="text-center">
        <p className="font-display text-[8rem] font-bold leading-none text-gradient sm:text-[11rem]">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">Cette page n&apos;existe pas.</h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-slate-400">
          La page que vous cherchez a peut-être été déplacée. Revenez à l&apos;accueil pour explorer le portfolio.
        </p>
        <Link href="/" className="btn-primary mt-8 group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  );
}
