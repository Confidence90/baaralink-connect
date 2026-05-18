import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";

export const Route = createFileRoute("/cgu")({
  head: () => ({ meta: [{ title: "Conditions d'utilisation — BaaraLink" }] }),
  component: CguPage,
});

function CguPage() {
  return (
    <PageShell title="Conditions générales d'utilisation" subtitle="Dernière mise à jour : mai 2026.">
      <article className="max-w-3xl mx-auto prose prose-sm prose-neutral dark:prose-invert">
        <div className="space-y-6 text-sm leading-relaxed text-foreground/85">
          {[
            ["1. Objet", "Les présentes CGU régissent l'utilisation de la plateforme BaaraLink, éditée par BaaraLink SARL, société de droit malien, dont le siège est à Bamako."],
            ["2. Inscription", "L'inscription est ouverte à toute personne physique majeure ou personne morale légalement constituée. L'utilisateur s'engage à fournir des informations exactes et à jour."],
            ["3. Services", "BaaraLink met en relation des utilisateurs cherchant ou proposant des services professionnels, et fournit des outils de paiement, messagerie, gestion de missions et formation."],
            ["4. Obligations", "Chaque utilisateur s'engage à respecter la législation en vigueur, à ne pas publier de contenus illicites, et à honorer ses engagements contractuels."],
            ["5. Paiements & commissions", "BaaraLink prélève une commission de 5% sur chaque transaction réalisée via la plateforme. Les paiements sont sécurisés via le système d'escrow."],
            ["6. Responsabilité", "BaaraLink agit en qualité d'intermédiaire technique. Les utilisateurs sont seuls responsables de la qualité des services rendus et des relations contractuelles."],
            ["7. Données personnelles", "Le traitement des données est régi par notre Politique de Confidentialité, conforme au RGPD et à la loi malienne 2013-015."],
            ["8. Résiliation", "L'utilisateur peut clôturer son compte à tout moment. BaaraLink se réserve le droit de suspendre tout compte en cas de violation des CGU."],
            ["9. Droit applicable", "Les présentes CGU sont régies par le droit malien. Tout litige sera porté devant les tribunaux compétents de Bamako."],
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
