import { Star, MapPin, BadgeCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useFetch } from "@/lib/hooks";
import { fetchProfiles } from "@/lib/api";
import { formatHourlyRate, getInitials, avatarColor } from "@/lib/format";

export function FeaturedProviders() {
  const { data, loading, error } = useFetch(
    () => fetchProfiles({ ordering: "-avg_rating", page_size: 6, availability: "available" }),
  );

  const providers = data?.results ?? [];

  return (
    <section className="py-20 lg:py-24 bg-surface-container/40">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Top profils</p>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight">Prestataires en vedette</h2>
            <p className="mt-2 text-muted-foreground max-w-xl">Des talents notés et certifiés par la communauté.</p>
          </div>
          <Button variant="ghost" className="hidden md:inline-flex" asChild>
            <Link to="/search">Voir tous</Link>
          </Button>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-16 text-muted-foreground gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Chargement des profils…</span>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-6 py-10 text-center text-sm text-destructive">
            Impossible de charger les prestataires : {error}
          </div>
        )}

        {!loading && !error && providers.length === 0 && (
          <p className="text-center text-muted-foreground py-16">Aucun prestataire disponible pour le moment.</p>
        )}

        {!loading && !error && providers.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {providers.map((p, i) => {
              const initials = getInitials(p.user_name);
              const color    = avatarColor(i);
              const trade    = p.categories[0] ?? "Prestataire";
              const rating   = Number(p.avg_rating).toFixed(1);

              return (
                <div key={p.id} className="group rounded-2xl border bg-card p-6 hover-lift">
                  <div className="flex items-start gap-4">
                    {p.avatar ? (
                      <img
                        src={p.avatar}
                        alt={p.user_name}
                        className="h-14 w-14 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className={`h-14 w-14 rounded-full flex items-center justify-center font-bold text-lg ${color} shrink-0`}>
                        {initials}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="font-semibold truncate">{p.user_name}</p>
                        {p.is_verified && <BadgeCheck className="h-4 w-4 text-primary fill-primary/20 shrink-0" />}
                      </div>
                      <p className="text-sm text-muted-foreground">{trade}</p>
                      <p className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {p.city}{p.district ? `, ${p.district}` : ""}
                        {p.distance_km != null && ` · ${p.distance_km} km`}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="font-semibold">{rating}</span>
                    <span className="text-muted-foreground">({p.total_reviews} avis)</span>
                    {p.is_certified && (
                      <span className="ml-auto text-[10px] bg-success/15 text-success px-2 py-0.5 rounded-full font-medium">Certifié</span>
                    )}
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-sm">
                      <span className="font-bold text-foreground">
                        {p.hourly_rate ? formatHourlyRate(p.hourly_rate) : "—"}
                      </span>
                    </p>
                    <Button variant="brand" size="sm" asChild>
                      <Link to="/messages">Contacter</Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
