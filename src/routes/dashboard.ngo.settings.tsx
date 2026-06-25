import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/ngo/settings")({
  head: () => ({ meta: [{ title: "Paramètres ONG — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="ngo" title="Paramètres ONG" subtitle="Configuration de votre organisation et permissions équipe.">
      <PlaceholderSection title="Équipe & permissions" rows={[{label:"Membres équipe",value:"7"},{label:"Rôles",value:"Admin · Manager · Lecteur"}]} />
    </DashboardShell>
  ),
});
