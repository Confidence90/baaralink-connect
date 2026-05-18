import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — BaaraLink" }, { name: "description", content: "Questions fréquentes sur BaaraLink." }] }),
  component: FaqPage,
});

const faqs = [
  { q: "Comment fonctionne BaaraLink ?", a: "BaaraLink met en relation chercheurs d'emploi, prestataires, entreprises et ONG. Vous créez un profil, postulez ou recevez des missions, échangez via la messagerie, et êtes payé en Mobile Money." },
  { q: "Le service est-il gratuit ?", a: "L'inscription et la recherche sont 100% gratuites. Une commission de 5% est appliquée sur les transactions effectuées via la plateforme. Des abonnements premium existent pour booster votre visibilité." },
  { q: "Quels modes de paiement sont supportés ?", a: "Orange Money, Wave, Moov Money, virements bancaires, et cartes Visa/Mastercard pour les entreprises." },
  { q: "Comment obtenir le badge \"Certifié BaaraLink\" ?", a: "Complétez votre profil à 100%, validez votre identité (CNI), suivez une formation certifiante et obtenez au moins 5 avis positifs." },
  { q: "Mes données sont-elles protégées ?", a: "Oui. Nous appliquons les standards RGPD et la loi malienne sur la protection des données. Vos informations ne sont jamais revendues." },
  { q: "Que faire en cas de litige avec un client/prestataire ?", a: "Notre équipe support intervient dans les 24h. Le paiement en escrow garantit que les fonds ne sont libérés qu'à la validation du travail." },
  { q: "L'application fonctionne-t-elle hors-ligne ?", a: "Oui, l'application mobile dispose d'un mode hors-ligne pour consulter vos messages, missions et profil sans connexion." },
];

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PageShell title="Questions fréquentes" subtitle="Tout ce que vous devez savoir sur BaaraLink. Une question hors liste ? Contactez-nous.">
      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((f, i) => (
          <div key={i} className="rounded-xl border bg-card overflow-hidden">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left hover:bg-accent/40 transition">
              <span className="font-semibold">{f.q}</span>
              <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform", open === i && "rotate-180")} />
            </button>
            {open === i && <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed animate-fade-up">{f.a}</div>}
          </div>
        ))}
      </div>
    </PageShell>
  );
}
