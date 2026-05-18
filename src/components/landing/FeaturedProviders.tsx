import { Star, MapPin, BadgeCheck } from "lucide-react";
import { featuredProviders } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export function FeaturedProviders() {
  return (
    <section className="py-20 lg:py-24 bg-surface-container/40">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Top profils</p>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight">Prestataires en vedette</h2>
            <p className="mt-2 text-muted-foreground max-w-xl">Des talents notés et certifiés par la communauté.</p>
          </div>
          <Button variant="ghost" className="hidden md:inline-flex">Voir tous</Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredProviders.map((p) => (
            <div key={p.id} className="group rounded-2xl border bg-card p-6 hover-lift">
              <div className="flex items-start gap-4">
                <div className={`h-14 w-14 rounded-full flex items-center justify-center font-bold text-lg ${p.color}`}>{p.initials}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="font-semibold truncate">{p.name}</p>
                    {p.verified && <BadgeCheck className="h-4 w-4 text-primary fill-primary/20" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{p.trade}</p>
                  <p className="flex items-center gap-1 mt-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {p.city}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-semibold">{p.rating}</span>
                <span className="text-muted-foreground">({p.reviews} avis)</span>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <p className="text-sm"><span className="font-bold text-foreground">{p.price}</span></p>
                <Button variant="brand" size="sm">Contacter</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
