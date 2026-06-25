import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";
import { Star } from "lucide-react";

export const Route = createFileRoute("/dashboard/provider/reviews")({
  head: () => ({ meta: [{ title: "Avis clients — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="provider" title="Avis clients" subtitle="Ce que vos clients pensent de vos prestations.">
      <div className="grid sm:grid-cols-3 gap-4">
        {[5,4,5].map((n,i)=> (
          <div key={i} className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-1 text-warning-foreground">
              {Array.from({length:n}).map((_,j)=>(<Star key={j} className="h-4 w-4 fill-current" />))}
            </div>
            <p className="mt-3 text-sm">Excellent travail, ponctuel et professionnel. Je recommande vivement.</p>
            <p className="mt-3 text-xs text-muted-foreground">— Aïssata T., Bamako</p>
          </div>
        ))}
      </div>
      <PlaceholderSection
        title="Statistiques détaillées"
        description="GET /api/v1/reviews/ sera branché ici pour afficher vos avis réels."
        rows={[
          { label: "Note moyenne", value: "4.8 / 5" },
          { label: "Avis reçus", value: "42" },
          { label: "Taux de réponse", value: "96 %" },
        ]}
      />
    </DashboardShell>
  ),
});
*** End Patch