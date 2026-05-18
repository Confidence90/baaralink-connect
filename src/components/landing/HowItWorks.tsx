import { Search, MessageCircle, ShieldCheck, Wallet } from "lucide-react";

const steps = [
  { n: "01", icon: Search, title: "Cherchez ou publiez", desc: "Décrivez votre besoin ou postez votre offre en moins de 2 minutes." },
  { n: "02", icon: MessageCircle, title: "Comparez & discutez", desc: "Recevez des propositions, échangez par chat, audio ou vidéo." },
  { n: "03", icon: ShieldCheck, title: "Validez en confiance", desc: "Profils vérifiés, avis communautaires, contrats sécurisés." },
  { n: "04", icon: Wallet, title: "Payez via Mobile Money", desc: "Orange Money, Wave. Paiement en escrow, libéré à la livraison." },
];

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-24 bg-surface-container/40">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Comment ça marche</p>
          <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight">Simple, rapide, sécurisé</h2>
          <p className="mt-3 text-muted-foreground">De la recherche au paiement, BaaraLink simplifie chaque étape.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div key={s.n} className="relative rounded-2xl border bg-card p-6 hover-lift">
              <span className="text-5xl font-bold text-primary/15 absolute top-4 right-5">{s.n}</span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-6 w-6" />
              </div>
              <p className="mt-4 font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
