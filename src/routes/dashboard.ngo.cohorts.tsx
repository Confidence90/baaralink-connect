import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/ngo/cohorts")({
  head: () => ({ meta: [{ title: "Cohortes — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="ngo" title="Cohortes" subtitle="Suivez vos cohortes de bénéficiaires en formation et insertion.">
      <PlaceholderSection title="Cohortes en cours" description="Modèle Cohortes — à brancher au backend programmes." rows={[{label:"Cohorte Mopti #4",value:"42 bénéficiaires",meta:"Insertion : 68%"},{label:"Cohorte Bamako #12",value:"60 bénéficiaires",meta:"Insertion : 74%"}]} />
    </DashboardShell>
  ),
});
