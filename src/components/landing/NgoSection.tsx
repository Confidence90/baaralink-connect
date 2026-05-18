import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, MapPin, Users2, FileSpreadsheet } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NgoSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Pour ONG & Institutions</p>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight text-balance">
              Mesurez l'impact réel de vos programmes d'insertion
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Suivez des milliers de bénéficiaires, générez des rapports d'impact automatiques, cartographiez vos cohortes et alignez vos financements sur des KPIs réels.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Gestion de cohortes illimitées avec suivi individuel",
                "Tableaux de bord ODD (Objectifs Développement Durable)",
                "Export PDF/Excel des rapports pour bailleurs",
                "Cartographie géographique des bénéficiaires",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex gap-3">
              <Button variant="hero" size="lg" asChild>
                <Link to="/signup">Espace ONG <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button variant="brandOutline" size="lg" asChild>
                <Link to="/contact">Demander une démo</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border bg-card p-6 shadow-elevated">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-muted-foreground">Projet</p>
                  <p className="font-semibold">Insertion jeunesse — Mopti 2026</p>
                </div>
                <span className="rounded-full bg-success/10 text-success text-xs px-2.5 py-1 font-medium">En cours</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { i: Users2, l: "Bénéficiaires", v: "1 248", tint: "bg-primary/10 text-primary" },
                  { i: BarChart3, l: "Taux insertion", v: "74%", tint: "bg-success/10 text-success" },
                  { i: MapPin, l: "Villages couverts", v: "32", tint: "bg-blue-500/10 text-blue-700" },
                  { i: FileSpreadsheet, l: "Rapports", v: "18", tint: "bg-amber-500/10 text-amber-700" },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl border bg-background p-4">
                    <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${s.tint}`}><s.i className="h-4 w-4" /></div>
                    <p className="mt-3 text-xs text-muted-foreground">{s.l}</p>
                    <p className="text-xl font-bold mt-0.5">{s.v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border bg-background p-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Progression du programme</span><span>74%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full w-[74%] gradient-primary rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
