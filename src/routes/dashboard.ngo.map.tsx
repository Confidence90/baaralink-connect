import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/ngo/map")({
  head: () => ({ meta: [{ title: "Carte d'impact — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="ngo" title="Carte d'impact" subtitle="Visualisation géographique de vos programmes.">
      <PlaceholderSection title="Carte interactive du Mali" description="Intégration Mapbox + endpoint analytics géolocalisé." rows={[{label:"Régions couvertes",value:"6"},{label:"Communes actives",value:"23"}]} />
    </DashboardShell>
  ),
});
