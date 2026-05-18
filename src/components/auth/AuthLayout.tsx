import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function AuthLayout({ title, subtitle, children, side }: { title: string; subtitle?: string; children: React.ReactNode; side?: React.ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="relative hidden lg:block gradient-primary overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
        <div className="relative h-full p-12 flex flex-col justify-between text-white">
          <Link to="/" className="inline-flex items-center gap-2 w-fit">
            <div className="h-9 w-9 rounded-lg bg-white text-primary flex items-center justify-center font-bold">B</div>
            <span className="text-lg font-bold">BaaraLink</span>
          </Link>
          <div>
            {side ?? (
              <>
                <h2 className="text-4xl font-bold leading-tight text-balance">Construisons ensemble l'avenir du travail au Sahel.</h2>
                <p className="mt-4 text-white/85 max-w-md">Rejoignez +45 000 talents et +12 000 entreprises qui font confiance à BaaraLink chaque jour.</p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {["AT","MD","FC","IK"].map((i) => (
                      <div key={i} className="h-9 w-9 rounded-full bg-white/20 backdrop-blur border-2 border-primary-dark text-white flex items-center justify-center text-xs font-semibold">{i}</div>
                    ))}
                  </div>
                  <p className="text-sm text-white/85">★ 4,8/5 · +20 000 avis vérifiés</p>
                </div>
              </>
            )}
          </div>
          <p className="text-xs text-white/70">© {new Date().getFullYear()} BaaraLink · Bamako, Mali</p>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="p-6 lg:p-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Retour à l'accueil
          </Link>
        </div>
        <div className="flex-1 flex items-center justify-center px-6 pb-12">
          <div className="w-full max-w-md">
            <div className="lg:hidden mb-8 flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg gradient-primary text-white flex items-center justify-center font-bold">B</div>
              <span className="text-lg font-bold">BaaraLink</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
