/**
 * Profil prestataire — /profile/provider
 * Permet au prestataire connecté de compléter son profil via PATCH /api/v1/profiles/me/
 * Inclut : bio, localisation, catégories, compétences, tarifs, disponibilité
 */
import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  User, MapPin, Briefcase, Wallet, Star, BadgeCheck,
  CheckCircle2, ChevronDown, ChevronUp, Save, Camera, Loader2,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button }   from "@/components/ui/button";
import { Input }    from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label }    from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import {
  fetchMyProfile, fetchCategories, updateMyProfile,
  ApiError,
  type AvailabilityStatus, type ExperienceLevel, type ProfileDetail,
} from "@/lib/api";

export const Route = createFileRoute("/profile/provider")({
  head: () => ({ meta: [{ title: "Mon profil — BaaraLink" }] }),
  component: ProviderProfilePage,
});

// ─── Constantes ───────────────────────────────────────────────────────────────

const EXPERIENCE_OPTIONS: { value: ExperienceLevel; label: string }[] = [
  { value: "beginner",     label: "Débutant (< 1 an)" },
  { value: "intermediate", label: "Intermédiaire (1–3 ans)" },
  { value: "experienced",  label: "Expérimenté (3–5 ans)" },
  { value: "expert",       label: "Expert (5+ ans)" },
];

const AVAILABILITY_OPTIONS: { value: AvailabilityStatus; label: string; color: string }[] = [
  { value: "available",   label: "Disponible",   color: "text-success" },
  { value: "busy",        label: "Occupé",        color: "text-warning-foreground" },
  { value: "unavailable", label: "Indisponible",  color: "text-muted-foreground" },
];

const CITIES = ["Bamako", "Ségou", "Mopti", "Sikasso", "Kayes", "Tombouctou", "Gao", "Koulikoro"];

// ─── Score de complétion ──────────────────────────────────────────────────────

