/**
 * ReviewModal — Laisser un avis après une mission terminée (POST /api/v1/reviews/)
 *
 * Notation bidirectionnelle :
 *   - le client note le prestataire assigné (reviewee = job.assigned_to)
 *   - le prestataire note le client          (reviewee = job.client)
 *
 * Contraintes Django (ReviewSerializer / modèle Review) :
 *   - mission au statut "completed", l'utilisateur doit y participer
 *   - un seul avis par (job, reviewer, reviewee)
 *   - commentaire facultatif, mais 20 caractères minimum s'il est renseigné
 */
import { useState } from "react";
import { CheckCircle2, Loader2, Star } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createReview, fetchJob, fetchReviews, ApiError } from "@/lib/api";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const MIN_COMMENT = 20;
const MAX_COMMENT = 1000;

interface Props {
  jobId: string | null;
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

function StarInput({
  value, onChange, label, size = "md",
}: { value: number; onChange: (n: number) => void; label: string; size?: "md" | "sm" }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  const cls = size === "md" ? "h-7 w-7" : "h-5 w-5";
  return (
    <div className="flex items-center gap-1" role="radiogroup" aria-label={label} onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} sur 5`}
          onClick={() => onChange(value === n && size === "sm" ? 0 : n)}
          onMouseEnter={() => setHover(n)}
          className="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Star className={cn(cls, n <= shown ? "fill-warning text-warning" : "text-muted-foreground/40")} />
        </button>
      ))}
    </div>
  );
}

export function ReviewModal({ jobId, open, onClose, onSuccess }: Props) {
  const token = authStore.getAccessToken() ?? "";
  const me = authStore.getUser()?.id ?? "";

  const { data, loading, error: loadError } = useFetch(
    async () => {
      if (!jobId || !open) return null;
      const [job, reviews] = await Promise.all([
        fetchJob(jobId, token),
        fetchReviews({ job: jobId, page_size: 10 }, token),
      ]);
      return { job, already: reviews.results.some((r) => r.reviewer === me) };
    },
    [jobId, open, token, me],
  );

  const [rating, setRating] = useState(0);
  const [quality, setQuality] = useState(0);
  const [punctuality, setPunctuality] = useState(0);
  const [communication, setCommunication] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  function handleClose() {
    setRating(0); setQuality(0); setPunctuality(0); setCommunication(0);
    setComment(""); setError(null); setDone(false);
    onClose();
  }

  const job = data?.job;
  const iAmClient = !!job && job.client === me;
  const revieweeId = job ? (iAmClient ? job.assigned_to : job.client) : null;
  const revieweeName = job ? (iAmClient ? job.assigned_name : job.client_name) : null;

  const trimmed = comment.trim();
  const commentTooShort = trimmed.length > 0 && trimmed.length < MIN_COMMENT;
  const canSubmit = !!revieweeId && rating > 0 && !commentTooShort && !submitting;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!job || !revieweeId || !canSubmit) return;
    setSubmitting(true);
    setError(null);
    try {
      await createReview(
        {
          job: job.id,
          reviewee: revieweeId,
          rating,
          comment: trimmed || undefined,
          quality_rating: quality || undefined,
          punctuality_rating: punctuality || undefined,
          communication_rating: communication || undefined,
        },
        token,
      );
      setDone(true);
      onSuccess?.();
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : "Envoi impossible. Réessayez.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) handleClose(); }}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Laisser un avis</DialogTitle>
          <DialogDescription>
            {job ? <>Mission « {job.title} »{revieweeName && <> · {iAmClient ? "prestataire" : "client"} : {revieweeName}</>}</> : "Chargement…"}
          </DialogDescription>
        </DialogHeader>

        {loading && !data ? (
          <div className="flex items-center justify-center py-10 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin mr-2" /> Chargement…
          </div>
        ) : loadError || !job ? (
          <p className="py-4 text-sm text-destructive">{loadError ?? "Mission introuvable."}</p>
        ) : done || data?.already ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="h-10 w-10 mx-auto text-success" />
            <p className="mt-3 font-semibold">{done ? "Merci pour votre avis !" : "Vous avez déjà noté cette mission."}</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={handleClose}>Fermer</Button>
          </div>
        ) : job.status !== "completed" ? (
          <p className="py-4 text-sm text-muted-foreground">Vous pourrez noter cette mission une fois qu'elle sera terminée.</p>
        ) : !revieweeId ? (
          <p className="py-4 text-sm text-muted-foreground">Aucun prestataire n'a été assigné à cette mission.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Note globale *</Label>
              <StarInput value={rating} onChange={setRating} label="Note globale" />
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium">Détails <span className="text-muted-foreground font-normal">(facultatif)</span></legend>
              {([
                ["Qualité", quality, setQuality],
                ["Ponctualité", punctuality, setPunctuality],
                ["Communication", communication, setCommunication],
              ] as const).map(([label, val, set]) => (
                <div key={label} className="flex items-center justify-between gap-3">
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <StarInput value={val} onChange={set} label={label} size="sm" />
                </div>
              ))}
            </fieldset>

            <div className="space-y-1.5">
              <Label htmlFor="review-comment">Commentaire <span className="text-muted-foreground font-normal">(facultatif)</span></Label>
              <Textarea
                id="review-comment" rows={4} maxLength={MAX_COMMENT}
                value={comment} onChange={(e) => setComment(e.target.value)}
                placeholder="Décrivez votre expérience…"
                aria-invalid={commentTooShort}
              />
              <p className={cn("text-xs", commentTooShort ? "text-destructive" : "text-muted-foreground")}>
                {commentTooShort
                  ? `Encore ${MIN_COMMENT - trimmed.length} caractère(s) — ${MIN_COMMENT} minimum.`
                  : `${trimmed.length} / ${MAX_COMMENT}`}
              </p>
            </div>

            {error && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={handleClose}>Annuler</Button>
              <Button type="submit" variant="brand" disabled={!canSubmit}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Publier l'avis
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
