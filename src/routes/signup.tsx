import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User, Briefcase, Users, Building2, UserCircle } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AccountTypeCard } from "@/components/auth/AccountTypeCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Inscription — BaaraLink" }, { name: "description", content: "Créez votre compte BaaraLink en quelques secondes." }] }),
  component: SignupPage,
});

const types = [
  { id: "provider", icon: Briefcase, title: "Prestataire", desc: "Artisan, freelance, service" },
  { id: "employer", icon: Users, title: "Employeur", desc: "PME, entreprise, recruteur" },
  { id: "ngo", icon: Building2, title: "ONG / Institution", desc: "Programme d'insertion" },
  { id: "client", icon: UserCircle, title: "Particulier", desc: "Trouver un service" },
];

function SignupPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [type, setType] = useState<string>("provider");
  const navigate = useNavigate();
  return (
    <AuthLayout title={step === 1 ? "Créez votre compte" : "Vos informations"} subtitle={step === 1 ? "Choisissez votre type de profil pour commencer." : "Plus que quelques détails."}>
      {step === 1 ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            {types.map((t) => (
              <AccountTypeCard key={t.id} icon={t.icon} title={t.title} desc={t.desc} selected={type === t.id} onClick={() => setType(t.id)} />
            ))}
          </div>
          <Button variant="hero" size="lg" className="w-full" onClick={() => setStep(2)}>Continuer</Button>
          <p className="text-sm text-center text-muted-foreground">
            Déjà inscrit ? <Link to="/login" className="text-primary font-medium hover:underline">Se connecter</Link>
          </p>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/verify-otp" }); }} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Nom complet</label>
            <div className="mt-1.5 relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input required placeholder="Aïssata Traoré" className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="mt-1.5 relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input required type="email" placeholder="aissata@baaralink.ml" className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Téléphone</label>
            <div className="mt-1.5 flex gap-2">
              <select className="h-11 px-3 rounded-lg border bg-card text-sm outline-none">
                <option>🇲🇱 +223</option><option>🇧🇫 +226</option><option>🇨🇮 +225</option><option>🇸🇳 +221</option>
              </select>
              <input required type="tel" placeholder="70 00 00 00" className="flex-1 h-11 px-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Mot de passe</label>
            <div className="mt-1.5 relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input required type="password" placeholder="Min. 8 caractères" className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
          </div>
          <label className="flex items-start gap-2 text-sm">
            <input required type="checkbox" className="mt-0.5 h-4 w-4 rounded border-input accent-primary" />
            <span className="text-muted-foreground">J'accepte les <Link to="/cgu" className="text-primary hover:underline">CGU</Link> et la <Link to="/privacy" className="text-primary hover:underline">politique de confidentialité</Link>.</span>
          </label>
          <div className="flex gap-3">
            <Button type="button" variant="outline" size="lg" className="flex-1" onClick={() => setStep(1)}>Retour</Button>
            <Button type="submit" variant="hero" size="lg" className="flex-1">Créer le compte</Button>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}
