import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Briefcase, Users, GraduationCap, Building2, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const megaItems = [
  { icon: Briefcase, title: "Trouver un emploi", desc: "Offres CDI, CDD, missions, freelance", to: "/search" },
  { icon: Users, title: "Trouver un prestataire", desc: "Artisans, freelances, services à domicile", to: "/search" },
  { icon: GraduationCap, title: "Formations certifiantes", desc: "Boostez vos compétences", to: "/search" },
  { icon: Building2, title: "Pour entreprises & ONG", desc: "Recrutement, cohortes, impact", to: "/dashboard/employer" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

        <div className="hidden lg:flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Recherche" asChild><Link to="/search"><Search className="h-4 w-4" /></Link></Button>
          <Button variant="ghost" size="sm" asChild><Link to="/dashboard/provider">Espace</Link></Button>
          <Button variant="ghost" size="sm" asChild><Link to="/login">Connexion</Link></Button>
          <Button variant="hero" size="sm" asChild><Link to="/signup">Inscription</Link></Button>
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
              <Button variant="outline" className="flex-1" asChild><Link to="/login">Connexion</Link></Button>
              <Button variant="hero" className="flex-1" asChild><Link to="/signup">Inscription</Link></Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
