import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Wallet, Briefcase, Star, Eye, ArrowUpRight, Calendar as CalendarIcon,
  CheckCircle2, Clock, AlertCircle, ArrowDownLeft, ArrowUpRight as Out,
  Loader2,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { KpiCard } from "@/components/ui/kpi-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import {
  fetchAssignedJobs, fetchMyProfile, fetchReviews, fetchTransactions,
  type JobListItem, type PaymentProvider, type Transaction,
} from "@/lib/api";
import { formatBudget, formatFCFA, timeAgo } from "@/lib/format";
// Graphiques : pas encore d'endpoint de statistiques côté Django → données de démonstration.
import { revenueSeries, missionsByCategory } from "@/lib/dashboard-data";

export const Route = createFileRoute("/dashboard/provider")({
  head: () => ({ meta: [
    { title: "Espace prestataire — BaaraLink" },
    { name: "description", content: "Suivez vos missions, revenus et avis clients en temps réel." },
  ]}),
  component: ProviderDashboard,
});

const pieColors = ["oklch(0.705 0.185 50)", "oklch(0.6 0.15 240)", "oklch(0.55 0.14 145)", "oklch(0.78 0.16 80)"];

function jobStatusVariant(status: JobListItem["status"]): "success" | "pending" | "info" | "neutral" {
  const map: Record<string, "success" | "pending" | "info" | "neutral"> = {
    in_progress: "info",
    open:        "pending",
    completed:   "success",
    cancelled:   "neutral",
    draft:       "neutral",
    disputed:    "pending",
  };
  return map[status] ?? "neutral";
}

function jobStatusLabel(status: JobListItem["status"]): string {
  const map: Record<string, string> = {
    in_progress: "En cours",
    open:        "Ouvert",
    completed:   "Terminé",
    cancelled:   "Annulé",
    draft:       "Brouillon",
    disputed:    "Litige",
  };
  return map[status] ?? status;
}

const PROVIDER_LABEL: Record<PaymentProvider, string> = {
  orange_money: "Orange Money", wave: "Wave", moov_money: "Moov Money",
  cash: "Espèces", internal: "BaaraLink",
};

/** Montant signé vu du prestataire : net reçu en tant que bénéficiaire, sinon sortie. */
function signedAmount(t: Transaction, userId: string): number {
  if (t.transaction_type === "withdrawal") return -t.gross_amount;
  return t.payee === userId ? t.net_amount : -t.gross_amount;
}

