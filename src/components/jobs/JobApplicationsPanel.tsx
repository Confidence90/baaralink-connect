/**
 * JobApplicationsPanel — Gestion des candidatures d'une offre (employeur)
 *
 * Charge le détail via GET /jobs/{id}/ (qui embarque `applications`), puis :
 *   - PATCH /jobs/{id}/applications/{appId}/accept/  → assigne le prestataire, statut in_progress
 *   - PATCH /jobs/{id}/applications/{appId}/reject/
 *   - PATCH /jobs/{id}/complete/  (mission en cours → terminée)
 *   - PATCH /jobs/{id}/cancel/    (mission ouverte → annulée)
 *
 * Côté Django, toutes ces actions sont réservées au client propriétaire de l'offre.
 */
import { useState } from "react";
import { Check, X, Loader2, Phone, CalendarDays, CheckCircle2, Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  fetchJob, acceptApplication, rejectApplication, completeJob, cancelJob,
  ApiError, type Application, type ApplicationStatus,
} from "@/lib/api";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { formatFCFA, getInitials, timeAgo } from "@/lib/format";

const APP_STATUS: Record<ApplicationStatus, { label: string; tone: "pending" | "success" | "error" | "neutral" }> = {
  pending:   { label: "En attente", tone: "pending" },
  accepted:  { label: "Acceptée",   tone: "success" },
  rejected:  { label: "Refusée",    tone: "error" },
  withdrawn: { label: "Retirée",    tone: "neutral" },
};

interface Props {
  jobId: string;
  /** Appelé après toute action qui modifie l'offre (pour rafraîchir la liste parente). */
  onChanged?: () => void;
  /** Appelé quand la mission vient d'être marquée terminée (pour proposer de laisser un avis). */
  onCompleted?: (jobId: string) => void;
}

export function JobApplicationsPanel({ jobId, onChanged, onCompleted }: Props) {
  const token = authStore.getAccessToken() ?? "";
  const { data: job, loading, error, refetch } = useFetch(() => fetchJob(jobId, token), [jobId, token]);

  const [busy, setBusy] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  async function run(key: string, fn: () => Promise<unknown>, confirmMsg?: string) {
    if (confirmMsg && !window.confirm(confirmMsg)) return;
    setBusy(key);
    setActionError(null);
    try {
      await fn();
      refetch();
      onChanged?.();
      if (key === "complete") onCompleted?.(jobId);
    } catch (err) {
      setActionError(err instanceof ApiError ? err.detail : "Action impossible. Réessayez.");
    } finally {
      setBusy(null);
    }
  }

  if (loading && !job) {
    return (
      <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin mr-2" /> Chargement des candidatures…
      </div>
    );
  }
  if (error || !job) {
    return <p className="py-4 text-sm text-destructive">{error ?? "Offre introuvable."}</p>;
  }

  const apps: Application[] = job.applications ?? [];
  const canDecide = job.status === "open";

  return (
    <div className="space-y-4">
      {/* Actions sur l'offre */}
      <div className="flex flex-wrap items-center gap-2">
        {job.status === "in_progress" && (
          <>
            <p className="text-sm text-muted-foreground mr-auto">
              Mission confiée à <span className="font-medium text-foreground">{job.assigned_name ?? "—"}</span>
              {job.agreed_price != null && <> · {formatFCFA(job.agreed_price)}</>}
            </p>
            <Button
              size="sm" variant="brand" disabled={busy !== null}
              onClick={() => run("complete", () => completeJob(job.id, token),
                "Confirmer que la mission est terminée ? Vous pourrez ensuite noter le prestataire.")}
            >
              {busy === "complete" ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
              Marquer terminée
            </Button>
          </>
        )}
        {(job.status === "open" || job.status === "draft") && (
          <Button
            size="sm" variant="outline" className="ml-auto" disabled={busy !== null}
            onClick={() => run("cancel", () => cancelJob(job.id, token),
              "Annuler cette offre ? Les candidats ne pourront plus postuler.")}
          >
            {busy === "cancel" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Ban className="h-4 w-4" />}
            Annuler l'offre
          </Button>
        )}
      </div>

      {actionError && (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{actionError}</p>
      )}

      {apps.length === 0 ? (
        <p className="py-4 text-sm text-muted-foreground">Aucune candidature reçue pour cette offre.</p>
      ) : (
        <ul className="divide-y rounded-xl border bg-background">
          {apps.map((a) => {
            const st = APP_STATUS[a.status] ?? APP_STATUS.pending;
            return (
              <li key={a.id} className="p-4 flex flex-col sm:flex-row sm:items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {getInitials(a.applicant_name || "?")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{a.applicant_name || "Candidat"}</span>
                    <StatusBadge status={st.tone}>{st.label}</StatusBadge>
                  </div>
                  <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    {a.applicant_phone && (
                      <a href={`tel:${a.applicant_phone}`} className="inline-flex items-center gap-1 hover:text-foreground">
                        <Phone className="h-3 w-3" /> {a.applicant_phone}
                      </a>
                    )}
                    {a.available_date && (
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3 w-3" /> Dispo. le {new Date(a.available_date).toLocaleDateString("fr-FR")}
                      </span>
                    )}
                    <span>{timeAgo(a.created_at)}</span>
                  </p>
                  {a.cover_letter && (
                    <p className="mt-2 text-sm whitespace-pre-line text-foreground/90">{a.cover_letter}</p>
                  )}
                </div>
                <div className="flex sm:flex-col items-end gap-2 shrink-0">
                  <span className="text-sm font-semibold tabular-nums">
                    {a.proposed_price != null ? formatFCFA(a.proposed_price) : "Prix non proposé"}
                  </span>
                  {canDecide && a.status === "pending" && (
                    <div className="flex gap-2">
                      <Button
                        size="sm" variant="outline" disabled={busy !== null}
                        onClick={() => run(`reject-${a.id}`, () => rejectApplication(job.id, a.id, token))}
                      >
                        {busy === `reject-${a.id}` ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
                        Refuser
                      </Button>
                      <Button
                        size="sm" variant="brand" disabled={busy !== null}
                        onClick={() => run(`accept-${a.id}`, () => acceptApplication(job.id, a.id, token),
                          `Accepter ${a.applicant_name || "ce candidat"} ? Les autres candidatures seront automatiquement refusées.`)}
                      >
                        {busy === `accept-${a.id}` ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                        Accepter
                      </Button>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
