import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Briefcase, MessageSquare, Calendar, Wallet, Star,
  Users, BarChart3, Settings, LogOut, Building2, Sparkles, Target,
  GraduationCap, FileText, MapPin,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { authStore, useAuth } from "@/lib/auth";

type Role = "provider" | "employer" | "ngo";

const menus: Record<Role, { label: string; items: { to: string; icon: LucideIcon; label: string; badge?: string }[] }[]> = {
  provider: [
    { label: "Espace", items: [
      { to: "/dashboard/provider", icon: LayoutDashboard, label: "Vue d'ensemble" },
      { to: "/search", icon: Briefcase, label: "Trouver des missions" },
      { to: "/messages", icon: MessageSquare, label: "Messages", badge: "3" },
      { to: "/dashboard/provider/missions", icon: Briefcase, label: "Mes missions" },
      { to: "/dashboard/provider/planning", icon: Calendar, label: "Planning" },
      { to: "/dashboard/provider/wallet",   icon: Wallet,   label: "Wallet" },
      { to: "/dashboard/provider/reviews",  icon: Star,     label: "Avis clients" },
    ]},
    { label: "Profil", items: [
      { to: "/dashboard/provider/portfolio",  icon: Sparkles,     label: "Portfolio" },
      { to: "/dashboard/provider/formations", icon: GraduationCap, label: "Formations" },
      { to: "/profile/provider", icon: Settings, label: "Mon profil" },
    ]},
  ],
  employer: [
    { label: "Recrutement", items: [
      { to: "/dashboard/employer", icon: LayoutDashboard, label: "Vue d'ensemble" },
      { to: "/dashboard/employer/jobs",         icon: Briefcase, label: "Mes offres" },
      { to: "/dashboard/employer/applications", icon: Users,     label: "Candidatures", badge: "47" },
      { to: "/search", icon: Target, label: "Sourcing talents" },
      { to: "/messages", icon: MessageSquare, label: "Messages" },
    ]},
    { label: "Entreprise", items: [
      { to: "/dashboard/employer/company",  icon: Building2, label: "Profil entreprise" },
      { to: "/dashboard/employer/invoices", icon: FileText,  label: "Factures" },
      { to: "/dashboard/employer/stats",    icon: BarChart3, label: "Statistiques" },
      { to: "/dashboard/employer/settings", icon: Settings,  label: "Paramètres" },
    ]},
  ],
  ngo: [
    { label: "Programmes", items: [
      { to: "/dashboard/ngo", icon: LayoutDashboard, label: "Vue d'ensemble" },
      { to: "/dashboard/ngo/cohorts",       icon: Users,  label: "Cohortes" },
      { to: "/dashboard/ngo/beneficiaries", icon: Target, label: "Bénéficiaires" },
      { to: "/dashboard/ngo/map",           icon: MapPin, label: "Carte d'impact" },
    ]},
    { label: "Pilotage", items: [
      { to: "/dashboard/ngo/analytics", icon: BarChart3, label: "Analytics" },
      { to: "/dashboard/ngo/reports",   icon: FileText,  label: "Rapports bailleurs" },
      { to: "/messages", icon: MessageSquare, label: "Messages" },
      { to: "/dashboard/ngo/settings",  icon: Settings,  label: "Paramètres" },
    ]},
  ],
};

/** Génère les initiales depuis le nom complet. */
function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

/** Sous-titre par défaut selon le rôle. */
const roleSubtitle: Record<string, string> = {
  provider: "Prestataire",
  client:   "Client",
  admin:    "Administrateur",
};

export function DashboardSidebar({ role }: { role: Role }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const { signOut } = useAuth();

  // Lecture du user connecté (synchrone depuis localStorage)
  const user = authStore.getUser();
  const displayName = user
    ? `${user.first_name} ${user.last_name}`.trim()
    : "Mon compte";
  const initials = user
    ? getInitials(user.first_name, user.last_name)
    : "?";
  const subtitle = user ? roleSubtitle[user.role] ?? "Utilisateur" : "";

  async function handleLogout() {
    await signOut();
    navigate({ to: "/login" });
  }

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-5">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary text-white font-bold">B</div>
          <span className="text-base font-bold tracking-tight">BaaraLink</span>
        </Link>
      </div>

      <div className="px-4 py-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent/60 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{displayName}</p>
            <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {menus[role].map((group) => (
          <div key={group.label}>
            <p className="px-2 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{group.label}</p>
            <ul className="space-y-1">
              {group.items.map((it, i) => {
                const active = pathname === it.to;
                return (
                  <li key={`${it.label}-${i}`}>
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    <Link to={it.to as any} className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-soft"
                        : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}>
                      <it.icon className="h-4 w-4 shrink-0" />
                      <span className="flex-1">{it.label}</span>
                      {it.badge && (
                        <span className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          active ? "bg-white/20 text-white" : "bg-primary/15 text-primary"
                        )}>{it.badge}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
