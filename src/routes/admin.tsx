import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { KpiCard } from "@/components/ui/kpi-card";
import { Users, Briefcase, ShieldCheck, FolderTree } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Administration — BaaraLink" }] }),
  component: AdminHome,
});

const tiles = [
  { to: "/admin/users",      icon: Users,      label: "Utilisateurs", desc: "Validation, rôles, suspensions." },
  { to: "/admin/jobs",       icon: Briefcase,  label: "Offres",       desc: "Modération des annonces." },
  { to: "/admin/categories", icon: FolderTree, label: "Catégories",   desc: "Référentiel métiers & compétences." },
];

function AdminHome() {
  return (
    <PageShell title="Console Admin" subtitle="Pilotage opérationnel de la plateforme BaaraLink.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard icon={Users}       label="Utilisateurs actifs"  value="12 480" delta={{ value: "+4.2%", positive: true }} />
        <KpiCard icon={Briefcase}    label="Offres ouvertes"     value="1 246"  tint="success" />
        <KpiCard icon={ShieldCheck}  label="Profils à vérifier"  value="38"     tint="warning" />
        <KpiCard icon={FolderTree}   label="Catégories actives"  value="42" />
      </div>
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {tiles.map((t) => (
          <Link key={t.to} to={t.to} className="rounded-2xl border bg-card p-6 hover-lift transition-all shadow-soft">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <t.icon className="h-5 w-5" />
            </div>
            <p className="mt-4 font-semibold">{t.label}</p>
            <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
