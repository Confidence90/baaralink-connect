import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/employer/company")({
  head: () => ({ meta: [{ title: "Profil entreprise — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="employer" title="Profil entreprise" subtitle="Informations publiques de votre organisation.">
      <PlaceholderSection title="Identité entreprise" description="Nom commercial, secteur, logo, vidéo de présentation." rows={[{label:"Raison sociale",value:"À renseigner"},{label:"Secteur",value:"À renseigner"},{label:"Vérification",value:"En attente"}]} />
    </DashboardShell>
  ),
});
