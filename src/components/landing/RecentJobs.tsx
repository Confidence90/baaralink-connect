import { MapPin, Briefcase, Clock } from "lucide-react";
import { recentJobs } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export function RecentJobs() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Offres récentes</p>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight">Les dernières opportunités</h2>
            <p className="mt-2 text-muted-foreground">Publiées par des entreprises et ONG vérifiées.</p>
          </div>
          <Button variant="ghost" className="hidden md:inline-flex">Toutes les offres</Button>
        </div>
        <div className="grid lg:grid-cols-2 gap-4">
          {recentJobs.map((j) => (
            <div key={j.id} className="group rounded-2xl border bg-card p-5 hover-lift">
              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-xl gradient-primary text-white flex items-center justify-center font-bold shadow-soft shrink-0">{j.logo}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold truncate group-hover:text-primary transition-colors">{j.title}</p>
                      <p className="text-sm text-muted-foreground">{j.company}</p>
                    </div>
                    <span className="rounded-full bg-primary/10 text-primary text-xs px-2.5 py-1 font-medium shrink-0">{j.type}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {j.city}</span>
                    <span className="inline-flex items-center gap-1"><Briefcase className="h-3 w-3" /> {j.remote}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {j.posted}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-sm font-semibold">{j.salary}</p>
                    <Button variant="ghost" size="sm" className="text-primary">Postuler →</Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
