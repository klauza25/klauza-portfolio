import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL("https://klauscv.netlify.app"),
  title: {
    default: "Klaus Samba — Développeur Full Stack & Ingénieur IA Agentique",
    template: "%s · Klaus Samba",
  },
  description:
    "Portfolio de Klaus Samba, développeur Full Stack à Brazzaville. Django, React/Next.js, systèmes agentiques IA, projets Univers Academy et ProjectBrief.",
  keywords: [
    "Klaus Samba",
    "Développeur Full Stack",
    "Django",
    "Next.js",
    "IA agentique",
    "Brazzaville",
    "Portfolio",
  ],
  authors: [{ name: "Klaus Samba Gloire Japhet" }],
  openGraph: {
    title: "Klaus Samba — Développeur Full Stack & Ingénieur IA Agentique",
    description:
      "Je construis des produits web intelligents, robustes et réellement utiles.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Klaus Samba — Développeur Full Stack & Ingénieur IA Agentique",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('folio-theme')==='light')document.documentElement.classList.add('light')}catch(e){}",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative min-h-screen antialiased">
        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="glow-orb -left-40 -top-40 h-[32rem] w-[32rem] bg-violet-700/20" />
          <div className="glow-orb right-[-12rem] top-1/3 h-[30rem] w-[30rem] bg-cyan-600/10" />
          <div className="glow-orb bottom-[-16rem] left-1/3 h-[34rem] w-[34rem] bg-fuchsia-700/10" />
        </div>
        <div className="pointer-events-none fixed inset-0 z-0 grid-bg opacity-60" />
        <div className="noise" />
        <ScrollProgress />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
