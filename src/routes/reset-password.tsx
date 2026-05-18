import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Nouveau mot de passe — BaaraLink" }] }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  return (
    <AuthLayout title="Nouveau mot de passe" subtitle="Choisissez un mot de passe sécurisé d'au moins 8 caractères.">
      <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/login" }); }} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Nouveau mot de passe</label>
          <div className="mt-1.5 relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input required type="password" placeholder="••••••••" className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">Confirmer le mot de passe</label>
          <div className="mt-1.5 relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input required type="password" placeholder="••••••••" className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </div>
        </div>
        <Button type="submit" variant="hero" size="lg" className="w-full">Réinitialiser</Button>
        <p className="text-sm text-center text-muted-foreground">
          <Link to="/login" className="text-primary hover:underline font-medium">← Retour à la connexion</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
