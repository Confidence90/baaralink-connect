import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, MessageCircle, ShieldCheck, Wallet, Users, Settings } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [{ title: "Centre d'aide — BaaraLink" }] }),
  component: HelpPage,
});

const cats = [
  { i: BookOpen, t: "Démarrer", d: "Premiers pas, création de profil, vérification." },
  { i: Wallet, t: "Paiements", d: "Wallet, Orange Money, Wave, retraits." },
  { i: ShieldCheck, t: "Sécurité & confiance", d: "Vérification d'identité, escrow, litiges." },
  { i: Users, t: "Profils & matching", d: "Optimiser votre profil, recevoir des missions." },
  { i: MessageCircle, t: "Messagerie & contrats", d: "Discuter, envoyer un devis, signer." },
  { i: Settings, t: "Compte & paramètres", d: "Confidentialité, notifications, suppression." },
];

function HelpPage() {
  return (
    <PageShell title="Centre d'aide" subtitle="Trouvez rapidement des réponses, ou contactez notre support.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cats.map((c) => (
          <Link key={c.t} to="/" className="rounded-2xl border bg-card p-6 hover-lift group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:gradient-primary group-hover:text-white transition-all">
              <c.i className="h-6 w-6" />
            </div>
            <p className="mt-4 font-semibold">{c.t}</p>
            <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