function ProviderDashboard() {
  const user = authStore.getUser();
  const token = authStore.getAccessToken() ?? undefined;

  // Missions assignées au prestataire connecté
  const { data: jobsData, loading: jobsLoading } = useFetch(
    () => fetchAssignedJobs(token!),
    [token],
  );

  // Profil pour les stats (note, missions terminées…)
  const { data: profile, loading: profileLoading } = useFetch(
    () => fetchMyProfile(token!),
    [token],
  );

  // Avis reçus (reviewee = User.id) et transactions du wallet
  const { data: reviewsData } = useFetch(
    () => fetchReviews({ reviewee: user?.id, page_size: 3 }, token!),
    [token, user?.id],
  );
  const { data: txData } = useFetch(() => fetchTransactions(token!, 1, 100), [token]);

  const recentReviews = reviewsData?.results ?? [];
  const txs           = txData?.results ?? [];
  const balance       = txs
    .filter((t) => t.status === "success")
    .reduce((s, t) => s + signedAmount(t, user?.id ?? ""), 0);
  const pendingIn     = txs
    .filter((t) => t.status === "pending" && t.payee === user?.id)
    .reduce((s, t) => s + t.net_amount, 0);

  const jobs        = jobsData?.results ?? [];
  const activeJobs  = jobs.filter((j) => j.status === "in_progress").length;
  const avgRating   = profile ? Number(profile.avg_rating).toFixed(1) : "—";
  const totalReviews = profile?.total_reviews ?? 0;

  return (
    <DashboardShell
      role="provider"
      title={`Bonjour ${user?.first_name ?? ""} 👋`}
      subtitle="Voici l'activité de votre espace cette semaine."
      cta={{ label: "Nouvelle offre", to: "/dashboard/provider" }}
    >
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Revenus du mois"
          value="720 000 FCFA"
          delta={{ value: "+15.2%", positive: true }}
          icon={Wallet}
          tint="primary"
        />
        <KpiCard
          label="Missions actives"
          value={jobsLoading ? "…" : String(activeJobs)}
          delta={{ value: `${jobs.length} au total`, positive: activeJobs > 0 }}
          icon={Briefcase}
          tint="success"
        />
        <KpiCard
          label="Note moyenne"
          value={profileLoading ? "…" : `${avgRating} / 5`}
          delta={{ value: `${totalReviews} avis`, positive: true }}
          icon={Star}
          tint="warning"
        />
        <KpiCard
          label="Missions terminées"
          value={profileLoading ? "…" : String(profile?.completed_missions ?? 0)}
          delta={{ value: "+2 ce mois", positive: true }}
          icon={Eye}
          tint="primary"
        />
      </div>

      {/* Graphiques */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 shadow-soft lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Évolution des revenus</h3>
              <p className="text-xs text-muted-foreground">7 derniers mois</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-success font-medium">
              <ArrowUpRight className="h-3 w-3" />+38% YoY
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSeries}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.705 0.185 50)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.705 0.185 50)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                  formatter={(v: number) => `${v.toLocaleString("fr-FR")} FCFA`}
                />
                <Area type="monotone" dataKey="revenue" stroke="oklch(0.705 0.185 50)" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-soft">
          <h3 className="font-semibold mb-4">Répartition missions</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={missionsByCategory} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {missionsByCategory.map((_, i) => <Cell key={i} fill={pieColors[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Missions récentes (depuis l'API) + Avis (mock en attendant reviews API) */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border bg-card shadow-soft lg:col-span-2">
          <div className="flex items-center justify-between p-5 border-b">
            <div>
              <h3 className="font-semibold">Mes missions</h3>
              <p className="text-xs text-muted-foreground">Missions assignées à vous</p>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/provider">Tout voir</Link>
            </Button>
          </div>

          {jobsLoading && (
            <div className="flex items-center justify-center py-10 text-muted-foreground gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />Chargement…
            </div>
          )}

          {!jobsLoading && jobs.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-10">
              Aucune mission assignée pour le moment.
            </p>
          )}

          <div className="divide-y">
            {jobs.slice(0, 5).map((j) => (
              <div key={j.id} className="flex items-center gap-4 p-4 hover:bg-accent/40 transition-colors">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {j.status === "completed" ? <CheckCircle2 className="h-4 w-4" />
                    : j.status === "disputed" ? <AlertCircle className="h-4 w-4" />
                    : <Clock className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{j.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {j.client_name} · {j.city} · {timeAgo(j.created_at)}
                  </p>
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold">{formatBudget(j.budget_min, j.budget_max)}</p>
                  <StatusBadge status={jobStatusVariant(j.status)} className="mt-1">
                    {jobStatusLabel(j.status)}
                  </StatusBadge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Avis — GET /reviews/?reviewee=<user.id> */}
        <div className="rounded-xl border bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Avis récents</h3>
              <p className="text-xs text-muted-foreground">{totalReviews} avis · {avgRating} ★</p>
            </div>
          </div>
          {recentReviews.length === 0 ? (
            <p className="text-sm text-muted-foreground py-6 text-center">Pas encore d'avis.</p>
          ) : (
          <ul className="space-y-4">
            {recentReviews.map((r) => (
              <li key={r.id} className="border-b last:border-0 pb-4 last:pb-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold">{r.reviewer_name || "Client"}</p>
                  <span className="text-xs text-muted-foreground">{timeAgo(r.created_at)}</span>
                </div>
                <div className="flex gap-0.5 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-3 w-3 ${i < r.rating ? "fill-warning text-warning" : "text-muted-foreground/30"}`} />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">{r.comment}</p>
              </li>
            ))}
          </ul>
          )}
          <Button variant="ghost" size="sm" className="mt-3 w-full" asChild>
            <Link to="/dashboard/provider/reviews">Voir tous les avis</Link>
          </Button>
        </div>
      </div>

      {/* Wallet (GET /payments/) + Planning */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Wallet BaaraLink</h3>
              <p className="text-xs text-muted-foreground">Orange Money · Wave</p>
            </div>
            <Button variant="brand" size="sm" asChild>
              <Link to="/dashboard/provider/wallet">Détails</Link>
            </Button>
          </div>
          <div className="rounded-lg gradient-primary p-5 text-primary-foreground mb-4 shadow-elevated">
            <p className="text-xs opacity-90">Solde disponible</p>
            <p className="text-3xl font-bold mt-1">{txData ? formatFCFA(balance) : "—"}</p>
            <p className="text-xs opacity-90 mt-2">En attente : {formatFCFA(pendingIn)}</p>
          </div>
          {txs.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">Aucune transaction pour l'instant.</p>
          ) : (
          <ul className="space-y-2">
            {txs.slice(0, 5).map((t) => {
              const amount = signedAmount(t, user?.id ?? "");
              const incoming = amount >= 0;
              return (
              <li key={t.id} className="flex items-center gap-3 py-1.5">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${incoming ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                  {incoming ? <ArrowDownLeft className="h-4 w-4" /> : <Out className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{t.description || "Transaction"}</p>
                  <p className="text-xs text-muted-foreground">{PROVIDER_LABEL[t.provider] ?? t.provider} · {timeAgo(t.created_at)}</p>
                </div>
                <span className={`text-sm font-semibold tabular-nums ${incoming ? "text-success" : "text-destructive"}`}>
                  {incoming ? "+" : "−"}{Math.abs(amount).toLocaleString("fr-FR")}
                </span>
              </li>
              );
            })}
          </ul>
          )}
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Planning de la semaine</h3>
              <p className="text-xs text-muted-foreground">Juin 2026</p>
            </div>
            <Button variant="ghost" size="icon"><CalendarIcon className="h-4 w-4" /></Button>
          </div>
          {/* Mini calendrier statique — à brancher sur un vrai service agenda */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {["L","M","M","J","V","S","D"].map((d, i) => (
              <div key={i} className="text-center text-[10px] font-semibold uppercase text-muted-foreground py-1">{d}</div>
            ))}
            {[18,19,20,21,22,23,24].map((d) => {
              const today = new Date().getDate();
              const active = d === today;
              const busy = [19,20,22].includes(d);
              return (
                <button key={d} className={`aspect-square rounded-md text-sm font-medium flex flex-col items-center justify-center gap-0.5 ${active ? "gradient-primary text-primary-foreground" : busy ? "bg-primary/10 text-primary" : "hover:bg-accent"}`}>
                  {d}
                  {busy && !active && <span className="h-1 w-1 rounded-full bg-primary" />}
                </button>
              );
            })}
          </div>
          <div className="space-y-2">
            {jobs.filter((j) => j.status === "in_progress").slice(0, 3).map((j) => (
              <div key={j.id} className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/5 p-3">
                <div className="w-1 self-stretch rounded-full bg-primary" />
                <div className="flex-1">
                  <p className="text-sm font-semibold truncate">{j.title}</p>
                  <p className="text-xs text-muted-foreground">{j.city}{j.district ? ` · ${j.district}` : ""}</p>
                </div>
              </div>
            ))}
            {jobs.filter((j) => j.status === "in_progress").length === 0 && (
              <p className="text-xs text-muted-foreground text-center py-4">Aucune mission en cours planifiée.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
