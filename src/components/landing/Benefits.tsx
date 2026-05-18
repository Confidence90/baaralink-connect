import { Zap, Globe, Award, Lock, Smartphone, Users } from "lucide-react";

const items = [
  { icon: Zap, title: "Matching IA", desc: "Algorithme entraîné sur le marché ouest-africain pour trouver le bon profil en quelques secondes." },
  { icon: Globe, title: "8 pays couverts", desc: "Mali, Burkina Faso, Côte d'Ivoire, Sénégal, Guinée, Niger, Bénin, Togo." },
  { icon: Award, title: "Certifications reconnues", desc: "Badges officiels validés par nos partenaires ANPE, ONG et chambres de métiers." },
  { icon: Lock, title: "Paiement escrow", desc: "Les fonds sont libérés à la livraison validée. Zéro arnaque, 100% transparent." },
  { icon: Smartphone, title: "Mode hors-ligne", desc: "Optimisé pour 2G/3G. L'app continue de fonctionner avec une connexion faible." },
  { icon: Users, title: "Communauté active", desc: "+45 000 prestataires, avis vérifiés, support en français et bambara." },
];

export function Benefits() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Pourquoi BaaraLink</p>
          <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight">Pensé pour l'Afrique, par l'Afrique</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border bg-card p-6 hover-lift">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg gradient-primary text-white shadow-soft">
                <it.icon className="h-5 w-5" />
              </div>
              <p className="mt-4 font-semibold">{it.title}</p>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