function CompletionBar({ score }: { score: number }) {
  const color =
    score >= 80 ? "bg-success" :
    score >= 50 ? "bg-warning-foreground" : "bg-primary";

  return (
    <div className="rounded-xl border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-semibold text-sm">Complétion du profil</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {score < 50 ? "Complétez votre profil pour apparaître dans les résultats." :
             score < 80 ? "Bon début ! Ajoutez vos compétences pour augmenter vos chances." :
             "Excellent profil ! Vous êtes bien visible par les employeurs."}
          </p>
        </div>
        <span className="text-2xl font-bold">{score}%</span>
      </div>
      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-700", color)}
          style={{ width: `${score}%` }}
        />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2 text-[10px] text-muted-foreground">
        {[
          { label: "Bio",         done: score >= 20 },
          { label: "Photo",       done: score >= 40 },
          { label: "Localisation",done: score >= 50 },
          { label: "Compétences", done: score >= 80 },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <CheckCircle2 className={cn("h-3 w-3", item.done ? "text-success" : "text-muted-foreground/40")} />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Section pliable ──────────────────────────────────────────────────────────

function Section({
  title, subtitle, icon: Icon, children, defaultOpen = true,
}: {
  title: string; subtitle?: string; icon: React.ElementType;
  children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border bg-card shadow-soft overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-5 text-left hover:bg-accent/40 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <p className="font-semibold text-sm">{title}</p>
            {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>
      {open && <div className="px-5 pb-5 border-t pt-5 space-y-4">{children}</div>}
    </div>
  );
}

// ─── Page principale ──────────────────────────────────────────────────────────

function ProviderProfilePage() {
  const token = authStore.getAccessToken() ?? undefined;
  const user  = authStore.getUser();

  const { data: profile, loading: profileLoading, refetch } = useFetch(
    () => fetchMyProfile(token!),
    [token],
  );
  const { data: categoriesData } = useFetch(() => fetchCategories(), []);
  const allCategories = categoriesData ?? [];

  // Formulaire — initialisé depuis le profil chargé
  const [bio,             setBio]           = useState("");
  const [city,            setCity]          = useState("Bamako");
  const [district,        setDistrict]      = useState("");
  const [experience,      setExperience]    = useState<ExperienceLevel>("beginner");
  const [hourlyRate,      setHourlyRate]    = useState("");
  const [minRate,         setMinRate]       = useState("");
  const [availability,    setAvailability]  = useState<AvailabilityStatus>("available");
  const [selectedCatIds,  setCatIds]        = useState<string[]>([]);
  const [selectedSkillIds,setSkillIds]      = useState<string[]>([]);

  const [saving,  setSaving]  = useState(false);
  const [saved,   setSaved]   = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  // Pré-remplir les champs une fois le profil chargé
  useEffect(() => {
    if (!profile) return;
    setBio(profile.bio || "");
    setCity(profile.city || "Bamako");
    setDistrict(profile.district ?? "");
    setExperience((profile.experience_level as ExperienceLevel) || "beginner");
    setHourlyRate(profile.hourly_rate ? String(profile.hourly_rate) : "");
    setMinRate(profile.min_rate ? String(profile.min_rate) : "");
    setAvailability((profile.availability as AvailabilityStatus) || "available");
  }, [profile]);

  // Pré-sélection : /profiles/me/ renvoie categories et skills sous forme
  // d'objets complets ({ id, name, ... }), pas de simples noms.
  const preselectedCatIds = (profile?.categories ?? []).map((c) => c.id);
  const preselectedSkillIds = (profile?.skills ?? []).map((s) => s.id);

  useEffect(() => {
    if (preselectedCatIds.length > 0 && selectedCatIds.length === 0) {
      setCatIds(preselectedCatIds);
    }
    if (preselectedSkillIds.length > 0 && selectedSkillIds.length === 0) {
      setSkillIds(preselectedSkillIds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselectedCatIds.join(","), preselectedSkillIds.join(",")]);

  // Skills disponibles = union des skills des catégories sélectionnées
  const availableSkills = allCategories
    .filter((c) => selectedCatIds.includes(c.id))
    .flatMap((c) => c.skills);

  function toggleCat(id: string) {
    setCatIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
    // Retire les skills des catégories désélectionnées
    setSkillIds((prev) => {
      const removedCat = allCategories.find((c) => c.id === id);
      if (!removedCat) return prev;
      const removedSkillIds = removedCat.skills.map((s) => s.id);
      return prev.filter((s) => !removedSkillIds.includes(s));
    });
  }

  function toggleSkill(id: string) {
    setSkillIds((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setError(null);
    setSaving(true);
    try {
      await updateMyProfile(
        {
          bio:              bio.trim() || undefined,
          city,
          district:         district.trim() || undefined,
          experience_level: experience,
          hourly_rate:      hourlyRate ? Number(hourlyRate) : undefined,
          min_rate:         minRate    ? Number(minRate)    : undefined,
          availability,
          category_ids:     selectedCatIds.length > 0 ? selectedCatIds : undefined,
          skill_ids:        selectedSkillIds.length > 0 ? selectedSkillIds : undefined,
        },
        token,
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      refetch();
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : "Erreur lors de la sauvegarde.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardShell
      role="provider"
      title="Mon profil"
      subtitle="Complétez votre profil pour maximiser vos chances d'être recruté."
    >
      {profileLoading ? (
        <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />Chargement du profil…
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-5">

          {/* Score de complétion */}
          <CompletionBar score={profile?.completion_score ?? 0} />

          {/* ── Identité ── */}
          <Section title="Identité" subtitle="Photo, nom et présentation" icon={User}>
            {/* Avatar */}
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="h-20 w-20 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl font-bold border-2 border-primary/20">
                  {user ? `${user.first_name.charAt(0)}${user.last_name.charAt(0)}` : "?"}
                </div>
                <button
                  type="button"
                  className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border bg-card shadow-soft hover:bg-accent transition-colors"
                  title="Changer la photo (bientôt)"
                  disabled
                >
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex-1 space-y-0.5">
                <p className="font-semibold">{user?.first_name} {user?.last_name}</p>
                <p className="text-sm text-muted-foreground">{user?.phone_number}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Upload photo bientôt disponible (v2)
                </p>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-1.5">
              <Label htmlFor="bio">
                Présentation <span className="text-muted-foreground text-xs font-normal">(max 500 caractères)</span>
              </Label>
              <Textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value.slice(0, 500))}
                placeholder="Décrivez votre parcours, vos spécialités, ce qui vous distingue…"
                className="min-h-[100px] resize-none"
              />
              <p className="text-[11px] text-muted-foreground text-right">{bio.length}/500</p>
            </div>
          </Section>

          {/* ── Localisation ── */}
          <Section title="Localisation" subtitle="Ville et quartier d'intervention" icon={MapPin}>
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
                  placeholder="Ex : Badalabougou, ACI 2000"
                />
              </div>
            </div>
          </Section>

          {/* ── Catégories & Compétences ── */}
          <Section title="Compétences" subtitle="Catégories et domaines d'expertise" icon={Briefcase}>
            {allCategories.length === 0 ? (
              <p className="text-sm text-muted-foreground">Chargement des catégories…</p>
            ) : (
              <>
                <div className="space-y-2">
                  <Label>Catégories d'activité</Label>
                  <div className="flex flex-wrap gap-2">
                    {allCategories.map((cat) => {
                      const selected = selectedCatIds.includes(cat.id);
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => toggleCat(cat.id)}
                          className={cn(
                            "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
                            selected
                              ? "border-primary bg-primary text-primary-foreground shadow-soft"
                              : "border-input bg-card hover:bg-accent hover:border-primary/40"
                          )}
                        >
                          {cat.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {availableSkills.length > 0 && (
                  <div className="space-y-2">
                    <Label>Compétences spécifiques</Label>
                    <div className="flex flex-wrap gap-2">
                      {availableSkills.map((skill) => {
                        const selected = selectedSkillIds.includes(skill.id);
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            onClick={() => toggleSkill(skill.id)}
                            className={cn(
                              "rounded-full border px-3 py-1 text-xs font-medium transition-all",
                              selected
                                ? "border-primary/60 bg-primary/10 text-primary"
                                : "border-input bg-card hover:bg-accent"
                            )}
                          >
                            {skill.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {selectedCatIds.length === 0 && (
                  <p className="text-xs text-muted-foreground">
                    Sélectionnez au moins une catégorie pour afficher les compétences associées.
                  </p>
                )}
              </>
            )}
          </Section>

          {/* ── Tarification ── */}
          <Section title="Tarification" subtitle="Taux horaire et tarif minimum par mission" icon={Wallet}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="hourly">Tarif horaire (FCFA)</Label>
                <Input
                  id="hourly"
                  type="number"
                  min={500}
                  step={500}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                  placeholder="Ex : 3 000"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="minrate">Tarif minimum / mission (FCFA)</Label>
                <Input
                  id="minrate"
                  type="number"
                  min={1000}
                  step={1000}
                  value={minRate}
                  onChange={(e) => setMinRate(e.target.value)}
                  placeholder="Ex : 10 000"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Niveau d'expérience</Label>
              <Select value={experience} onValueChange={(v) => setExperience(v as ExperienceLevel)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {EXPERIENCE_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Section>

          {/* ── Disponibilité ── */}
          <Section title="Disponibilité" subtitle="Votre statut affiché aux employeurs" icon={Star}>
            <div className="grid grid-cols-3 gap-3">
              {AVAILABILITY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setAvailability(opt.value)}
                  className={cn(
                    "rounded-xl border p-4 text-center transition-all",
                    availability === opt.value
                      ? "border-primary bg-primary/5 shadow-soft"
                      : "border-input hover:bg-accent hover:border-primary/30"
                  )}
                >
                  <div className={cn(
                    "mx-auto mb-2 h-3 w-3 rounded-full",
                    opt.value === "available" ? "bg-success" :
                    opt.value === "busy" ? "bg-warning-foreground" : "bg-muted-foreground"
                  )} />
                  <p className={cn("text-sm font-medium", opt.color)}>{opt.label}</p>
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Ce statut est visible par tous les employeurs sur BaaraLink.
            </p>
          </Section>

          {/* ── Certifications (lecture seule) ── */}
          {(profile?.is_verified || profile?.is_certified) && (
            <Section title="Certifications" subtitle="Badges et vérifications" icon={BadgeCheck} defaultOpen={false}>
              <div className="flex gap-3">
                {profile.is_verified && (
                  <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3">
                    <BadgeCheck className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-semibold">Identité vérifiée</p>
                      <p className="text-xs text-muted-foreground">Pièce d'identité validée par BaaraLink</p>
                    </div>
                  </div>
                )}
                {profile.is_certified && (
                  <div className="flex items-center gap-2 rounded-lg border border-success/30 bg-success/5 px-4 py-3">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                    <div>
                      <p className="text-sm font-semibold">Prestataire certifié</p>
                      <p className="text-xs text-muted-foreground">Formation BaaraLink validée</p>
                    </div>
                  </div>
                )}
              </div>
            </Section>
          )}

          {/* ── Actions ── */}
          {error && (
            <p className="text-sm text-destructive bg-destructive/10 px-4 py-3 rounded-xl">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-4 rounded-xl border bg-card p-4 shadow-soft sticky bottom-4">
            <p className="text-sm text-muted-foreground">
              {saved
                ? <span className="text-success font-medium flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4" />Profil enregistré !</span>
                : "Les modifications ne sont pas encore sauvegardées."}
            </p>
            <Button type="submit" variant="hero" disabled={saving} className="gap-2">
              {saving
                ? <><Loader2 className="h-4 w-4 animate-spin" />Sauvegarde…</>
                : <><Save className="h-4 w-4" />Enregistrer</>}
            </Button>
          </div>

        </form>
      )}
    </DashboardShell>
  );
}
