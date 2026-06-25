import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Award, CheckCircle2, Clock, Users } from "lucide-react";

export const Route = createFileRoute("/formations/$id")({
  head: ({ params }) => ({ meta: [{ title: `Formation ${params.id} — BaaraLink` }] }),
  component: FormationDetail,
});

function FormationDetail() {
  const { id } = Route.useParams();
  return (
    <PageShell title={`Formation : ${id.replace(/-/g, " ")}`} subtitle="Programme certifiant, encadré par des formateurs expérimentés du Mali.">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="text-lg font-semibold">Objectifs pédagogiques</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {["Comprendre les fondamentaux et la réglementation locale.",
                "Pratiquer sur cas réels (chantier école, atelier équipé).",
                "Préparer la certification BaaraLink reconnue par les employeurs.",
                "Construire un portfolio publiable sur votre profil prestataire."]
                .map((t) => (
                <li key={t} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="text-lg font-semibold">Programme</h2>
            <ol className="mt-4 space-y-3 text-sm list-decimal pl-5">
              <li>Module 1 — Bases théoriques (4 h)</li>
              <li>Module 2 — Atelier pratique encadré (12 h)</li>
              <li>Module 3 — Mise en situation client réel (6 h)</li>
              <li>Module 4 — Examen + remise de certification (2 h)</li>
            </ol>
          </div>
        </div>
        <aside className="space-y-4">
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <p className="text-3xl font-bold">45 000 FCFA</p>
            <p className="text-xs text-muted-foreground">Paiement Orange Money / Wave accepté</p>
            <Button variant="hero" className="mt-4 w-full">S inscrire à cette formation</Button>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Clock className="h-4 w-4" />24 heures</li>
              <li className="flex items-center gap-2"><Users className="h-4 w-4" />Promotion limitée à 15 places</li>
              <li className="flex items-center gap-2"><Award className="h-4 w-4" />Certificat numérique BaaraLink</li>
            </ul>
          </div>
          <Link to="/formations" className="block text-center text-sm text-primary hover:underline">← Retour au catalogue</Link>
        </aside>
      </div>
    </PageShell>
  );
}
