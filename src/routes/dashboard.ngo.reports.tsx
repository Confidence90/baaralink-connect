import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/ngo/reports")({
  head: () => ({ meta: [{ title: "Rapports bailleurs — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="ngo" title="Rapports bailleurs" subtitle="Génération automatique de rapports pour vos partenaires financiers.">
      <PlaceholderSection title="Rapports disponibles" description="Export PDF / Excel à brancher." rows={[{label:"Rapport AFD Q2 2026",value:"PDF · 18 p."},{label:"Rapport UE 2025",value:"PDF · 42 p."}]} />
    </DashboardShell>
  ),
});
