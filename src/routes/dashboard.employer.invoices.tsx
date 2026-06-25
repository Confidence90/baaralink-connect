import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/employer/invoices")({
  head: () => ({ meta: [{ title: "Factures — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="employer" title="Factures" subtitle="Téléchargez vos factures BaaraLink.">
      <PlaceholderSection title="Historique de facturation" description="GET /api/v1/payments/invoices/ — à brancher." rows={[{label:"Facture #2026-061",value:"125 000 FCFA",meta:"Juin 2026 · Payée"},{label:"Facture #2026-052",value:"80 000 FCFA",meta:"Mai 2026 · Payée"}]} ctaLabel="Voir tous les paiements" ctaTo="/payments" />
    </DashboardShell>
  ),
});
