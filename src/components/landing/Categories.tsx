import * as Icons from "lucide-react";
import { categories } from "@/lib/mock-data";
import { Link } from "@tanstack/react-router";

export function Categories() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Catégories</p>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight">Explorez par métier</h2>
            <p className="mt-2 text-muted-foreground max-w-xl">Plus de 5 000 prestataires et offres dans toutes les filières clés du Mali.</p>
          </div>
          <Link to="/search" className="hidden md:inline text-sm font-medium text-primary hover:underline">Voir tout →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((c) => {
            const Icon = (Icons as any)[c.icon] || Icons.Briefcase;
            return (
              <Link key={c.slug} to="/search" className="group rounded-2xl border bg-card p-5 hover-lift transition-all">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${c.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-4 font-semibold">{c.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{c.count.toLocaleString("fr-FR")} profils</p>
                <p className="mt-3 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">Explorer →</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
