import { Quote } from "lucide-react";
import { testimonials } from "@/lib/mock-data";

export function Testimonials() {
  return (
    <section className="py-20 lg:py-24 bg-surface-container/40">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Témoignages</p>
          <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight">Ils font confiance à BaaraLink</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border bg-card p-7 hover-lift relative">
              <Quote className="h-8 w-8 text-primary/20 absolute top-5 right-5" />
              <p className="text-foreground/90 leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-primary/15 text-primary flex items-center justify-center font-bold">{t.initials}</div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
