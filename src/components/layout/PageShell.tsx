import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PageShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="gradient-hero border-b">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-20 py-16 lg:py-20">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-3 text-lg text-muted-foreground max-w-2xl">{subtitle}</p>}
        </div>
      </section>
      <main className="mx-auto max-w-[1440px] px-6 lg:px-20 py-12 lg:py-16">{children}</main>
      <Footer />
    </div>
  );
}
