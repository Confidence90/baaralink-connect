import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { JobApplicationsPanel } from "@/components/jobs/JobApplicationsPanel";
import { ReviewModal } from "@/components/jobs/ReviewModal";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { fetchMyJobs, type JobListItem } from "@/lib/api";
import { ChevronDown, Loader2, Users } from "lucide-react";
import { timeAgo } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/employer/applications")({
  head: () => ({ meta: [{ title: "Candidatures — BaaraLink" }] }),
  component: Applications,
});

/**
 * Offres à afficher : celles qui ont des candidatures en attente
 * (applications_count ne compte que les "pending") et les missions en cours,
 * qu'il faut pouvoir marquer terminées.
 */
function isRelevant(j: JobListItem): boolean {
  return (j.status === "open" && j.applications_count > 0) || j.status === "in_progress";
}

function Applications() {
  const token = authStore.getAccessToken() ?? "";
  const { data, loading, error, refetch } = useFetch(() => fetchMyJobs(token), [token]);
  const jobs = (data?.results ?? []).filter(isRelevant);
  const [openId, setOpenId] = useState<string | null>(null);
  const [reviewJobId, setReviewJobId] = useState<string | null>(null);

  return (
    <DashboardShell role="employer" title="Candidatures" subtitle="Examinez, acceptez ou refusez les postulants à vos offres.">
      <div className="rounded-2xl border bg-card shadow-soft overflow-hidden">
        {loading && !data ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement…
          </div>
        ) : error ? (
          <div className="p-6 text-sm text-destructive">{error}</div>
        ) : jobs.length === 0 ? (
          <div className="py-16 text-center">
            <Users className="h-10 w-10 mx-auto text-muted-foreground" />
            <p className="mt-3 font-semibold">Aucune candidature pour l'instant</p>
            <p className="text-sm text-muted-foreground mt-1">Les candidatures s'afficheront ici dès réception.</p>
            <Button variant="brand" size="sm" className="mt-4" asChild>
              <Link to="/dashboard/employer/jobs">Voir mes offres</Link>
            </Button>
          </div>
        ) : (
          <ul className="divide-y">
            {jobs.map((j) => {
              const expanded = openId === j.id;
              return (
                <li key={j.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(expanded ? null : j.id)}
                    aria-expanded={expanded}
                    className="w-full p-4 lg:p-5 flex items-center gap-4 text-left hover:bg-muted/40 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{j.title}</p>
                      <p className="text-xs text-muted-foreground">{j.city} · {timeAgo(j.created_at)}</p>
                    </div>
                    {j.status === "in_progress" ? (
                      <StatusBadge status="info">En cours</StatusBadge>
                    ) : (
                      <StatusBadge status="pending">{j.applications_count} en attente</StatusBadge>
                    )}
                    <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", expanded && "rotate-180")} />
                  </button>
                  {expanded && (
                    <div className="px-4 lg:px-5 pb-5">
                      <JobApplicationsPanel jobId={j.id} onChanged={refetch} onCompleted={setReviewJobId} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <ReviewModal jobId={reviewJobId} open={reviewJobId !== null} onClose={() => setReviewJobId(null)} />
    </DashboardShell>
  );
}
