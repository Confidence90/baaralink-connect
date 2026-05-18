import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Politique de confidentialité — BaaraLink" }] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell title="Politique de confidentialité" subtitle="Comment BaaraLink protège et utilise vos données.">
      <article className="max-w-3xl mx-auto">
        <div className="space-y-6 text-sm leading-relaxed text-foreground/85">
          {[
            ["Données collectées", "Identité (nom, prénom, photo), coordonnées (email, téléphone), données professionnelles (CV, compétences), données de paiement (numéro Mobile Money chiffré), géolocalisation approximative (ville)."],
            ["Finalités", "Création et gestion de votre compte, mise en relation, paiements sécurisés, prévention de la fraude, amélioration du service, communications transactionnelles."],
            ["Bases légales", "Exécution du contrat (CGU), consentement explicite (marketing), intérêt légitime (sécurité, statistiques), obligation légale (fiscalité)."],
            ["Partage des données", "Vos données ne sont jamais vendues. Elles sont partagées uniquement avec : prestataires techniques (hébergement, paiement), autorités compétentes sur demande légale."],
            ["Durée de conservation", "Vos données sont conservées pendant la durée de votre inscription, puis archivées 3 ans à des fins comptables et légales."],
            ["Vos droits", "Vous disposez d'un droit d'accès, rectification, suppression, portabilité, opposition. Exercez-les via privacy@baaralink.ml."],
            ["Sécurité", "Chiffrement TLS 1.3, mots de passe hashés (bcrypt), 2FA disponible, audits de sécurité trimestriels."],
            ["Cookies", "Nous utilisons des cookies essentiels et analytiques anonymisés. Vous pouvez les paramétrer via le bandeau cookies."],
            ["Contact DPO", "Pour toute question : dpo@baaralink.ml."],
          ].map(([t, p]) => (
            <section key={t}>
              <h2 className="text-lg font-bold mb-2 text-foreground">{t}</h2>
              <p>{p}</p>
            </section>
          ))}
        </div>
      </article>
    </PageShell>
  );
}
