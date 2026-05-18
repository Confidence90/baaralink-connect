import { stats } from "@/lib/mock-data";

export function Stats() {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
        <div className="rounded-3xl gradient-primary text-white p-10 lg:p-14 shadow-elevated relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.25),transparent_50%)] pointer-events-none" />
          <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-4xl lg:text-5xl font-bold tracking-tight">{s.value}</p>
                <p className="mt-2 text-sm opacity-90">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
