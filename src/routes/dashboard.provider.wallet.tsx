import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { KpiCard } from "@/components/ui/kpi-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import {
  fetchTransactions, type PaymentProvider, type Transaction, type TransactionStatus,
} from "@/lib/api";
import { formatFCFA, timeAgo } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ArrowDownToLine, Loader2, Receipt, TrendingUp, Wallet } from "lucide-react";

export const Route = createFileRoute("/dashboard/provider/wallet")({
  head: () => ({ meta: [{ title: "Wallet — BaaraLink" }] }),
  component: ProviderWallet,
});

const PROVIDER_LABEL: Record<PaymentProvider, string> = {
  orange_money: "Orange Money", wave: "Wave", moov_money: "Moov Money",
  cash: "Espèces", internal: "Portefeuille BaaraLink",
};

const STATUS: Record<TransactionStatus, { label: string; tone: "success" | "pending" | "error" | "neutral" }> = {
  success:   { label: "Réussi",     tone: "success" },
  pending:   { label: "En attente", tone: "pending" },
  failed:    { label: "Échoué",     tone: "error" },
  cancelled: { label: "Annulé",     tone: "neutral" },
  refunded:  { label: "Remboursé",  tone: "neutral" },
};

/**
 * Montant signé du point de vue de l'utilisateur connecté :
 * en tant que bénéficiaire il reçoit le net (après commission),
 * en tant que payeur ou pour un retrait, le montant sort.
 */
function signedAmount(t: Transaction, userId: string): number {
  if (t.transaction_type === "withdrawal") return -t.gross_amount;
  if (t.payee === userId) return t.net_amount;
  return -t.gross_amount;
}

function isThisMonth(iso: string): boolean {
  const d = new Date(iso), now = new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}

function ProviderWallet() {
  const token = authStore.getAccessToken() ?? "";
  const userId = authStore.getUser()?.id ?? "";
  const { data, loading, error } = useFetch(() => fetchTransactions(token, 1, 100), [token]);
  const txs = data?.results ?? [];
  const ok = txs.filter((t) => t.status === "success");

  // Le backend n'expose pas encore de solde : on l'estime à partir de l'historique
  // chargé (100 dernières transactions réussies).
  const balance = ok.reduce((s, t) => s + signedAmount(t, userId), 0);
  const monthIncome = ok
    .filter((t) => t.payee === userId && t.transaction_type !== "withdrawal" && isThisMonth(t.completed_at ?? t.created_at))
    .reduce((s, t) => s + t.net_amount, 0);
  const monthWithdrawals = ok.filter((t) => t.transaction_type === "withdrawal" && isThisMonth(t.created_at)).length;

  return (
    <DashboardShell role="provider" title="Wallet" subtitle="Vos revenus, retraits et historique Mobile Money.">
      <div className="grid sm:grid-cols-3 gap-4">
        <KpiCard icon={Wallet}          label="Solde estimé"     value={data ? formatFCFA(balance) : "—"} />
        <KpiCard icon={TrendingUp}      label="Revenus du mois"  value={data ? formatFCFA(monthIncome) : "—"} />
        <KpiCard icon={ArrowDownToLine} label="Retraits ce mois" value={data ? `${monthWithdrawals} retrait${monthWithdrawals > 1 ? "s" : ""}` : "—"} tint="success" />
      </div>

      <div className="rounded-2xl border bg-card shadow-soft overflow-hidden">
        <div className="px-5 py-4 border-b">
          <h2 className="font-semibold">Historique des transactions</h2>
        </div>
        {loading && !data ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement…
          </div>
        ) : error ? (
          <div className="p-6 text-sm text-destructive">{error}</div>
        ) : txs.length === 0 ? (
          <div className="py-16 text-center">
            <Receipt className="h-10 w-10 mx-auto text-muted-foreground" />
            <p className="mt-3 font-semibold">Aucune transaction</p>
            <p className="text-sm text-muted-foreground mt-1">Vos paiements de missions apparaîtront ici.</p>
          </div>
        ) : (
          <ul className="divide-y">
            {txs.map((t) => {
              const amount = signedAmount(t, userId);
              const st = STATUS[t.status] ?? STATUS.pending;
              return (
                <li key={t.id} className="px-5 py-3 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{t.description || "Transaction"}</p>
                    <p className="text-xs text-muted-foreground">
                      {timeAgo(t.created_at)} · {PROVIDER_LABEL[t.provider] ?? t.provider}
                    </p>
                  </div>
                  <StatusBadge status={st.tone}>{st.label}</StatusBadge>
                  <span className={cn("text-sm font-semibold tabular-nums w-32 text-right",
                    amount >= 0 ? "text-success" : "text-foreground")}>
                    {amount >= 0 ? "+" : "−"}{formatFCFA(Math.abs(amount))}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </DashboardShell>
  );
}
