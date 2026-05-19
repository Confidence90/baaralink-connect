import { createFileRoute } from "@tanstack/react-router";
import { Users, Target, MapPin, GraduationCap, Download } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { KpiCard } from "@/components/ui/kpi-card";
import { Button } from "@/components/ui/button";
import { ngoCohorts, impactSeries } from "@/lib/dashboard-data";

export const Route = createFileRoute("/dashboard/ngo")({
  head: () => ({ meta: [
    { title: "Espace ONG — BaaraLink" },
    { name: "description", content: "Pilotez vos programmes d'insertion et mesurez l'impact en temps réel." },
  ]}),
  component: NgoDashboard,
});

const regions = [
  { name: "Bamako", value: 168, x: 38, y: 62 },
  { name: "Mopti", value: 96, x: 62, y: 35 },
  { name: "Ségou", value: 245, x: 50, y: 50 },
  { name: "Sikasso", value: 88, x: 45, y: 78 },
  { name: "Kayes", value: 54, x: 18, y: 48 },
  { name: "Tombouctou", value: 32, x: 50, y: 18 },
];

function NgoDashboard() {
  const max = Math.max(...regions.map((r) => r.value));
  return (
    <DashboardShell role="ngo" title="Impact ONG Sahel Avenir" subtitle="6 programmes actifs · 890 bénéficiaires formés en 2026" cta={{ label: "Nouveau programme", to: "/dashboard/ngo" }}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Bénéficiaires formés" value="1 675" delta={{ value: "+312", positive: true }} icon={GraduationCap} tint="primary" />
        <KpiCard label="Taux d'insertion" value="68%" delta={{ value: "+4.2pt", positive: true }} icon={Target} tint="success" />
        <KpiCard label="Cohortes actives" value="4" icon={Users} tint="warning" />
        <KpiCard label="Régions couvertes" value="6 / 11" delta={{ value: "+1", positive: true }} icon={MapPin} tint="primary" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 shadow-soft lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Formation vs Insertion</h3>
              <p className="text-xs text-muted-foreground">Évolution semestrielle 2026</p>
            </div>
            <Button variant="ghost" size="sm"><Download className="h-4 w-4" />Exporter</Button>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={impactSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="formed" stroke="oklch(0.705 0.185 50)" strokeWidth={2.5} dot={{ r: 4 }} name="Formés" />
                <Line type="monotone" dataKey="inserted" stroke="oklch(0.55 0.14 145)" strokeWidth={2.5} dot={{ r: 4 }} name="Insérés" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-soft">
          <h3 className="font-semibold mb-1">Carte d'impact</h3>
          <p className="text-xs text-muted-foreground mb-4">Bénéficiaires insérés par région</p>
          <div className="relative aspect-[3/4] rounded-lg bg-gradient-to-br from-primary/5 via-surface-container to-success/5 border overflow-hidden">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-20">
              <path d="M15,30 Q30,15 50,20 T85,28 L80,55 Q70,70 55,75 T20,80 Z" fill="none" stroke="var(--primary)" strokeWidth="0.5" />
            </svg>
            {regions.map((r) => {
              const size = 10 + (r.value / max) * 28;
              return (
                <div key={r.name} className="absolute -translate-x-1/2 -translate-y-1/2 group" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
                  <div className="absolute inset-0 rounded-full bg-primary/30 animate-pulse-ring" style={{ width: size, height: size }} />
                  <div className="relative rounded-full gradient-primary border-2 border-background shadow-elevated flex items-center justify-center text-[9px] font-bold text-white" style={{ width: size, height: size }}>
                    {r.value}
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap rounded bg-popover px-2 py-0.5 text-[10px] font-medium shadow-soft border opacity-0 group-hover:opacity-100 transition-opacity">{r.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-card shadow-soft">
        <div className="flex items-center justify-between p-5 border-b">
          <div>
            <h3 className="font-semibold">Cohortes en cours</h3>
            <p className="text-xs text-muted-foreground">Suivi détaillé par programme</p>
          </div>
          <Button variant="ghost" size="sm">Filtrer</Button>
        </div>
        <div className="divide-y">
          {ngoCohorts.map((c) => (
            <div key={c.id} className="p-5 hover:bg-accent/30 transition-colors">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="min-w-0">
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.region} · {c.beneficiaries} bénéficiaires · {c.inserted} insérés</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-48 h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full gradient-primary rounded-full transition-all" style={{ width: `${c.progress}%` }} />
                  </div>
                  <span className="text-sm font-bold w-12 text-right">{c.progress}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
