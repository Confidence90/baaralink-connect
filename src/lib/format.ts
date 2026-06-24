/**
 * BaaraLink – Formatters
 * Convertisseurs entre les données brutes de l'API et l'affichage UI.
 */

import type { JobType } from "./api";

// ─── Monnaie ──────────────────────────────────────────────────────────────────

/** Formate un montant en FCFA : 85000 → "85 000 FCFA" */
export function formatFCFA(amount: number | null | undefined): string {
  if (amount == null) return "—";
  return `${amount.toLocaleString("fr-FR")} FCFA`;
}

/** Formate une fourchette budgétaire : "85 000 – 120 000 FCFA" */
export function formatBudget(
  min: number | null | undefined,
  max: number | null | undefined,
): string {
  if (!min && !max) return "À négocier";
  if (min && max && min !== max)
    return `${min.toLocaleString("fr-FR")} – ${max.toLocaleString("fr-FR")} FCFA`;
  const val = min ?? max;
  return `${(val!).toLocaleString("fr-FR")} FCFA`;
}

/** Formate un tarif horaire : 5000 → "5 000 FCFA/h" */
export function formatHourlyRate(rate: number | null | undefined): string {
  if (!rate) return "—";
  return `${rate.toLocaleString("fr-FR")} FCFA/h`;
}

// ─── Date / Temps ─────────────────────────────────────────────────────────────

/** Retourne une chaîne relative : "Il y a 2 h", "Hier", "Il y a 3 j" */
export function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 60) return `Il y a ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Il y a ${hours} h`;
  if (hours < 48) return "Hier";
  const days = Math.floor(hours / 24);
  if (days < 7) return `Il y a ${days} j`;
  const weeks = Math.floor(days / 7);
  return `Il y a ${weeks} sem`;
}

// ─── Texte ────────────────────────────────────────────────────────────────────

/** Extrait les initiales d'un nom complet : "Aïssata Traoré" → "AT" */
export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

// ─── Job Type ─────────────────────────────────────────────────────────────────

const JOB_TYPE_LABELS: Record<JobType, string> = {
  mission:    "Mission",
  full_time:  "CDI",
  part_time:  "Temps partiel",
  contract:   "CDD",
  freelance:  "Freelance",
  internship: "Stage",
};

export function jobTypeLabel(type: JobType): string {
  return JOB_TYPE_LABELS[type] ?? type;
}

// ─── Couleurs avatar (cycle de 8 couleurs) ────────────────────────────────────

const AVATAR_COLORS = [
  "bg-orange-500/15 text-primary",
  "bg-blue-500/15 text-blue-700",
  "bg-purple-500/15 text-purple-700",
  "bg-emerald-500/15 text-emerald-700",
  "bg-rose-500/15 text-rose-700",
  "bg-amber-500/15 text-amber-700",
  "bg-cyan-500/15 text-cyan-700",
  "bg-green-500/15 text-green-700",
];

export function avatarColor(index: number): string {
  return AVATAR_COLORS[index % AVATAR_COLORS.length];
}
