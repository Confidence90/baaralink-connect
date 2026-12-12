import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { fetchAssignedJobs, type JobListItem } from "@/lib/api";
import { formatBudget, jobTypeLabel, timeAgo } from "@/lib/format";
import { Loader2, MapPin, Briefcase, Star } from "lucide-react";
import { ReviewModal } from "@/components/jobs/ReviewModal";

export const Route = createFileRoute("/dashboard/provider/missions")({
  head: () => ({ meta: [{ title: "Mes missions — BaaraLink" }] }),
  component: ProviderMissions,
});

function statusLabel(s: JobListItem["status"]): string {
  const m: Record<string, string> = {
    open: "Ouvert", in_progress: "En cours", completed: "Terminée",
    cancelled: "Annulée", draft: "Brouillon", disputed: "Litige",
  };
  return m[s] ?? s;
}

function ProviderMissions() {
  const token = authStore.getAccessToken() ?? "";
  const { data, loading, error } = useFetch(() => fetchAssignedJobs(token), [token]);
  const jobs = data?.results ?? [];
  const [reviewJobId, setReviewJobId] = useState<string | null>(null);

  return (
    <DashboardShell role="provider" title="Mes missions" subtitle="Suivi des missions qui vous sont assignées." cta={{ label: "Trouver une mission", to: "/search" }}>
      <div className="rounded-2xl border bg-card shadow-soft overflow-hidden">
        {loading && (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement…
          </div>
        )}
        {!loading && error && (
          <div className="p-6 text-sm text-destructive">{error}</div>
        )}
        {!loading && !error && jobs.length === 0 && (
          <div className="text-center py-16 px-6">
            <Briefcase className="h-10 w-10 mx-auto text-muted-foreground" />
            <p className="mt-3 font-semibold">Aucune mission assignée</p>
            <p className="text-sm text-muted-foreground mt-1">Postulez à des offres pour démarrer.</p>
            <Button variant="brand" size="sm" className="mt-4" asChild>
              <Link to="/search">Parcourir les missions</Link>
            </Button>
          </div>
        )}
        {!loading && jobs.length > 0 && (
          <ul className="divide-y">
            {jobs.map((j) => (
              <li key={j.id} className="p-4 lg:p-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold truncate">{j.title}</span>
                    <StatusBadge status="info">{statusLabel(j.status)}</StatusBadge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-3">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {j.city}</span>
                    <span>{jobTypeLabel(j.job_type)}</span>
                    <span>{timeAgo(j.created_at)}</span>
                  </p>
                </div>
                <p className="text-sm font-semibold tabular-nums">{formatBudget(j.budget_min, j.budget_max)}</p>
                {j.status === "completed" && (
                  <Button variant="outline" size="sm" onClick={() => setReviewJobId(j.id)}>
                    <Star className="h-4 w-4" /> Noter le client
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
      <ReviewModal jobId={reviewJobId} open={reviewJobId !== null} onClose={() => setReviewJobId(null)} />
    </DashboardShell>
  );
}