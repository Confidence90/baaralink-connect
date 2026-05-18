import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — BaaraLink" }, { name: "description", content: "Contactez l'équipe BaaraLink." }] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell title="Contactez-nous" subtitle="Une question, un partenariat, un besoin spécifique ? Nous répondons en moins de 24h.">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          {[
            { i: Mail, l: "Email", v: "contact@baaralink.ml" },
            { i: Phone, l: "Téléphone", v: "+223 70 00 00 00" },
            { i: MessageCircle, l: "WhatsApp", v: "+223 70 11 22 33" },
            { i: MapPin, l: "Adresse", v: "Hamdallaye ACI 2000, Bamako" },
          ].map((c) => (
            <div key={c.l} className="rounded-xl border bg-card p-5 hover-lift">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><c.i className="h-5 w-5" /></div>
              <p className="mt-3 text-xs text-muted-foreground uppercase tracking-wider">{c.l}</p>
              <p className="font-semibold mt-0.5">{c.v}</p>
            </div>
          ))}
        </div>
        <div className="lg:col-span-2 rounded-2xl border bg-card p-6 lg:p-8">
          <form className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Nom complet</label>
                <input className="mt-1.5 w-full h-11 px-3 rounded-lg border bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input type="email" className="mt-1.5 w-full h-11 px-3 rounded-lg border bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Sujet</label>
              <select className="mt-1.5 w-full h-11 px-3 rounded-lg border bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                <option>Question générale</option><option>Support technique</option><option>Partenariat</option><option>Presse</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea rows={6} className="mt-1.5 w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
            <Button variant="hero" size="lg">Envoyer le message</Button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
