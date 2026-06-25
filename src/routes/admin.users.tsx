import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: "Admin · Users — BaaraLink" }] }),
  component: () => (
    <PageShell title="Admin · Users" subtitle="Gestion centralisée des users de la plateforme.">
      <div className="rounded-2xl border bg-card p-8 shadow-soft">
        <p className="text-sm text-muted-foreground">
          Table avancée (filtres, recherche, actions en masse) — à brancher sur l API admin Django.
        </p>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {Array.from({length:8}).map((_,i)=>(
            <div key={i} className="rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">Users #{i+1}</p>
              <p className="mt-1 font-semibold">Actif</p>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  ),
});
