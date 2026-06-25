import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";
import { Image as ImageIcon } from "lucide-react";

export const Route = createFileRoute("/dashboard/provider/portfolio")({
  head: () => ({ meta: [{ title: "Portfolio — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="provider" title="Portfolio" subtitle="Présentez vos meilleures réalisations.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({length:6}).map((_,i)=>(
          <div key={i} className="rounded-2xl border bg-card overflow-hidden hover-lift">
            <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/40 flex items-center justify-center">
              <ImageIcon className="h-8 w-8 text-primary/60" />
            </div>
            <div className="p-4">
              <p className="font-semibold text-sm">Réalisation #{i+1}</p>
              <p className="text-xs text-muted-foreground mt-1">Catégorie · Bamako</p>
            </div>
          </div>
        ))}
      </div>
      <PlaceholderSection
        title="Upload de photos"
        description="POST /profiles/me/portfolio/ — à brancher pour autoriser l'ajout de visuels."
      />
    </DashboardShell>
  ),
});
*** End Patch