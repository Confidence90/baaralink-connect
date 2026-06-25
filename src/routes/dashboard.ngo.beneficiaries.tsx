import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/ngo/beneficiaries")({
  head: () => ({ meta: [{ title: "Bénéficiaires — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="ngo" title="Bénéficiaires" subtitle="Annuaire des personnes accompagnées par vos programmes.">
      <PlaceholderSection title="Base bénéficiaires" description="GET /api/v1/programs/beneficiaries/ — à brancher." rows={[{label:"Total bénéficiaires",value:"1 248"},{label:"Femmes",value:"58 %"},{label:"Jeunes < 30 ans",value:"71 %"}]} />
    </DashboardShell>
  ),
});
