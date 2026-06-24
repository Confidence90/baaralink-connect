import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import {
  Search as SearchIcon, MapPin, Filter, Star, BadgeCheck,
  SlidersHorizontal, Map, Loader2, X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { useFetch } from "@/lib/hooks";
import { ApplyModal } from "@/components/jobs/ApplyModal";
import { fetchProfiles, fetchCategories, fetchJobs, type ProfileFilters, type JobListItem } from "@/lib/api";
import { formatHourlyRate, getInitials, avatarColor, formatBudget, jobTypeLabel } from "@/lib/format";
import { authStore } from "@/lib/auth";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Recherche de talents et missions — BaaraLink" },
      { name: "description", content: "Trouvez le bon talent ou la bonne mission au Mali grâce à des filtres précis." },
    ],
  }),
  component: SearchPage,
});

const CITIES = ["Bamako", "Ségou", "Mopti", "Sikasso", "Kayes", "Tombouctou"];
const SORT_OPTIONS = [
  { label: "Mieux notés",        value: "-avg_rating" },
  { label: "Plus de missions",   value: "-completed_missions" },
  { label: "Prix croissant",     value: "hourly_rate" },
  { label: "Prix décroissant",   value: "-hourly_rate" },
];

function SearchPage() {
  const [view,          setView]          = useState<"list" | "map">("list");
  const [tab,           setTab]           = useState<"providers" | "jobs">("providers");
  const [applyJob,      setApplyJob]      = useState<JobListItem | null>(null);
  const [sort,          setSort]          = useState("-avg_rating");
  const [search,        setSearch]        = useState("");
  const [pendingSearch, setPending]       = useState("");
  const [selectedCities, setCities]       = useState<string[]>(["Bamako"]);
  const [selectedCats,   setCats]         = useState<string[]>([]);
  const [rateRange,     setRate]          = useState<[number, number]>([500, 30000]);
  const [onlyVerified,  setVerified]      = useState(false);
  const [onlyAvailable, setAvailable]     = useState(false);
  const [page,          setPage]          = useState(1);
  const PAGE_SIZE = 12;

  // Jobs ouverts
  const { data: jobsData, loading: jobsLoading } = useFetch(
    () => fetchJobs({ status: "open", ordering: "-created_at", page_size: PAGE_SIZE, search: search || undefined, city: selectedCities[0] || undefined }),
    [search, selectedCities[0], tab],
  );
  const jobs = jobsData?.results ?? [];

  // Catégories (une seule fois)
  const { data: catData } = useFetch(() => fetchCategories(), []);
  const categories = catData ?? [];

  // Filtres actifs → passés à l'API
  const filters: ProfileFilters = {
    ordering:        sort,
    page_size:       PAGE_SIZE,
    page,
    search:          search || undefined,
    city:            selectedCities[0] || undefined,
    min_hourly_rate: rateRange[0] > 500  ? rateRange[0] : undefined,
    max_hourly_rate: rateRange[1] < 30000 ? rateRange[1] : undefined,
    is_verified:     onlyVerified  || undefined,
    availability:    onlyAvailable ? "available" : undefined,
    category:        selectedCats[0] || undefined,
  };

  const { data, loading, error, refetch } = useFetch(
    () => fetchProfiles(filters),
    [sort, search, selectedCities[0], rateRange[0], rateRange[1],
     onlyVerified, onlyAvailable, selectedCats[0], page],
  );

  const providers = data?.results ?? [];
  const totalPages = data ? Math.ceil(data.count / PAGE_SIZE) : 0;

  const handleSearch = useCallback(() => {
    setSearch(pendingSearch);
    setPage(1);
  }, [pendingSearch]);

  function toggleCity(city: string) {
    setCities([city]); // une ville à la fois (filtre backend simple)
    setPage(1);
  }

  function toggleCat(id: string) {
    setCats((prev) => prev.includes(id) ? prev.filter((c) => c !== id) : [id]);
    setPage(1);
  }

  function resetFilters() {
    setSearch("");
    setPending("");
    setCities(["Bamako"]);
    setCats([]);
    setRate([500, 30000]);
    setVerified(false);
    setAvailable(false);
    setSort("-avg_rating");
    setPage(1);
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero search bar */}
      <section className="gradient-hero border-b">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-20 py-10">
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Trouvez le bon talent, près de chez vous
          </h1>
          <p className="mt-2 text-muted-foreground">Prestataires vérifiés au Mali et en Afrique de l'Ouest.</p>
          <div className="mt-6 rounded-2xl border bg-card p-2 shadow-elevated flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center gap-2 px-3">
              <SearchIcon className="h-4 w-4 text-muted-foreground shrink-0" />
              <Input
                className="border-0 shadow-none h-11 focus-visible:ring-0"
                placeholder="Métier, compétence, mot-clé…"
                value={pendingSearch}
                onChange={(e) => setPending(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              {pendingSearch && (
                <button onClick={() => { setPending(""); setSearch(""); }} className="shrink-0">
                  <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>
            <div className="flex-1 flex items-center gap-2 px-3 md:border-l">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
              <select
                value={selectedCities[0] ?? ""}
                onChange={(e) => toggleCity(e.target.value)}
                className="flex-1 h-11 bg-transparent text-sm outline-none"
              >
                {CITIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <Button variant="hero" size="lg" className="md:px-8" onClick={handleSearch}>
              Rechercher
            </Button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1440px] px-6 lg:px-20 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">

          {/* Filtres latéraux */}
          <aside className="space-y-6">
            <div className="rounded-xl border bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2"><Filter className="h-4 w-4" />Filtres</h3>
                <button onClick={resetFilters} className="text-xs text-primary hover:underline">Réinitialiser</button>
              </div>

              {/* Catégories (depuis l'API) */}
              {categories.length > 0 && (
                <div className="mb-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Catégorie</p>
                  <ul className="space-y-2">
                    {categories.slice(0, 8).map((c) => (
                      <li key={c.id} className="flex items-center gap-2">
                        <Checkbox
                          id={c.slug}
                          checked={selectedCats.includes(c.id)}
                          onCheckedChange={() => toggleCat(c.id)}
                        />
                        <label htmlFor={c.slug} className="text-sm flex-1 cursor-pointer">{c.name}</label>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Villes */}
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Ville</p>
                <ul className="space-y-2">
                  {CITIES.map((c) => (
                    <li key={c} className="flex items-center gap-2">
                      <Checkbox
                        id={`city-${c}`}
                        checked={selectedCities.includes(c)}
                        onCheckedChange={() => toggleCity(c)}
                      />
                      <label htmlFor={`city-${c}`} className="text-sm cursor-pointer">{c}</label>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tarif */}
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Tarif horaire (FCFA)
                </p>
                <Slider
                  value={rateRange}
                  onValueChange={(v) => { setRate(v as [number, number]); setPage(1); }}
                  min={500} max={30000} step={500}
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>{rateRange[0].toLocaleString("fr-FR")}</span>
                  <span>{rateRange[1].toLocaleString("fr-FR")}+</span>
                </div>
              </div>

              {/* Filtres rapides */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Filtres rapides</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="verified"
                      checked={onlyVerified}
                      onCheckedChange={(v) => { setVerified(!!v); setPage(1); }}
                    />
                    <label htmlFor="verified" className="text-sm cursor-pointer">Profil vérifié</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="available"
                      checked={onlyAvailable}
                      onCheckedChange={(v) => { setAvailable(!!v); setPage(1); }}
                    />
                    <label htmlFor="available" className="text-sm cursor-pointer">Disponible maintenant</label>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Résultats */}
          <section className="min-w-0">
          {/* Onglets Prestataires / Missions */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setTab("providers")}
              className={cn("rounded-full px-5 py-2 text-sm font-medium transition-colors",
                tab === "providers" ? "bg-primary text-primary-foreground shadow-soft" : "bg-accent hover:bg-accent/80")}
            >
              Prestataires{data?.count != null ? ` (${data.count})` : ""}
            </button>
            <button
              onClick={() => setTab("jobs")}
              className={cn("rounded-full px-5 py-2 text-sm font-medium transition-colors",
                tab === "jobs" ? "bg-primary text-primary-foreground shadow-soft" : "bg-accent hover:bg-accent/80")}
            >
              Missions ouvertes{jobsData?.count != null ? ` (${jobsData.count})` : ""}
            </button>
          </div>


            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <p className="text-sm text-muted-foreground">
                {loading ? (
                  "Chargement…"
                ) : (
                  <><span className="font-semibold text-foreground">{data?.count ?? 0} résultats</span>
                  {search && ` · "${search}"`}{selectedCities[0] && ` à ${selectedCities[0]}`}</>
                )}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-md border p-0.5">
                  <button onClick={() => setView("list")} className={cn("rounded px-3 py-1.5 text-xs font-medium", view === "list" ? "bg-primary text-primary-foreground" : "hover:bg-accent")}>Liste</button>
                  <button onClick={() => setView("map")} className={cn("rounded px-3 py-1.5 text-xs font-medium flex items-center gap-1", view === "map" ? "bg-primary text-primary-foreground" : "hover:bg-accent")}>
                    <Map className="h-3 w-3" />Carte
                  </button>
                </div>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => { setSort(e.target.value); setPage(1); }}
                    className="appearance-none rounded-md border bg-background pl-3 pr-8 py-1.5 text-xs font-medium cursor-pointer"
                  >
                    {SORT_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                  <SlidersHorizontal className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Carte (démo) */}
            {view === "map" && (
              <div className="relative rounded-xl border overflow-hidden h-80 mb-6 bg-gradient-to-br from-primary/5 via-surface-container to-success/5">
                <svg viewBox="0 0 400 200" className="absolute inset-0 w-full h-full opacity-20">
                  <path d="M40,100 Q120,40 200,60 T380,90 L370,180 Q280,200 180,180 T30,170 Z" fill="none" stroke="var(--primary)" strokeWidth="1" />
                </svg>
                {providers.slice(0, 8).map((p, i) => (
                  <div key={i} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${15 + i * 10}%`, top: `${30 + (i % 3) * 18}%` }}>
                    <div className="flex items-center gap-1 rounded-full gradient-primary px-2.5 py-1 text-xs font-bold text-white shadow-elevated">
                      {p.hourly_rate ? `${Math.round(p.hourly_rate / 1000)}k` : "—"}
                    </div>
                  </div>
                ))}
                <div className="absolute bottom-4 right-4 rounded-md bg-card border px-3 py-1.5 text-xs shadow-soft">Mapbox · bientôt</div>
              </div>
            )}

          {/* ── Onglet Missions ── */}
          {tab === "jobs" && (
            <div className="space-y-3">
              {jobsLoading && (
                <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />Chargement des missions…
                </div>
              )}
              {!jobsLoading && jobs.length === 0 && (
                <div className="rounded-xl border bg-card py-16 text-center text-muted-foreground">
                  Aucune mission ouverte pour ces critères.
                </div>
              )}
              {!jobsLoading && jobs.map((j) => {
                const user = authStore.getUser();
                const canApply = user?.role === "provider";
                return (
                  <article key={j.id} className="rounded-xl border bg-card p-5 hover-lift shadow-soft flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-primary text-white font-bold text-sm shadow-soft">
                      {getInitials(j.client_name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold truncate">{j.title}</p>
                          <p className="text-xs text-muted-foreground">{j.client_name} · {j.city}{j.district ? `, ${j.district}` : ""}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-primary/10 text-primary text-xs px-2.5 py-1 font-medium">
                          {jobTypeLabel(j.job_type)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-sm font-semibold">{formatBudget(j.budget_min, j.budget_max)}</p>
                        {canApply ? (
                          <Button variant="hero" size="sm" onClick={() => setApplyJob(j)}>Postuler</Button>
                        ) : !user ? (
                          <Button variant="outline" size="sm" asChild>
                            <a href="/login">Connexion pour postuler</a>
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground">Réservé aux prestataires</span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* ── Onglet Prestataires ── */}
            {tab === "providers" && loading && (
              <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Chargement des prestataires…
              </div>
            )}

            {tab === "providers" && error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-6 py-10 text-center text-sm text-destructive">
                {error}
                <button onClick={refetch} className="block mx-auto mt-3 text-xs underline">Réessayer</button>
              </div>
            )}

            {tab === "providers" && !loading && !error && providers.length === 0 && (
              <div className="rounded-xl border bg-card py-16 text-center text-muted-foreground">
                Aucun prestataire trouvé pour ces critères.
                <button onClick={resetFilters} className="block mx-auto mt-3 text-xs text-primary underline">Réinitialiser les filtres</button>
              </div>
            )}

            {tab === "providers" && !loading && !error && providers.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {providers.map((p, i) => {
                  const initials = getInitials(p.user_name);
                  const color    = avatarColor(i);
                  const trade    = p.categories[0] ?? "Prestataire";
                  const rating   = Number(p.avg_rating).toFixed(1);

                  return (
                    <article key={p.id} className="rounded-xl border bg-card p-5 hover-lift shadow-soft">
                      <div className="flex items-start gap-4">
                        {p.avatar ? (
                          <img src={p.avatar} alt={p.user_name} className="h-14 w-14 rounded-full object-cover shrink-0" />
                        ) : (
                          <div className={cn("flex h-14 w-14 items-center justify-center rounded-full text-base font-bold shrink-0", color)}>
                            {initials}
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <h3 className="font-semibold truncate">{p.user_name}</h3>
                            {p.is_verified && <BadgeCheck className="h-4 w-4 text-primary shrink-0" />}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{trade}</p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                            <MapPin className="h-3 w-3" />{p.city}{p.district ? `, ${p.district}` : ""}
                            {p.distance_km != null && ` · ${p.distance_km} km`}
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                              <span className="font-semibold">{rating}</span>
                              <span className="text-xs text-muted-foreground">({p.total_reviews})</span>
                            </div>
                            <span className="text-xs text-muted-foreground">·</span>
                            <span className="text-sm font-semibold text-primary">
                              {formatHourlyRate(p.hourly_rate)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="brand" size="sm" className="flex-1" asChild>
                          <Link to="/messages">Contacter</Link>
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">Voir profil</Button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {tab === "providers" && totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
                  Précédent
                </Button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((n) => (
                  <Button
                    key={n}
                    variant={n === page ? "brand" : "outline"}
                    size="sm"
                    className="w-9"
                    onClick={() => setPage(n)}
                  >
                    {n}
                  </Button>
                ))}
                <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                  Suivant
                </Button>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />

      <ApplyModal
        job={applyJob}
        open={!!applyJob}
        onClose={() => setApplyJob(null)}
        onSuccess={() => setApplyJob(null)}
      />
    </div>
  );
}
