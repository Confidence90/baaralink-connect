import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/verify-otp")({
  head: () => ({ meta: [{ title: "Vérification — BaaraLink" }] }),
  component: VerifyOtp,
});

function VerifyOtp() {
  const [code, setCode] = useState(Array(6).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  const update = (i: number, v: string) => {
    if (v && !/^\d$/.test(v)) return;
    const next = [...code]; next[i] = v; setCode(next);
    if (v && i < 5) refs.current[i + 1]?.focus();
  };

  return (
    <AuthLayout title="Vérifiez votre numéro" subtitle="Nous avons envoyé un code à 6 chiffres au +223 70 00 00 00.">
      <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/" }); }} className="space-y-6">
        <div className="flex gap-2 justify-between">
          {code.map((c, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              value={c}
              onChange={(e) => update(i, e.target.value)}
              onKeyDown={(e) => { if (e.key === "Backspace" && !code[i] && i > 0) refs.current[i - 1]?.focus(); }}
              maxLength={1}
              inputMode="numeric"
              className="w-12 h-14 text-center text-xl font-bold rounded-lg border bg-card outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          ))}
        </div>
        <Button type="submit" variant="hero" size="lg" className="w-full" disabled={code.join("").length < 6}>Vérifier</Button>
        <p className="text-sm text-center text-muted-foreground">
          Pas reçu ? <button type="button" className="text-primary hover:underline font-medium">Renvoyer le code</button>
        </p>
        <p className="text-xs text-center text-muted-foreground">
          <Link to="/signup" className="hover:underline">Modifier le numéro</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
