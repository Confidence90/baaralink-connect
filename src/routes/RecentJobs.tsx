import React from "react";
import { MapPin, Briefcase, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useFetch } from "@/lib/hooks";
import { fetchJobs } from "@/lib/api";
import { jobTypeLabel, formatBudget, timeAgo, getInitials } from "@/lib/format";

export function RecentJobs() {
  const { data, loading, error } = useFetch(
    () => fetchJobs({ status: "open", ordering: "-created_at", page_size: 6 }),
  );

  const jobs = data?.results ?? [];

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Offres récentes</p>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight">Les dernières opportunités</h2>
            <p className="mt-2 text-muted-foreground">Publiées par des entreprises et ONG vérifiées.</p>
          </div>
          <Button variant="ghost" className="hidden md:inline-flex" asChild>
            <Link to="/search">Toutes les offres</Link>
          </Button>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-16 text-muted-foreground gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Chargement des offres…</span>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-6 py-10 text-center text-sm text-destructive">
            Impossible de charger les offres : {error}
          </div>
        )}

        {!loading && !error && jobs.length === 0 && (
          <p className="text-center text-muted-foreground py-16">Aucune offre disponible pour le moment.</p>
        )}

        {!loading && !error && jobs.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-4">
            {jobs.map((j) => (
              <div key={j.id} className="group rounded-2xl border bg-card p-5 hover-lift">
                <div className="flex gap-4">
                  {/* Logo / initiales du client */}
                  <div className="h-12 w-12 rounded-xl gradient-primary text-white flex items-center justify-center font-bold shadow-soft shrink-0 text-sm">
                    {getInitials(j.client_name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold truncate group-hover:text-primary transition-colors">{j.title}</p>
                        <p className="text-sm text-muted-foreground">{j.client_name}</p>
                      </div>
                      <span className="rounded-full bg-primary/10 text-primary text-xs px-2.5 py-1 font-medium shrink-0">
                        {jobTypeLabel(j.job_type)}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{j.city}{j.district ? `, ${j.district}` : ""}</span>
                      <span className="inline-flex items-center gap-1"><Briefcase className="h-3 w-3" />{j.category_name ?? "Général"}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{timeAgo(j.created_at)}</span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-sm font-semibold">{formatBudget(j.budget_min, j.budget_max)}</p>
                      <Button variant="ghost" size="sm" className="text-primary" asChild>
                        <Link to="/search">Postuler →</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {data && data.count > 6 && (
          <div className="mt-6 text-center text-sm text-muted-foreground">
            {data.count} offres disponibles —{" "}
            <Link to="/search" className="text-primary hover:underline font-medium">Voir tout</Link>
          </div>
        )}
      </div>
    </section>
  );
}
