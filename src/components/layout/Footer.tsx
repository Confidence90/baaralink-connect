import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-surface-container/50 mt-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20 py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary text-white font-bold shadow-elevated">B</div>
              <span className="text-lg font-bold">BaaraLink</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              La plateforme malienne et africaine qui connecte talents, entreprises et ONG. Trouver du travail, recruter, former — en quelques clics.
            </p>
            <div className="mt-5 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Hamdallaye ACI 2000, Bamako, Mali</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +223 70 00 00 00</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> contact@baaralink.ml</p>
            </div>
            <div className="mt-5 flex gap-2">
              {[Facebook, Twitter, Instagram, Linkedin].map((I, i) => (
                <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors" aria-label="Social">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Plateforme</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/search" className="hover:text-primary">Trouver un emploi</Link></li>
              <li><Link to="/search" className="hover:text-primary">Trouver un prestataire</Link></li>
              <li><Link to="/formations" className="hover:text-primary">Formations</Link></li>
              <li><Link to="/dashboard/employer" className="hover:text-primary">Pour entreprises</Link></li>
              <li><Link to="/dashboard/ngo" className="hover:text-primary">Pour ONG</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Support</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/help" className="hover:text-primary">Centre d'aide</Link></li>
              <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
              <li><Link to="/" className="hover:text-primary">Status</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Légal</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/cgu" className="hover:text-primary">Conditions d'utilisation</Link></li>
              <li><Link to="/privacy" className="hover:text-primary">Confidentialité</Link></li>
              <li><Link to="/" className="hover:text-primary">Cookies</Link></li>
              <li><Link to="/" className="hover:text-primary">Sécurité</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} BaaraLink. Tous droits réservés. Fait avec ❤️ à Bamako.</p>
          <p className="flex items-center gap-2">Paiements : <span className="rounded bg-orange-500/10 px-2 py-0.5 text-primary font-medium">Orange Money</span> <span className="rounded bg-blue-500/10 px-2 py-0.5 text-blue-700 font-medium">Wave</span></p>
        </div>
      </div>
    </footer>
  );
}
