import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Users, Eye, TrendingUp, MoreHorizontal, Sparkles } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { KpiCard } from "@/components/ui/kpi-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { employerJobs, candidates, hiringFunnel, revenueSeries } from "@/lib/dashboard-data";

export const Route = createFileRoute("/dashboard/employer")({
  head: () => ({ meta: [
    { title: "Espace employeur — BaaraLink" },
    { name: "description", content: "Publiez vos offres, suivez les candidatures et trouvez les meilleurs talents du Mali." },
  ]}),
  component: EmployerDashboard,
});

function EmployerDashboard() {
  return (
    <DashboardShell role="employer" title="Tableau de bord recrutement" subtitle="Orange Mali · 4 offres actives" cta={{ label: "Publier une offre", to: "/dashboard/employer" }}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Offres actives" value="4" delta={{ value: "+1", positive: true }} icon={Briefcase} tint="primary" />
        <KpiCard label="Candidatures (30j)" value="315" delta={{ value: "+48%", positive: true }} icon={Users} tint="success" />
        <KpiCard label="Vues annonces" value="6 357" delta={{ value: "+12%", positive: true }} icon={Eye} tint="primary" />
        <KpiCard label="Taux conversion" value="6.9%" delta={{ value: "+1.2pt", positive: true }} icon={TrendingUp} tint="warning" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 shadow-soft lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Pipeline de recrutement</h3>
              <p className="text-xs text-muted-foreground">Vue d'ensemble des 30 derniers jours</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hiringFunnel} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis type="category" dataKey="stage" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" width={100} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="value" fill="oklch(0.705 0.185 50)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <h3 className="font-semibold">Matchs IA</h3>
          </div>
          <p className="text-xs text-muted-foreground mb-4">Talents recommandés pour vos offres ouvertes.</p>
          <ul className="space-y-3">
            {candidates.map((c) => (
              <li key={c.id} className="flex items-center gap-3 rounded-lg p-2 hover:bg-accent/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold">{c.initials}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{c.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{c.role} · {c.city}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-success">{c.match}%</p>
                  <p className="text-[10px] text-muted-foreground">match</p>
                </div>
              </li>
            ))}
          </ul>
          <Button variant="ghost" size="sm" className="w-full mt-4" asChild><Link to="/search">Voir plus</Link></Button>
        </div>
      </div>

      <div className="rounded-xl border bg-card shadow-soft">
        <div className="flex items-center justify-between p-5 border-b">
          <div>
            <h3 className="font-semibold">Mes offres</h3>
            <p className="text-xs text-muted-foreground">Gérez vos annonces et suivez les candidatures.</p>
          </div>
          <Button variant="brandOutline" size="sm">Nouvelle offre</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="text-left font-medium px-5 py-3">Intitulé</th>
                <th className="text-left font-medium px-5 py-3">Statut</th>
                <th className="text-left font-medium px-5 py-3">Candidatures</th>
                <th className="text-left font-medium px-5 py-3">Vues</th>
                <th className="text-left font-medium px-5 py-3">Publié</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {employerJobs.map((j) => (
                <tr key={j.id} className="hover:bg-accent/30 transition-colors">
                  <td className="px-5 py-4 font-medium">{j.title}</td>
                  <td className="px-5 py-4"><StatusBadge status={j.status === "Active" ? "success" : "neutral"}>{j.status}</StatusBadge></td>
                  <td className="px-5 py-4 font-semibold">{j.applicants}</td>
                  <td className="px-5 py-4 text-muted-foreground">{j.views.toLocaleString("fr-FR")}</td>
                  <td className="px-5 py-4 text-muted-foreground">{j.posted}</td>
                  <td className="px-5 py-4 text-right"><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border bg-card p-5 shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold">Coût d'acquisition & budget</h3>
            <p className="text-xs text-muted-foreground">Évolution mensuelle</p>
          </div>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="missions" fill="oklch(0.6 0.15 240)" radius={[6, 6, 0, 0]} name="Embauches" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardShell>
  );
}
