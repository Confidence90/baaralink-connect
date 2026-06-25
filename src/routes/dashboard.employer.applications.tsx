import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { fetchMyJobs } from "@/lib/api";
import { Loader2, Users } from "lucide-react";
import { timeAgo } from "@/lib/format";

export const Route = createFileRoute("/dashboard/employer/applications")({
  head: () => ({ meta: [{ title: "Candidatures — BaaraLink" }] }),
  component: Applications,
});

function Applications() {
  const token = authStore.getAccessToken() ?? "";
  const { data, loading } = useFetch(() => fetchMyJobs(token), [token]);
  const jobs = (data?.results ?? []).filter((j) => j.applications_count > 0);

  return (
    <DashboardShell role="employer" title="Candidatures" subtitle="Postulants sur vos offres en cours.">
      <div className="rounded-2xl border bg-card shadow-soft overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement…
          </div>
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
            {jobs.map((j) => (
              <li key={j.id} className="p-4 lg:p-5 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{j.title}</p>
                  <p className="text-xs text-muted-foreground">{j.city} · {timeAgo(j.created_at)}</p>
                </div>
                <StatusBadge status="pending">{j.applications_count} candidat·e·s</StatusBadge>
                <Button variant="outline" size="sm">Examiner</Button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <PlaceholderSection
        title="Accepter / Refuser depuis la liste"
        description="L'endpoint PATCH /jobs/{id}/applications/{appId}/accept|reject/ sera relié à un panneau latéral détaillé."
      />
    </DashboardShell>
  );
}
