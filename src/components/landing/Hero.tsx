import { Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Users, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "./SearchBar";

export function Hero() {
  return (
    <section className="relative overflow-hidden gradient-hero pt-12 pb-20 lg:pt-20 lg:pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,oklch(0.78_0.15_50/0.25),transparent_50%)] pointer-events-none" />
      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border bg-card/70 backdrop-blur px-3 py-1 text-xs font-medium text-foreground shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Nouveau · Matching IA pour prestataires certifiés
            </div>
            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-balance">
              Le talent du <span className="text-primary">Sahel</span>, à portée de clic.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl text-balance">
              BaaraLink connecte chercheurs d'emploi, artisans, entreprises et ONG à travers le Mali et l'Afrique de l'Ouest. Profils vérifiés, paiements Mobile Money, certifications reconnues.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Button variant="hero" size="xl" asChild>
                <Link to="/signup"><Briefcase className="h-5 w-5" /> Trouver un emploi <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button variant="brandOutline" size="xl" asChild>
                <Link to="/signup"><Users className="h-5 w-5" /> Trouver un prestataire</Link>
              </Button>
            </div>
            <div className="mt-8">
              <SearchBar />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Shield className="h-4 w-4 text-success" /> Profils vérifiés</span>
              <span className="inline-flex items-center gap-1.5">★ 4,8/5 sur +20 000 avis</span>
              <span className="inline-flex items-center gap-1.5">100% Orange Money & Wave</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-fade-up" style={{ animationDelay: "120ms" }}>
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border bg-card shadow-elevated">
              <div className="absolute inset-0 gradient-primary opacity-90" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
              <div className="relative h-full p-8 flex flex-col justify-between text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Mission en cours</p>
                  <h3 className="mt-2 text-2xl font-bold">Rénovation atelier de couture</h3>
                  <p className="mt-1 text-sm opacity-90">Bamako, Hamdallaye · 5 jours</p>
                </div>
                <div className="space-y-3">
                  <div className="rounded-xl bg-white/15 backdrop-blur p-4 border border-white/20">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center font-bold">MD</div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">Moussa Diarra</p>
                        <p className="text-xs opacity-80">Maçon expert · ★ 4,8</p>
                      </div>
                      <span className="text-xs rounded-full bg-white/25 px-2 py-0.5">Vérifié</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/15 backdrop-blur p-4 border border-white/20">
                    <div className="flex items-center justify-between text-sm">
                      <span className="opacity-80">Budget mission</span>
                      <span className="font-bold">175 000 FCFA</span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/25 overflow-hidden">
                      <div className="h-full w-3/4 bg-white rounded-full" />
                    </div>
                    <p className="mt-2 text-xs opacity-80">3/4 jalons validés</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -left-4 hidden md:flex items-center gap-2 rounded-xl border bg-card px-3 py-2 shadow-card animate-fade-up" style={{ animationDelay: "300ms" }}>
              <div className="h-8 w-8 rounded-full bg-success/15 flex items-center justify-center"><Shield className="h-4 w-4 text-success" /></div>
              <div><p className="text-xs font-semibold">Paiement sécurisé</p><p className="text-[10px] text-muted-foreground">Orange Money escrow</p></div>
            </div>
            <div className="absolute -bottom-4 -right-4 hidden md:flex items-center gap-2 rounded-xl border bg-card px-3 py-2 shadow-card animate-fade-up" style={{ animationDelay: "450ms" }}>
              <div className="h-8 w-8 rounded-full bg-primary/15 flex items-center justify-center"><Sparkles className="h-4 w-4 text-primary" /></div>
              <div><p className="text-xs font-semibold">Matching IA</p><p className="text-[10px] text-muted-foreground">3 profils trouvés</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
