import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";
import { KpiCard } from "@/components/ui/kpi-card";
import { Wallet, TrendingUp, ArrowDownToLine } from "lucide-react";

export const Route = createFileRoute("/dashboard/provider/wallet")({
  head: () => ({ meta: [{ title: "Wallet — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="provider" title="Wallet" subtitle="Vos revenus, retraits et historique Mobile Money.">
      <div className="grid sm:grid-cols-3 gap-4">
        <KpiCard icon={Wallet}      label="Solde disponible" value="124 500 FCFA" trend="+12%" trendDirection="up" />
        <KpiCard icon={TrendingUp}   label="Revenus du mois" value="380 000 FCFA" trend="+8%"  trendDirection="up" />
        <KpiCard icon={ArrowDownToLine} label="Retraits"     value="2 ce mois"      trend="Wave / Orange Money" trendDirection="neutral" />
      </div>
      <PlaceholderSection
        title="Historique des transactions"
        description="L'endpoint /api/v1/payments/ sera branché ici."
        rows={[
          { label: "Plomberie Hamdallaye", value: "+45 000 FCFA", meta: "Il y a 2 j · Orange Money" },
          { label: "Retrait Wave",           value: "-100 000 FCFA", meta: "Il y a 4 j · Réussi" },
          { label: "Cours particulier",      value: "+25 000 FCFA",  meta: "Il y a 6 j · Orange Money" },
        ]}
        ctaLabel="Voir tout l'historique"
        ctaTo="/payments"
      />
    </DashboardShell>
  ),
});
*** End Patch