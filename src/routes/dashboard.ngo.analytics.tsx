import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/ngo/analytics")({
  head: () => ({ meta: [{ title: "Analytics — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="ngo" title="Analytics" subtitle="Indicateurs clés de vos programmes d'insertion.">
      <PlaceholderSection title="Indicateurs d impact" description="Tableaux de bord avancés à connecter au backend reporting." rows={[{label:"Taux d insertion 6 mois",value:"72 %"},{label:"Revenus moyens / bénéficiaire",value:"85 000 FCFA"},{label:"Satisfaction",value:"4.6 / 5"}]} />
    </DashboardShell>
  ),
});
