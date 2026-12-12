import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { addPortfolioItem, fetchMyProfile, ApiError } from "@/lib/api";
import { Image as ImageIcon, Loader2, Upload } from "lucide-react";

export const Route = createFileRoute("/dashboard/provider/portfolio")({
  head: () => ({ meta: [{ title: "Portfolio — BaaraLink" }] }),
  component: ProviderPortfolio,
});

const MAX_MB = 5;

function ProviderPortfolio() {
  const token = authStore.getAccessToken() ?? "";
  const { data: profile, loading, error, refetch } = useFetch(() => fetchMyProfile(token), [token]);
  const items = profile?.portfolio ?? [];

  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    if (file.size > MAX_MB * 1024 * 1024) {
      setUploadError(`L'image dépasse ${MAX_MB} Mo.`);
      return;
    }
    setUploading(true);
    setUploadError(null);
    try {
      await addPortfolioItem({ image: file, title: title.trim(), description: description.trim() }, token);
      setFile(null); setTitle(""); setDescription("");
      if (fileRef.current) fileRef.current.value = "";
      refetch();
    } catch (err) {
      setUploadError(err instanceof ApiError ? err.detail : "Envoi impossible. Réessayez.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <DashboardShell role="provider" title="Portfolio" subtitle="Présentez vos meilleures réalisations.">
      <form onSubmit={handleUpload} className="rounded-2xl border bg-card p-5 lg:p-6 shadow-soft space-y-4">
        <h2 className="font-semibold">Ajouter une réalisation</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="pf-image">Photo (JPG ou PNG, {MAX_MB} Mo max)</Label>
            <Input id="pf-image" ref={fileRef} type="file" accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pf-title">Titre</Label>
            <Input id="pf-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200}
              placeholder="Ex. Robe bazin brodée" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pf-desc">Description</Label>
            <Input id="pf-desc" value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="Courte description (facultatif)" />
          </div>
        </div>
        {uploadError && <p className="text-sm text-destructive">{uploadError}</p>}
        <Button type="submit" variant="brand" size="sm" disabled={!file || uploading}>
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          Publier
        </Button>
      </form>

      {loading && !profile ? (
        <div className="flex items-center justify-center py-16 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement…
        </div>
      ) : error ? (
        <p className="text-sm text-destructive">{error}</p>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border bg-card py-16 text-center">
          <ImageIcon className="h-10 w-10 mx-auto text-muted-foreground" />
          <p className="mt-3 font-semibold">Votre portfolio est vide</p>
          <p className="text-sm text-muted-foreground mt-1">Ajoutez des photos de vos réalisations pour rassurer vos clients.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((it) => (
            <figure key={it.id} className="rounded-2xl border bg-card overflow-hidden hover-lift">
              <img src={it.image} alt={it.title || "Réalisation"} loading="lazy"
                className="aspect-[4/3] w-full object-cover bg-muted" />
              <figcaption className="p-4">
                <p className="font-semibold text-sm">{it.title || "Sans titre"}</p>
                {it.description && <p className="text-xs text-muted-foreground mt-1">{it.description}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
