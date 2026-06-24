import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Briefcase, Users, Eye, TrendingUp, Plus, ArrowUpRight,
  CheckCircle2, Clock, AlertCircle, Loader2, MapPin,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line,
} from "recharts";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { KpiCard } from "@/components/ui/kpi-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { fetchMyJobs, type JobListItem } from "@/lib/api";
import { formatBudget, jobTypeLabel, timeAgo } from "@/lib/format";
import { hiringFunnel, talentsByCategory } from "@/lib/dashboard-data";
import { JobCreateModal } from "@/components/jobs/JobCreateModal";

export const Route = createFileRoute("/dashboard/employer")({
  head: () => ({ meta: [
    { title: "Tableau de bord recrutement — BaaraLink" },
    { name: "description", content: "Gérez vos offres, candidatures et recrutements depuis votre espace employeur." },
  ]}),
  component: EmployerDashboard,
});

function statusVariant(s: JobListItem["status"]): "success" | "pending" | "info" | "neutral" {
  const m: Record<string, "success" | "pending" | "info" | "neutral"> = {
    open: "pending", in_progress: "info",
    completed: "success", cancelled: "neutral",
    draft: "neutral", disputed: "pending",
  };
  return m[s] ?? "neutral";
}

function statusLabel(s: JobListItem["status"]): string {
  const m: Record<string, string> = {
    open: "Ouvert", in_progress: "En cours",
    completed: "Terminé", cancelled: "Annulé",
    draft: "Brouillon", disputed: "Litige",
  };
  return m[s] ?? s;
}

function EmployerDashboard() {
  const user  = authStore.getUser();
  const token = authStore.getAccessToken() ?? undefined;

  const [createOpen, setCreateOpen] = useState(false);

  const { data: jobsData, loading: jobsLoading, refetch: refetchJobs } = useFetch(
    () => fetchMyJobs(token!),
    [token],
  );

  const jobs        = jobsData?.results ?? [];
  const openJobs    = jobs.filter((j) => j.status === "open").length;
  const activeJobs  = jobs.filter((j) => j.status === "in_progress").length;
  const totalApps   = jobs.reduce((acc, j) => acc + j.applications_count, 0);
  const completedJobs = jobs.filter((j) => j.status === "completed").length;

  return (
    <DashboardShell
      role="employer"
      title="Tableau de bord recrutement"
      subtitle={user ? `${user.first_name} ${user.last_name} · vos offres et candidatures` : "Recrutement"}
      cta={{ label: "Publier une offre", onClick: () => setCreateOpen(true) }}
    >
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Offres actives"
          value={jobsLoading ? "…" : String(openJobs)}
          delta={{ value: `${jobs.length} au total`, positive: openJobs > 0 }}
          icon={Briefcase}
          tint="primary"
        />
        <KpiCard
          label="Candidatures reçues"
          value={jobsLoading ? "…" : String(totalApps)}
          delta={{ value: `sur ${openJobs} offres ouvertes`, positive: totalApps > 0 }}
          icon={Users}
          tint="success"
        />
        <KpiCard
          label="Missions en cours"
          value={jobsLoading ? "…" : String(activeJobs)}
          delta={{ value: `${completedJobs} terminées`, positive: activeJobs > 0 }}
          icon={TrendingUp}
          tint="warning"
        />
        <KpiCard
          label="Taux de complétion"
          value={jobs.length > 0 ? `${Math.round((completedJobs / jobs.length) * 100)}%` : "—"}
          delta={{ value: "vs objectif 80%", positive: completedJobs / Math.max(jobs.length, 1) >= 0.8 }}
          icon={Eye}
          tint="primary"
        />
      </div>

      {/* Graphiques */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 shadow-soft lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Funnel de recrutement</h3>
              <p className="text-xs text-muted-foreground">Vue / Candidatures / Entretiens / Embauchés</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-success font-medium">
              <ArrowUpRight className="h-3 w-3" />Taux conversion 12%
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hiringFunnel}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="stage" tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                />
                <Bar dataKey="count" fill="oklch(0.705 0.185 50)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-soft">
          <div className="mb-4">
            <h3 className="font-semibold">Talents par catégorie</h3>
            <p className="text-xs text-muted-foreground">Disponibles sur BaaraLink</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={talentsByCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 10 }} stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                />
                <Line type="monotone" dataKey="count" stroke="oklch(0.6 0.15 240)" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Offres publiées */}
      <div className="rounded-xl border bg-card shadow-soft">
        <div className="flex items-center justify-between p-5 border-b">
          <div>
            <h3 className="font-semibold">Mes offres publiées</h3>
            <p className="text-xs text-muted-foreground">
              {jobsLoading ? "Chargement…" : `${jobs.length} offre${jobs.length > 1 ? "s" : ""} au total`}
            </p>
          </div>
          <Button variant="hero" size="sm" className="gap-1.5" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />Nouvelle offre
          </Button>
        </div>

        {jobsLoading && (
          <div className="flex items-center justify-center py-12 text-muted-foreground gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />Chargement de vos offres…
          </div>
        )}

        {!jobsLoading && jobs.length === 0 && (
          <div className="py-16 text-center text-muted-foreground">
            <Briefcase className="h-10 w-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">Aucune offre publiée</p>
            <p className="text-sm mt-1">Créez votre première offre pour trouver des talents.</p>
            <Button variant="hero" size="sm" className="mt-4 gap-1.5" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />Publier une offre
            </Button>
          </div>
        )}

        {!jobsLoading && jobs.length > 0 && (
          <div className="divide-y">
            {jobs.slice(0, 8).map((j) => (
              <div
                key={j.id}
                className="flex items-center gap-4 p-4 hover:bg-accent/40 transition-colors"
              >
                {/* Icone statut */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {j.status === "completed" ? <CheckCircle2 className="h-4 w-4" />
                    : j.status === "in_progress" ? <Clock className="h-4 w-4" />
                    : j.status === "disputed" ? <AlertCircle className="h-4 w-4" />
                    : <Briefcase className="h-4 w-4" />}
                </div>

                {/* Infos */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{j.title}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />{j.city}{j.district ? `, ${j.district}` : ""}
                    </span>
                    <span>{jobTypeLabel(j.job_type)}</span>
                    <span>{timeAgo(j.created_at)}</span>
                  </div>
                </div>

                {/* Budget + candidatures */}
                <div className="hidden sm:flex flex-col items-end gap-1">
                  <p className="text-sm font-semibold">
                    {formatBudget(j.budget_min, j.budget_max)}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Users className="h-3 w-3" />{j.applications_count} candidature{j.applications_count > 1 ? "s" : ""}
                    </span>
                    <StatusBadge status={statusVariant(j.status)}>
                      {statusLabel(j.status)}
                    </StatusBadge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {jobs.length > 8 && (
          <div className="p-4 border-t text-center">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/employer">
                Voir toutes les offres ({jobs.length})
              </Link>
            </Button>
          </div>
        )}
      </div>
      <JobCreateModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSuccess={refetchJobs}
      />
    </DashboardShell>
  );
}
