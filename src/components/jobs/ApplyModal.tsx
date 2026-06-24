/**
 * ApplyModal — Formulaire de candidature (prestataire)
 * Appelle POST /api/v1/jobs/{id}/apply/ via applyToJob()
 */
import { useState } from "react";
import { Briefcase, MapPin, Wallet } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Button }   from "@/components/ui/button";
import { Input }    from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label }    from "@/components/ui/label";
import { applyToJob, ApiError, type JobListItem } from "@/lib/api";
import { authStore } from "@/lib/auth";
import { formatBudget, jobTypeLabel } from "@/lib/format";

interface Props {
  job: JobListItem | null;
  open: boolean;
  onClose: () => void;
  onSuccess?: (jobId: string) => void;
}

export function ApplyModal({ job, open, onClose, onSuccess }: Props) {
  const token = authStore.getAccessToken() ?? undefined;

  const [coverLetter,   setCoverLetter]   = useState("");
  const [proposedPrice, setProposedPrice] = useState("");
  const [availableDate, setAvailableDate] = useState("");
  const [loading,       setLoading]       = useState(false);
  const [error,         setError]         = useState<string | null>(null);
  const [done,          setDone]          = useState(false);

  function reset() {
    setCoverLetter(""); setProposedPrice(""); setAvailableDate("");
    setError(null); setDone(false);
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !job) return;
    setError(null);
    setLoading(true);
    try {
      await applyToJob(
        job.id,
        {
          cover_letter:   coverLetter.trim() || undefined,
          proposed_price: proposedPrice ? Number(proposedPrice) : undefined,
          available_date: availableDate || undefined,
        },
        token,
      );
      setDone(true);
      onSuccess?.(job.id);
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : "Erreur lors de la candidature.");
    } finally {
      setLoading(false);
    }
  }

  if (!job) return null;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Postuler à cette mission</DialogTitle>
          <DialogDescription>
            Votre candidature sera envoyée directement au client.
          </DialogDescription>
        </DialogHeader>

        {/* Récapitulatif de la mission */}
        <div className="rounded-xl border bg-accent/40 p-4 space-y-2">
          <p className="font-semibold text-sm">{job.title}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Briefcase className="h-3 w-3" />{jobTypeLabel(job.job_type)}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />{job.city}{job.district ? `, ${job.district}` : ""}
            </span>
            <span className="flex items-center gap-1">
              <Wallet className="h-3 w-3" />{formatBudget(job.budget_min, job.budget_max)}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Publié par {job.client_name}</p>
        </div>

        {/* Succès */}
        {done ? (
          <div className="py-6 text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success text-2xl">
              ✓
            </div>
            <p className="font-semibold">Candidature envoyée !</p>
            <p className="text-sm text-muted-foreground">
              Le client recevra une notification et vous contactera si votre profil correspond.
            </p>
            <Button variant="outline" onClick={handleClose}>Fermer</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-1">
            {/* Lettre de motivation */}
            <div className="space-y-1.5">
              <Label htmlFor="cover">Message au client</Label>
              <Textarea
                id="cover"
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Présentez-vous brièvement et expliquez pourquoi vous êtes le bon profil pour cette mission…"
                className="min-h-[110px] resize-none"
                maxLength={1000}
              />
              <p className="text-[11px] text-muted-foreground text-right">
                {coverLetter.length}/1000
              </p>
            </div>

            {/* Prix proposé */}
            <div className="space-y-1.5">
              <Label htmlFor="price">Prix proposé (FCFA)</Label>
              <Input
                id="price"
                type="number"
                min={1000}
                step={500}
                value={proposedPrice}
                onChange={(e) => setProposedPrice(e.target.value)}
                placeholder={
                  job.budget_min
                    ? `Budget client : ${formatBudget(job.budget_min, job.budget_max)}`
                    : "Votre tarif en FCFA"
                }
              />
              <p className="text-[11px] text-muted-foreground">
                Laissez vide pour accepter le budget du client.
              </p>
            </div>

            {/* Disponibilité */}
            <div className="space-y-1.5">
              <Label htmlFor="avail">Disponible à partir du</Label>
              <Input
                id="avail"
                type="date"
                value={availableDate}
                onChange={(e) => setAvailableDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            {/* Erreur */}
            {error && (
              <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-1">
              <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
                Annuler
              </Button>
              <Button type="submit" variant="hero" disabled={loading}>
                {loading ? "Envoi…" : "Envoyer ma candidature"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
