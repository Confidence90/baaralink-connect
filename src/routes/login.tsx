import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Connexion — BaaraLink" }, { name: "description", content: "Connectez-vous à votre compte BaaraLink." }] }),
  component: LoginPage,
});

function LoginPage() {
  const [showPw, setShowPw] = useState(false);
  const navigate = useNavigate();
  return (
    <AuthLayout title="Bon retour 👋" subtitle="Connectez-vous pour accéder à votre tableau de bord.">
      <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/" }); }} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Email ou téléphone</label>
          <div className="mt-1.5 relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input required type="text" placeholder="aissata@baaralink.ml" className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Mot de passe</label>
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">Oublié ?</Link>
          </div>
          <div className="mt-1.5 relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input required type={showPw ? "text" : "password"} placeholder="••••••••" className="w-full h-11 pl-10 pr-10 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition" />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="h-4 w-4 rounded border-input accent-primary" />
          <span className="text-muted-foreground">Rester connecté 30 jours</span>
        </label>
        <Button type="submit" variant="hero" size="lg" className="w-full">Se connecter</Button>
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
          <div className="relative flex justify-center text-xs"><span className="bg-background px-2 text-muted-foreground">Ou continuer avec</span></div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" size="lg">Google</Button>
          <Button type="button" variant="outline" size="lg">Orange ID</Button>
        </div>
        <p className="text-sm text-center text-muted-foreground mt-6">
          Pas encore de compte ? <Link to="/signup" className="text-primary font-medium hover:underline">Créer un compte</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
