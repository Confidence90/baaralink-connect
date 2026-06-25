import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { StatusBadge } from "@/components/ui/status-badge";
import { Smartphone, ArrowDownRight, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/payments")({
  head: () => ({ meta: [{ title: "Paiements Mobile Money — BaaraLink" }] }),
  component: PaymentsHistory,
});

const tx = [
  { id: "1", label: "Plomberie Hamdallaye",       amount: "+45 000",  provider: "Orange Money", status: "success", date: "Il y a 2 j", direction: "in"  },
  { id: "2", label: "Retrait vers compte Wave",    amount: "-100 000", provider: "Wave",         status: "success", date: "Il y a 4 j", direction: "out" },
  { id: "3", label: "Mission ménage Lafiabougou",  amount: "+25 000",  provider: "Orange Money", status: "success", date: "Il y a 6 j", direction: "in"  },
  { id: "4", label: "Abonnement Premium",          amount: "-12 000",  provider: "Wave",         status: "pending", date: "Aujourd'hui",  direction: "out" },
  { id: "5", label: "Formation Plomberie",         amount: "-35 000",  provider: "Orange Money", status: "success", date: "Il y a 10 j", direction: "out" },
];

function PaymentsHistory() {
  return (
    <PageShell title="Paiements Mobile Money" subtitle="Historique unifié Orange Money, Wave et Moov Money.">
      <div className="rounded-2xl border bg-card overflow-hidden shadow-soft">
        <ul className="divide-y">
          {tx.map((t) => (
            <li key={t.id} className="flex items-center gap-4 p-4 lg:p-5">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${t.direction === "in" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}`}>
                {t.direction === "in" ? <ArrowDownRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{t.label}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                  <Smartphone className="h-3 w-3" /> {t.provider} · {t.date}
                </p>
              </div>
              <StatusBadge status={t.status === "success" ? "success" : "pending"}>
                {t.status === "success" ? "Réussi" : "En attente"}
              </StatusBadge>
              <p className="text-sm font-semibold tabular-nums w-28 text-right">{t.amount} FCFA</p>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">L'endpoint <code>/api/v1/payments/</code> Django sera branché ici une fois disponible.</p>
    </PageShell>
  );
}
