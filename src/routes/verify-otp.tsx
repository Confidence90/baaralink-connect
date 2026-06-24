import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { registerVerify, loginVerify, loginRequest, registerRequest, ApiError } from "@/lib/api";
import { authStore } from "@/lib/auth";

export const Route = createFileRoute("/verify-otp")({
  head: () => ({ meta: [{ title: "Vérification — BaaraLink" }] }),
  component: VerifyOtp,
});

function VerifyOtp() {
  const [code, setCode]         = useState(Array(6).fill(""));
  const [loading, setLoading]   = useState(false);
  const [resending, setResend]  = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [success, setSuccess]   = useState<string | null>(null);
  const [countdown, setCountdown] = useState(60);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  const pending = authStore.getPending();
  const maskedPhone = pending
    ? pending.phone.slice(0, -4).replace(/\d/g, "•") + pending.phone.slice(-4)
    : "votre numéro";

  // Compte à rebours pour renvoyer le code
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // Redirige si pas de contexte en attente
  useEffect(() => {
    if (!pending) navigate({ to: "/login" });
  }, []);

  function update(i: number, v: string) {
    if (v && !/^\d$/.test(v)) return;
    const next = [...code];
    next[i] = v;
    setCode(next);
    if (v && i < 5) refs.current[i + 1]?.focus();
    // Auto-submit quand les 6 chiffres sont remplis
    if (v && i === 5 && next.every((d) => d !== "")) {
      submitCode(next.join(""));
    }
  }

  function handleKeyDown(e: React.KeyboardEvent, i: number) {
    if (e.key === "Backspace" && !code[i] && i > 0) {
      refs.current[i - 1]?.focus();
    }
  }

  async function submitCode(otp: string) {
    if (!pending) return;
    setError(null);
    setLoading(true);
    try {
      const payload = {
        phone_number: pending.phone,
        code: otp,
        purpose: pending.purpose,
      };
      const tokens =
        pending.purpose === "register"
          ? await registerVerify(payload)
          : await loginVerify(payload);

      authStore.setSession(tokens);
      authStore.clearPending();

      // Redirige selon le rôle de l'utilisateur
      const role = tokens.user.role;
      if (role === "provider") navigate({ to: "/dashboard/provider" });
      else                     navigate({ to: "/dashboard/employer" });
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : "Code invalide ou expiré.");
      setCode(Array(6).fill(""));
      refs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    if (!pending || countdown > 0) return;
    setResend(true);
    setError(null);
    try {
      if (pending.purpose === "login") {
        await loginRequest({ phone_number: pending.phone });
      } else {
        const ctx = authStore.getSignupContext();
        if (!ctx) throw new Error("Contexte perdu");
        await registerRequest({ ...ctx });
      }
      setSuccess("Nouveau code envoyé !");
      setCountdown(60);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : "Impossible de renvoyer le code.");
    } finally {
      setResend(false);
    }
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitCode(code.join(""));
  }

  return (
    <AuthLayout
      title="Vérifiez votre numéro"
      subtitle={`Nous avons envoyé un code à 6 chiffres au ${maskedPhone}.`}
    >
      <form onSubmit={handleFormSubmit} className="space-y-6">
        {/* Champs OTP */}
        <div className="flex gap-2 justify-between">
          {code.map((c, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              value={c}
              onChange={(e) => update(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              maxLength={1}
              inputMode="numeric"
              autoComplete="one-time-code"
              className="w-12 h-14 text-center text-xl font-bold rounded-lg border bg-card outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
              disabled={loading}
            />
          ))}
        </div>

        {/* Messages */}
        {error && (
          <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg text-center">
            {error}
          </p>
        )}
        {success && (
          <p className="text-sm text-green-600 bg-green-50 px-3 py-2 rounded-lg text-center">
            {success}
          </p>
        )}

        <Button
          type="submit"
          variant="hero"
          size="lg"
          className="w-full"
          disabled={code.join("").length < 6 || loading}
        >
          {loading ? "Vérification…" : "Vérifier"}
        </Button>

        {/* Renvoi */}
        <p className="text-sm text-center text-muted-foreground">
          Pas reçu ?{" "}
          {countdown > 0 ? (
            <span className="text-muted-foreground">Renvoyer dans {countdown}s</span>
          ) : (
            <button
              type="button"
              onClick={resend}
              disabled={resending}
              className="text-primary hover:underline font-medium disabled:opacity-50"
            >
              {resending ? "Envoi…" : "Renvoyer le code"}
            </button>
          )}
        </p>

        <p className="text-xs text-center text-muted-foreground">
          <Link
            to={pending?.purpose === "register" ? "/signup" : "/login"}
            className="hover:underline"
          >
            Modifier le numéro
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
