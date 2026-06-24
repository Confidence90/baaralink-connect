import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { User, Phone, Briefcase, Users, Building2, UserCircle } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AccountTypeCard } from "@/components/auth/AccountTypeCard";
import { Button } from "@/components/ui/button";
import { registerRequest, ApiError, type UserRole } from "@/lib/api";
import { authStore } from "@/lib/auth";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Inscription — BaaraLink" },
      { name: "description", content: "Créez votre compte BaaraLink en quelques secondes." },
    ],
  }),
  component: SignupPage,
});

const types: { id: UserRole; icon: React.ElementType; title: string; desc: string }[] = [
  { id: "provider", icon: Briefcase, title: "Prestataire", desc: "Artisan, freelance, service" },
  { id: "client",   icon: Users,     title: "Employeur",   desc: "PME, entreprise, recruteur" },
  { id: "client",   icon: Building2, title: "ONG / Institution", desc: "Programme d'insertion" },
  { id: "client",   icon: UserCircle, title: "Particulier", desc: "Trouver un service" },
];

// Types uniques pour éviter les doublons de rôle dans la sélection visuelle
const displayTypes = [
  { id: "provider" as UserRole, icon: Briefcase, title: "Prestataire",       desc: "Artisan, freelance, service" },
  { id: "client"  as UserRole, icon: Users,     title: "Employeur / Client", desc: "Recruter ou trouver un service" },
];

function SignupPage() {
  const [step, setStep]         = useState<1 | 2>(1);
  const [role, setRole]         = useState<UserRole>("provider");
  const [firstName, setFirst]   = useState("");
  const [lastName,  setLast]    = useState("");
  const [phone,     setPhone]   = useState("");
  const [prefix,    setPrefix]  = useState("+223");
  const [loading,   setLoading] = useState(false);
  const [error,     setError]   = useState<string | null>(null);
  const navigate = useNavigate();

  const fullPhone = `${prefix}${phone.replace(/\s/g, "")}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await registerRequest({
        phone_number: fullPhone,
        first_name:   firstName.trim(),
        last_name:    lastName.trim(),
        role,
      });
      // Sauvegarde le contexte pour la vérification OTP
      authStore.saveSignupContext({
        phone_number: fullPhone,
        first_name:   firstName.trim(),
        last_name:    lastName.trim(),
        role,
      });
      authStore.savePending(fullPhone, "register");
      navigate({ to: "/verify-otp" });
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : "Erreur lors de l'inscription.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title={step === 1 ? "Créez votre compte" : "Vos informations"}
      subtitle={
        step === 1
          ? "Choisissez votre type de profil pour commencer."
          : "Plus que quelques détails et vous recevrez votre code."
      }
    >
      {step === 1 ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            {displayTypes.map((t) => (
              <AccountTypeCard
                key={t.id + t.title}
                icon={t.icon}
                title={t.title}
                desc={t.desc}
                selected={role === t.id}
                onClick={() => setRole(t.id)}
              />
            ))}
          </div>
          <Button variant="hero" size="lg" className="w-full" onClick={() => setStep(2)}>
            Continuer
          </Button>
          <p className="text-sm text-center text-muted-foreground">
            Déjà inscrit ?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Prénom */}
          <div>
            <label className="text-sm font-medium">Prénom</label>
            <div className="mt-1.5 relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                required
                value={firstName}
                onChange={(e) => setFirst(e.target.value)}
                placeholder="Aïssata"
                className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Nom */}
          <div>
            <label className="text-sm font-medium">Nom</label>
            <div className="mt-1.5 relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                required
                value={lastName}
                onChange={(e) => setLast(e.target.value)}
                placeholder="Traoré"
                className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Téléphone */}
          <div>
            <label className="text-sm font-medium">Téléphone</label>
            <div className="mt-1.5 flex gap-2">
              <select
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                className="h-11 px-3 rounded-lg border bg-card text-sm outline-none"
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
                  className="w-full h-11 pl-10 pr-3 rounded-lg border bg-card text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>

          {error && (
            <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="flex-1"
              onClick={() => setStep(1)}
            >
              Retour
            </Button>
            <Button
              type="submit"
              variant="hero"
              size="lg"
              className="flex-1"
              disabled={loading}
            >
              {loading ? "Envoi du code…" : "Créer le compte"}
            </Button>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}
