import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AdminPanel } from "@/components/admin/AdminPanel";

export const metadata: Metadata = {
  title: "Administration",
  description: "Gérer les projets, compétences et expériences du portfolio.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <PageHeader
        index="A"
        eyebrow="Administration"
        title={
          <>
            Gérer le <span className="text-gradient">contenu</span>.
          </>
        }
        description="Ajoutez, modifiez ou supprimez vos projets, compétences et expériences. Tout est enregistré dans data/content.json et apparaît immédiatement sur le portfolio."
      />
      <section className="pb-28 pt-8">
        <div className="container-shell">
          <AdminPanel />
        </div>
      </section>
    </>
  );
}
