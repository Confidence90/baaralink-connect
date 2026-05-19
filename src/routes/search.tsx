import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search as SearchIcon, MapPin, Filter, Star, BadgeCheck, SlidersHorizontal, Map } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { featuredProviders, categories } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [
    { title: "Recherche de talents et missions — BaaraLink" },
    { name: "description", content: "Trouvez le bon talent ou la bonne mission au Mali grâce à des filtres précis et une carte interactive." },
  ]}),
  component: SearchPage,
});

const cities = ["Bamako", "Ségou", "Mopti", "Sikasso", "Kayes", "Tombouctou"];
const sortOptions = ["Pertinence", "Mieux notés", "Prix croissant", "Prix décroissant", "Plus récents"];

function SearchPage() {
  const [view, setView] = useState<"list" | "map">("list");
  const [sort, setSort] = useState("Pertinence");
  const providers = [...featuredProviders, ...featuredProviders.map((p, i) => ({ ...p, id: p.id + "b" + i }))];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-hero border-b">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-20 py-10">
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">Trouvez le bon talent, près de chez vous</h1>
          <p className="mt-2 text-muted-foreground">+45 000 prestataires vérifiés au Mali et en Afrique de l'Ouest.</p>
          <div className="mt-6 rounded-2xl border bg-card p-2 shadow-elevated flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center gap-2 px-3">
              <SearchIcon className="h-4 w-4 text-muted-foreground shrink-0" />
              <Input className="border-0 shadow-none h-11 focus-visible:ring-0" placeholder="Métier, compétence, mot-clé…" defaultValue="couture" />
            </div>
            <div className="flex-1 flex items-center gap-2 px-3 md:border-l">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
              <Input className="border-0 shadow-none h-11 focus-visible:ring-0" placeholder="Ville, commune" defaultValue="Bamako" />
            </div>
            <Button variant="hero" size="lg" className="md:px-8">Rechercher</Button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1440px] px-6 lg:px-20 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          <aside className="space-y-6">
            <div className="rounded-xl border bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2"><Filter className="h-4 w-4" />Filtres</h3>
                <button className="text-xs text-primary hover:underline">Réinitialiser</button>
              </div>

              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Catégorie</p>
                <ul className="space-y-2">
                  {categories.slice(0, 6).map((c) => (
                    <li key={c.slug} className="flex items-center gap-2">
                      <Checkbox id={c.slug} defaultChecked={c.slug === "artisanat"} />
                      <label htmlFor={c.slug} className="text-sm flex-1 cursor-pointer">{c.name}</label>
                      <span className="text-[10px] text-muted-foreground">{c.count}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Ville</p>
                <ul className="space-y-2">
                  {cities.map((c) => (
                    <li key={c} className="flex items-center gap-2">
                      <Checkbox id={`city-${c}`} defaultChecked={c === "Bamako"} />
                      <label htmlFor={`city-${c}`} className="text-sm cursor-pointer">{c}</label>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Budget / h (FCFA)</p>
                <Slider defaultValue={[3000, 15000]} min={500} max={30000} step={500} />
                <div className="flex justify-between text-xs text-muted-foreground mt-2"><span>500</span><span>30 000+</span></div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Filtres rapides</p>
                <div className="space-y-2">
                  {["Profil vérifié", "Disponible cette semaine", "Travaille à distance", "Note ≥ 4.5"].map((f, i) => (
                    <div key={f} className="flex items-center gap-2">
                      <Checkbox id={`q-${i}`} defaultChecked={i < 2} />
                      <label htmlFor={`q-${i}`} className="text-sm cursor-pointer">{f}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <section className="min-w-0">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{providers.length} résultats</span> · "couture" à Bamako
              </p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-md border p-0.5">
                  <button onClick={() => setView("list")} className={cn("rounded px-3 py-1.5 text-xs font-medium", view === "list" ? "bg-primary text-primary-foreground" : "hover:bg-accent")}>Liste</button>
                  <button onClick={() => setView("map")} className={cn("rounded px-3 py-1.5 text-xs font-medium flex items-center gap-1", view === "map" ? "bg-primary text-primary-foreground" : "hover:bg-accent")}><Map className="h-3 w-3" />Carte</button>
                </div>
                <div className="relative">
                  <select value={sort} onChange={(e) => setSort(e.target.value)} className="appearance-none rounded-md border bg-background pl-3 pr-8 py-1.5 text-xs font-medium cursor-pointer">
                    {sortOptions.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <SlidersHorizontal className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 pointer-events-none" />
                </div>
              </div>
            </div>

            {view === "map" && (
              <div className="relative rounded-xl border overflow-hidden h-80 mb-6 bg-gradient-to-br from-primary/5 via-surface-container to-success/5">
                <svg viewBox="0 0 400 200" className="absolute inset-0 w-full h-full opacity-20">
                  <path d="M40,100 Q120,40 200,60 T380,90 L370,180 Q280,200 180,180 T30,170 Z" fill="none" stroke="var(--primary)" strokeWidth="1" />
                </svg>
                {providers.slice(0, 8).map((p, i) => (
                  <div key={i} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${15 + i * 10}%`, top: `${30 + (i % 3) * 18}%` }}>
                    <div className="flex items-center gap-1 rounded-full gradient-primary px-2.5 py-1 text-xs font-bold text-white shadow-elevated">
                      {p.price.split(" ")[0]}k
                    </div>
                  </div>
                ))}
                <div className="absolute bottom-4 right-4 rounded-md bg-card border px-3 py-1.5 text-xs shadow-soft">Mapbox · démo</div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              {providers.map((p) => (
                <article key={p.id} className="rounded-xl border bg-card p-5 hover-lift shadow-soft">
                  <div className="flex items-start gap-4">
                    <div className={cn("flex h-14 w-14 items-center justify-center rounded-full text-base font-bold shrink-0", p.color)}>{p.initials}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <h3 className="font-semibold truncate">{p.name}</h3>
                        {p.verified && <BadgeCheck className="h-4 w-4 text-primary shrink-0" />}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{p.trade}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin className="h-3 w-3" />{p.city}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                          <span className="font-semibold">{p.rating}</span>
                          <span className="text-xs text-muted-foreground">({p.reviews})</span>
                        </div>
                        <span className="text-xs text-muted-foreground">·</span>
                        <span className="text-sm font-semibold text-primary">{p.price}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="brand" size="sm" className="flex-1" asChild><Link to="/messages">Contacter</Link></Button>
                    <Button variant="outline" size="sm" className="flex-1">Voir profil</Button>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-8">
              <Button variant="outline" size="sm">Précédent</Button>
              {[1, 2, 3, 4].map((n) => (
                <Button key={n} variant={n === 1 ? "brand" : "outline"} size="sm" className="w-9">{n}</Button>
              ))}
              <Button variant="outline" size="sm">Suivant</Button>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
