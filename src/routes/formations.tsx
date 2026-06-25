import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { GraduationCap, Clock, Award } from "lucide-react";

export const Route = createFileRoute("/formations")({
  head: () => ({ meta: [
    { title: "Formations certifiantes — BaaraLink" },
    { name: "description", content: "Catalogue de formations certifiantes pour artisans, prestataires et chercheurs d'emploi au Mali." },
  ]}),
  component: FormationsList,
});

const formations = [
  { id: "plomberie",   title: "Plomberie sanitaire", duration: "24 h", price: "35 000 FCFA", level: "Initiation",   desc: "Maîtrisez les bases du sanitaire moderne et les techniques sécurité." },
  { id: "couture",     title: "Couture modèle wax",  duration: "30 h", price: "45 000 FCFA", level: "Intermédiaire", desc: "Patrons africains contemporains, finitions et démarche entrepreneuriale." },
  { id: "electricite", title: "Électricité bâtiment", duration: "40 h", price: "60 000 FCFA", level: "Avancé",      desc: "Normes, schémas et installations sécurisées en milieu urbain." },
  { id: "comptabilite", title: "Comptabilité TPE",   duration: "20 h", price: "30 000 FCFA", level: "Initiation",   desc: "Tenir la compta d'une TPE/PME malienne, fiscalité de base." },
  { id: "marketing",    title: "Marketing digital",  duration: "25 h", price: "40 000 FCFA", level: "Intermédiaire", desc: "Facebook, WhatsApp Business, contenus mobile-first." },
  { id: "soudure",      title: "Soudure à l arc",    duration: "35 h", price: "55 000 FCFA", level: "Avancé",       desc: "Préparation des pièces, soudures verticales, contrôle qualité." },
];

function FormationsList() {
  return (
    <PageShell title="Formations certifiantes" subtitle="Boostez vos compétences et décrochez plus de missions avec nos parcours certifiés.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {formations.map((f) => (
          <div key={f.id} className="rounded-2xl border bg-card p-6 shadow-soft hover-lift flex flex-col">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold text-lg">{f.title}</h3>
            <p className="text-sm text-muted-foreground mt-1 flex-1">{f.desc}</p>
            <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{f.duration}</span>
              <span className="inline-flex items-center gap-1"><Award className="h-3 w-3" />{f.level}</span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold">{f.price}</span>
              <Button size="sm" variant="brand" asChild>
                <Link to="/formations/$id" params={{ id: f.id }}>Détails</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
