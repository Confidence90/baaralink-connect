import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Phone } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { loginRequest, ApiError } from "@/lib/api";
import { authStore } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Connexion — BaaraLink" },
      { name: "description", content: "Connectez-vous à votre compte BaaraLink." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [phone, setPhone] = useState("");
  const [prefix, setPrefix] = useState("+223");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const fullPhone = `${prefix}${phone.replace(/\s/g, "")}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await loginRequest({ phone_number: fullPhone });
      authStore.savePending(fullPhone, "login");
      navigate({ to: "/verify-otp" });
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : "Erreur de connexion.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Bon retour 👋"
      subtitle="Entrez votre numéro de téléphone pour recevoir un code de connexion."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Numéro de téléphone</label>
          <div className="mt-1.5 flex gap-2">
            <select
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
              className="h-11 px-3 rounded-lg border bg-card text-sm outline-none focus:border-primary"
            >
              <option value="+223">🇲🇱 +223</option>
              <option value="+226">🇧🇫 +226</option>
              <option value="+225">🇨🇮 +225</option>
              <option value="+221">🇸🇳 +221</option>
            </select>
            <div className="relative flex-1">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="70 00 00 00"
                className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg">
            {error}
          </p>
        )}

        <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
          {loading ? "Envoi du code…" : "Recevoir un code"}
        </Button>

        <p className="text-sm text-center text-muted-foreground mt-6">
          Pas encore de compte ?{" "}
          <Link to="/signup" className="text-primary font-medium hover:underline">
            Créer un compte
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
