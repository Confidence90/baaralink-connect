import { Smartphone, Download, Bell, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileApp() {
  return (
    <section className="py-20 lg:py-24 bg-foreground text-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,oklch(0.705_0.185_50/0.25),transparent_60%)] pointer-events-none" />
      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 flex justify-center">
            <div className="relative">
              <div className="w-[260px] h-[520px] rounded-[40px] border-[10px] border-foreground bg-card overflow-hidden shadow-2xl">
                <div className="h-full gradient-primary p-5 flex flex-col text-white">
                  <div className="flex items-center justify-between text-xs">
                    <span>09:41</span>
                    <span>●●●●●</span>
                  </div>
                  <p className="mt-6 text-xs opacity-80">Bonjour</p>
                  <h3 className="text-2xl font-bold">Aïssata 👋</h3>
                  <div className="mt-5 rounded-2xl bg-white/15 backdrop-blur p-4 border border-white/20">
                    <p className="text-xs opacity-80">Solde wallet</p>
                    <p className="text-2xl font-bold mt-1">125 400 FCFA</p>
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-wider opacity-80">Missions du jour</p>
                  <div className="mt-3 space-y-2">
                    {["Couture robe traditionnelle", "Atelier broderie groupe"].map((m) => (
                      <div key={m} className="rounded-xl bg-white/15 p-3 text-sm border border-white/20">{m}</div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -top-3 -right-12 rounded-xl bg-card text-foreground px-3 py-2 shadow-elevated hidden md:flex items-center gap-2 animate-pulse-ring">
                <Bell className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium">Nouvelle mission</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Application mobile</p>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight text-balance">
              BaaraLink dans votre poche
            </h2>
            <p className="mt-4 text-background/70 text-lg leading-relaxed">
              Disponible sur Android et iOS. Optimisée pour les connexions 2G/3G, avec un mode hors-ligne complet pour ne rien manquer.
            </p>
            <ul className="mt-6 space-y-3 text-background/80">
              <li className="flex items-center gap-2"><Wifi className="h-4 w-4 text-primary" /> Mode hors-ligne complet</li>
              <li className="flex items-center gap-2"><Bell className="h-4 w-4 text-primary" /> Notifications push instantanées</li>
              <li className="flex items-center gap-2"><Smartphone className="h-4 w-4 text-primary" /> Léger : moins de 25 Mo</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button variant="hero" size="lg"><Download className="h-4 w-4" /> Google Play</Button>
              <Button variant="brandOutline" size="lg" className="border-background/30 text-background hover:bg-background/10"><Download className="h-4 w-4" /> App Store</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
