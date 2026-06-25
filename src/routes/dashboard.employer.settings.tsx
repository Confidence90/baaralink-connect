import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/employer/settings")({
  head: () => ({ meta: [{ title: "Paramètres — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="employer" title="Paramètres" subtitle="Préférences du compte employeur, sécurité et notifications.">
      <PlaceholderSection title="Compte & sécurité" description="Mot de passe OTP, numéros de confiance, sessions actives." rows={[{label:"Téléphone vérifié",value:"Oui"},{label:"2FA",value:"OTP SMS"},{label:"Sessions actives",value:"2"}]} />
    </DashboardShell>
  ),
});
