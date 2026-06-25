import { useState, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, X, Briefcase, Users, GraduationCap, Building2, ChevronDown, Search, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { authStore, useAuth } from "@/lib/auth";
import type { UserRole } from "@/lib/api";

const megaItems = [
  { icon: Briefcase,     title: "Trouver un emploi",        desc: "Offres CDI, CDD, missions, freelance",       to: "/search" },
  { icon: Users,         title: "Trouver un prestataire",   desc: "Artisans, freelances, services à domicile",  to: "/search" },
  { icon: GraduationCap, title: "Formations certifiantes",  desc: "Boostez vos compétences",                    to: "/formations" },
  { icon: Building2,     title: "Pour entreprises & ONG",   desc: "Recrutement, cohortes, impact",              to: "/dashboard/employer" },
];

const dashboardByRole: Record<UserRole, string> = {
  provider: "/dashboard/provider",
  client:   "/dashboard/employer",
  admin:    "/dashboard/employer",
};

export function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [open, setOpen]           = useState(false);
  const [megaOpen, setMegaOpen]   = useState(false);
  const { user, signOut }         = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function handleLogout() {
    await signOut();
    navigate({ to: "/login" });
  }

  const dashboardTo = user ? (dashboardByRole[user.role] ?? "/dashboard/employer") : "/login";

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      scrolled ? "border-b border-border bg-background/80 backdrop-blur-xl shadow-soft" : "bg-transparent"
    )}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 lg:px-20">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary text-white font-bold shadow-elevated">B</div>
          <span className="text-lg font-bold tracking-tight">BaaraLink</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <div className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
            <button className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent transition-colors">
              Explorer <ChevronDown className="h-4 w-4" />
            </button>
            {megaOpen && (
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2 w-[560px] animate-fade-up">
                <div className="rounded-xl border bg-card p-3 shadow-elevated grid grid-cols-2 gap-2">
                  {megaItems.map((it) => (
                    <Link key={it.title} to={it.to} className="group flex gap-3 rounded-lg p-3 hover:bg-accent transition-colors">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <it.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{it.title}</p>
                        <p className="text-xs text-muted-foreground">{it.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link to="/search" className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent">Prestataires</Link>
          <Link to="/search" className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent">Emplois</Link>
          <Link to="/dashboard/ngo" className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent">ONG</Link>
          <Link to="/help" className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent">Aide</Link>
        </nav>

        {/* Actions droite */}
        <div className="hidden lg:flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Recherche" asChild>
            <Link to="/search"><Search className="h-4 w-4" /></Link>
          </Button>

          {user ? (
            /* Connecté */
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link to={dashboardTo as "/dashboard/provider" | "/dashboard/employer"}>
                  Mon espace
                </Link>
              </Button>
              <div className="flex items-center gap-2 px-2 py-1 rounded-lg bg-accent/60">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                  {user.first_name.charAt(0)}{user.last_name.charAt(0)}
                </div>
                <span className="text-sm font-medium max-w-[100px] truncate">{user.first_name}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Déconnexion">
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            /* Non connecté */
            <>
              <Button variant="ghost" size="sm" asChild><Link to="/login">Connexion</Link></Button>
              <Button variant="hero" size="sm" asChild><Link to="/signup">Inscription</Link></Button>
            </>
          )}
        </div>

        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t bg-background animate-fade-up">
          <div className="px-6 py-4 space-y-1">
            {megaItems.map((it) => (
              <Link key={it.title} to={it.to} className="flex items-center gap-3 rounded-lg p-3 hover:bg-accent" onClick={() => setOpen(false)}>
                <it.icon className="h-5 w-5 text-primary" />
                <span className="font-medium text-sm">{it.title}</span>
              </Link>
            ))}
            <div className="pt-3 flex gap-2">
              {user ? (
                <>
                  <Button variant="outline" className="flex-1" asChild>
                    <Link to={dashboardTo as "/dashboard/provider" | "/dashboard/employer"} onClick={() => setOpen(false)}>
                      Mon espace
                    </Link>
                  </Button>
                  <Button variant="ghost" className="flex-1" onClick={() => { handleLogout(); setOpen(false); }}>
                    Déconnexion
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" className="flex-1" asChild><Link to="/login">Connexion</Link></Button>
                  <Button variant="hero" className="flex-1" asChild><Link to="/signup">Inscription</Link></Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
