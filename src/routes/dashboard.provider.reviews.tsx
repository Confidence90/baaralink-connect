import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { KpiCard } from "@/components/ui/kpi-card";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { fetchMyProfile, fetchReviews } from "@/lib/api";
import { timeAgo } from "@/lib/format";
import { Loader2, MessageSquareText, Star, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/dashboard/provider/reviews")({
  head: () => ({ meta: [{ title: "Avis clients — BaaraLink" }] }),
  component: ProviderReviews,
});

function Stars({ n }: { n: number }) {
  return (
    <div className="flex items-center gap-0.5 text-warning-foreground" aria-label={`${n} sur 5`}>
      {Array.from({ length: 5 }).map((_, j) => (
        <Star key={j} className={j < n ? "h-4 w-4 fill-current" : "h-4 w-4 opacity-30"} />
      ))}
    </div>
  );
}

function ProviderReviews() {
  const token = authStore.getAccessToken() ?? "";
  const userId = authStore.getUser()?.id ?? "";
  const { data: profile } = useFetch(() => fetchMyProfile(token), [token]);
  // reviewee = User.id (et non Profile.id)
  const { data, loading, error } = useFetch(
    () => fetchReviews({ reviewee: userId, page_size: 50 }, token),
    [userId, token],
  );
  const reviews = data?.results ?? [];

  return (
    <DashboardShell role="provider" title="Avis clients" subtitle="Ce que vos clients pensent de vos prestations.">
      <div className="grid sm:grid-cols-3 gap-4">
        <KpiCard icon={Star} label="Note moyenne"
          value={profile ? `${Number(profile.avg_rating).toFixed(1)} / 5` : "—"} />
        <KpiCard icon={MessageSquareText} label="Avis reçus" value={profile ? String(profile.total_reviews) : "—"} />
        <KpiCard icon={TrendingUp} label="Taux de réponse" value={profile ? `${profile.response_rate} %` : "—"} tint="success" />
      </div>

      <div className="rounded-2xl border bg-card shadow-soft overflow-hidden">
        {loading && !data ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement…
          </div>
        ) : error ? (
          <div className="p-6 text-sm text-destructive">{error}</div>
        ) : reviews.length === 0 ? (
          <div className="py-16 text-center">
            <Star className="h-10 w-10 mx-auto text-muted-foreground" />
            <p className="mt-3 font-semibold">Pas encore d'avis</p>
            <p className="text-sm text-muted-foreground mt-1">Vos clients pourront vous noter à la fin de chaque mission.</p>
          </div>
        ) : (
          <ul className="divide-y">
            {reviews.map((r) => (
              <li key={r.id} className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <Stars n={r.rating} />
                  <span className="text-xs text-muted-foreground">{timeAgo(r.created_at)}</span>
                </div>
                {r.comment && <p className="mt-2 text-sm">{r.comment}</p>}
                <p className="mt-2 text-xs text-muted-foreground">— {r.reviewer_name || "Client"}</p>
                {r.response && (
                  <p className="mt-3 rounded-lg bg-muted px-3 py-2 text-sm">
                    <span className="font-medium">Votre réponse : </span>{r.response}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </DashboardShell>
  );
}
