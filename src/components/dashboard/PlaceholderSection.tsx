import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Construction } from "lucide-react";

interface PlaceholderSectionProps {
  title: string;
  description?: string;
  badge?: string;
  rows?: { label: string; value: string; meta?: string }[];
  ctaLabel?: string;
  ctaTo?: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Bloc placeholder structuré utilisé dans les sections du dashboard
 * dont l'endpoint backend n'est pas encore branché.
 */
export function PlaceholderSection({
  title,
  description,
  badge = "Bientôt disponible",
  rows,
  ctaLabel,
  ctaTo,
  children,
  className,
}: PlaceholderSectionProps) {
  return (
    <div className={cn("rounded-2xl border bg-card p-6 lg:p-8 shadow-soft", className)}>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
            <Construction className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            {description && <p className="text-sm text-muted-foreground mt-1 max-w-xl">{description}</p>}
          </div>
        </div>
        <span className="inline-flex h-6 items-center rounded-full bg-primary/10 px-3 text-[11px] font-semibold uppercase tracking-wider text-primary">
          {badge}
        </span>
      </div>

      {rows && rows.length > 0 && (
        <div className="mt-6 divide-y rounded-xl border bg-background">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-4 px-4 py-3">
              <div>
                <p className="text-sm font-medium">{r.label}</p>
                {r.meta && <p className="text-xs text-muted-foreground">{r.meta}</p>}
              </div>
              <span className="text-sm font-semibold tabular-nums">{r.value}</span>
            </div>
          ))}
        </div>
      )}

      {children && <div className="mt-6">{children}</div>}

      {ctaLabel && ctaTo && (
        <div className="mt-6">
          <Button variant="brand" size="sm" asChild>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            <Link to={ctaTo as any}>{ctaLabel}</Link>
          </Button>
        </div>
      )}
    </div>
  );
}