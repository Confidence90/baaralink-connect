import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/employer/stats")({
  head: () => ({ meta: [{ title: "Statistiques — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="employer" title="Statistiques" subtitle="Performance de vos publications et recrutements.">
      <PlaceholderSection title="Funnel de recrutement" description="Vues → Candidatures → Entretiens → Embauches." rows={[{label:"Vues offres (30 j)",value:"4 280"},{label:"Candidatures",value:"312"},{label:"Embauches",value:"18"}]} />
    </DashboardShell>
  ),
});
