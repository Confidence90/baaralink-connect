import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/provider/formations")({
  head: () => ({ meta: [{ title: "Mes formations — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="provider" title="Mes formations" subtitle="Suivez vos formations en cours et certifications obtenues." cta={{ label: "Explorer le catalogue", to: "/formations" }}>
      <PlaceholderSection
        title="Formations en cours"
        description="Le module formations sera connecté à l'API dès disponibilité backend."
        rows={[
          { label: "Initiation Plomberie sanitaire", value: "65 %", meta: "Certifiante · 12 h restantes" },
          { label: "Sécurité électrique base",       value: "20 %", meta: "Démarrée la semaine dernière" },
        ]}
        ctaLabel="Voir toutes les formations"
        ctaTo="/formations"
      />
    </DashboardShell>
  ),
});
*** End Patch