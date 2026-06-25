import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";

export const Route = createFileRoute("/dashboard/provider/planning")({
  head: () => ({ meta: [{ title: "Planning — BaaraLink" }] }),
  component: () => (
    <DashboardShell role="provider" title="Planning" subtitle="Vos disponibilités et missions à venir.">
      <div className="grid grid-cols-7 gap-2 rounded-2xl border bg-card p-4 shadow-soft">
        {["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"].map((d,i) => (
          <div key={d} className="rounded-lg border p-3 text-center">
            <p className="text-xs font-semibold text-muted-foreground">{d}</p>
            <p className="mt-1 text-lg font-bold">{i+1}</p>
            <p className="mt-2 text-[10px] text-primary">{i % 2 === 0 ? "Disponible" : "1 mission"}</p>
          </div>
        ))}
      </div>
      <PlaceholderSection
        title="Synchronisation calendrier"
        description="Connectez Google Calendar pour synchroniser vos missions automatiquement."
        rows={[
          { label: "Missions cette semaine", value: "3" },
          { label: "Heures planifiées", value: "27 h" },
          { label: "Taux d'occupation", value: "68 %" },
        ]}
      />
    </DashboardShell>
  ),
});
*** End Patch