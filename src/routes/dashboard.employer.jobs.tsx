import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Plus, MapPin, Star } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { fetchMyJobs, type JobListItem } from "@/lib/api";
import { formatBudget, jobTypeLabel, timeAgo } from "@/lib/format";
import { JobCreateModal } from "@/components/jobs/JobCreateModal";
import { ReviewModal } from "@/components/jobs/ReviewModal";

export const Route = createFileRoute("/dashboard/employer/jobs")({
  head: () => ({ meta: [{ title: "Mes offres — BaaraLink" }] }),
  component: EmployerJobs,
});

function statusLabel(s: JobListItem["status"]): string {
  const m: Record<string, string> = {
    open: "Ouverte", in_progress: "En cours", completed: "Terminée",
    cancelled: "Annulée", draft: "Brouillon", disputed: "Litige",
  };
  return m[s] ?? s;
}

function EmployerJobs() {
  const token = authStore.getAccessToken() ?? "";
  const [open, setOpen] = useState(false);
  const [reviewJobId, setReviewJobId] = useState<string | null>(null);
  const { data, loading, refetch } = useFetch(() => fetchMyJobs(token), [token]);
  const jobs = data?.results ?? [];

  return (
    <DashboardShell role="employer" title="Mes offres" subtitle="Toutes les offres publiées par votre organisation." cta={{ label: "Nouvelle offre", onClick: () => setOpen(true) }}>
      <div className="rounded-2xl border bg-card shadow-soft overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement…
          </div>
        ) : jobs.length === 0 ? (
          <div className="py-16 text-center text-muted-foreground">
            <p className="font-semibold text-foreground">Aucune offre publiée.</p>
            <p className="text-sm mt-1">Publiez votre première offre pour attirer des talents.</p>
            <Button variant="brand" size="sm" className="mt-4" onClick={() => setOpen(true)}>
              <Plus className="h-4 w-4" /> Créer une offre
            </Button>
          </div>
        ) : (
          <ul className="divide-y">
            {jobs.map((j) => (
              <li key={j.id} className="p-4 lg:p-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold truncate">{j.title}</span>
                    <StatusBadge status={j.status === "completed" ? "success" : j.status === "open" ? "pending" : "info"}>{statusLabel(j.status)}</StatusBadge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-3 flex-wrap">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {j.city}</span>
                    <span>{jobTypeLabel(j.job_type)}</span>
                    <span>{j.applications_count} candidatures</span>
                    <span>{timeAgo(j.created_at)}</span>
                  </p>
                </div>
                <p className="text-sm font-semibold tabular-nums">{formatBudget(j.budget_min, j.budget_max)}</p>
                {j.status === "completed" ? (
                  <Button variant="outline" size="sm" onClick={() => setReviewJobId(j.id)}>
                    <Star className="h-4 w-4" /> Laisser un avis
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/dashboard/employer/applications">Voir candidatures</Link>
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
      <JobCreateModal open={open} onClose={() => setOpen(false)} onSuccess={refetch} />
      <ReviewModal jobId={reviewJobId} open={reviewJobId !== null} onClose={() => setReviewJobId(null)} />
    </DashboardShell>
  );
}