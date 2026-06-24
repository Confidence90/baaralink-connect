/**
 * JobCreateModal — Formulaire de création d'offre (employeur)
 * Appelle POST /api/v1/jobs/ via createJob()
 * Charge les catégories depuis /api/v1/profiles/categories/
 */
import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Button }   from "@/components/ui/button";
import { Input }    from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label }    from "@/components/ui/label";
import { createJob, fetchCategories, ApiError, type JobType, type UrgencyLevel } from "@/lib/api";
import { authStore } from "@/lib/auth";
import { useFetch }  from "@/lib/hooks";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const JOB_TYPES: { value: JobType; label: string }[] = [
  { value: "mission",    label: "Mission ponctuelle" },
  { value: "full_time",  label: "Emploi CDI" },
  { value: "part_time",  label: "Temps partiel" },
  { value: "contract",   label: "CDD / Contrat" },
  { value: "freelance",  label: "Freelance" },
  { value: "internship", label: "Stage" },
];

const URGENCY: { value: UrgencyLevel; label: string }[] = [
  { value: "low",    label: "Pas urgent" },
  { value: "medium", label: "Sous 48h" },
  { value: "high",   label: "Urgent (aujourd'hui)" },
];

const CITIES = ["Bamako", "Ségou", "Mopti", "Sikasso", "Kayes", "Tombouctou", "Gao", "Koulikoro"];

export function JobCreateModal({ open, onClose, onSuccess }: Props) {
  const token = authStore.getAccessToken() ?? undefined;

  // Formulaire
  const [title,      setTitle]      = useState("");
  const [desc,       setDesc]       = useState("");
  const [jobType,    setJobType]    = useState<JobType>("mission");
  const [urgency,    setUrgency]    = useState<UrgencyLevel>("low");
  const [city,       setCity]       = useState("Bamako");
  const [district,   setDistrict]   = useState("");
  const [budgetMin,  setBudgetMin]  = useState("");
  const [budgetMax,  setBudgetMax]  = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [startDate,  setStartDate]  = useState("");
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState<string | null>(null);

  // Catégories depuis l'API
  const { data: categories = [] } = useFetch(() => fetchCategories(), []);

  function reset() {
    setTitle(""); setDesc(""); setJobType("mission"); setUrgency("low");
    setCity("Bamako"); setDistrict(""); setBudgetMin(""); setBudgetMax("");
    setCategoryId(""); setStartDate(""); setError(null);
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setError(null);
    setLoading(true);
    try {
      await createJob(
        {
          title:       title.trim(),
          description: desc.trim(),
          job_type:    jobType,
          urgency,
          city,
          district:    district.trim() || undefined,
          budget_min:  budgetMin ? Number(budgetMin) : undefined,
          budget_max:  budgetMax ? Number(budgetMax) : undefined,
          category_id: categoryId || undefined,
          start_date:  startDate || undefined,
        },
        token,
      );
      reset();
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : "Erreur lors de la publication.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Publier une offre</DialogTitle>
          <DialogDescription>
            Décrivez votre besoin pour recevoir des candidatures de prestataires qualifiés.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-2">
          {/* Titre */}
          <div className="space-y-1.5">
            <Label htmlFor="job-title">Intitulé du poste / mission <span className="text-destructive">*</span></Label>
            <Input
              id="job-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex : Électricien pour installation tableau électrique"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="job-desc">Description <span className="text-destructive">*</span></Label>
            <Textarea
              id="job-desc"
              required
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Décrivez les tâches, compétences requises, conditions de travail…"
              className="min-h-[120px] resize-none"
            />
          </div>

          {/* Type + Urgence */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Type de contrat</Label>
              <Select value={jobType} onValueChange={(v) => setJobType(v as JobType)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {JOB_TYPES.map((t) => (
                    <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Urgence</Label>
              <Select value={urgency} onValueChange={(v) => setUrgency(v as UrgencyLevel)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {URGENCY.map((u) => (
                    <SelectItem key={u.value} value={u.value}>{u.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Catégorie */}
          {categories && categories.length > 0 && (
            <div className="space-y-1.5">
              <Label>Catégorie</Label>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger><SelectValue placeholder="Sélectionner une catégorie" /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Ville + Quartier */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Ville <span className="text-destructive">*</span></Label>
              <Select value={city} onValueChange={setCity}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="district">Quartier / Commune</Label>
              <Input
                id="district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Ex : Badalabougou"
              />
            </div>
          </div>

          {/* Budget */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="budget-min">Budget minimum (FCFA)</Label>
              <Input
                id="budget-min"
                type="number"
                min={1000}
                step={1000}
                value={budgetMin}
                onChange={(e) => setBudgetMin(e.target.value)}
                placeholder="Ex : 25 000"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="budget-max">Budget maximum (FCFA)</Label>
              <Input
                id="budget-max"
                type="number"
                min={1000}
                step={1000}
                value={budgetMax}
                onChange={(e) => setBudgetMax(e.target.value)}
                placeholder="Ex : 75 000"
              />
            </div>
          </div>

          {/* Date de début */}
          <div className="space-y-1.5">
            <Label htmlFor="start-date">Date de début souhaitée</Label>
            <Input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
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
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
              Annuler
            </Button>
            <Button type="submit" variant="hero" disabled={loading}>
              {loading ? "Publication…" : "Publier l'offre"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
