import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Mot de passe oublié — BaaraLink" }] }),
  component: ForgotPassword,
});

function ForgotPassword() {
  const navigate = useNavigate();
  return (
    <AuthLayout title="Mot de passe oublié ?" subtitle="Entrez votre email, nous vous enverrons un lien de réinitialisation.">
      <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/reset-password" }); }} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Email</label>
          <div className="mt-1.5 relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input required type="email" placeholder="vous@exemple.com" className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </div>
        </div>
        <Button type="submit" variant="hero" size="lg" className="w-full">Envoyer le lien</Button>
        <p className="text-sm text-center text-muted-foreground">
          <Link to="/login" className="text-primary hover:underline font-medium">← Retour à la connexion</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
