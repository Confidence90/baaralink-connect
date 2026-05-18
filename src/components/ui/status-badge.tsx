import { cn } from "@/lib/utils";

type Status = "success" | "pending" | "error" | "info" | "neutral";

const styles: Record<Status, string> = {
  success: "bg-success/10 text-success",
  pending: "bg-warning/15 text-warning-foreground",
  error: "bg-destructive/10 text-destructive",
  info: "bg-primary/10 text-primary",
  neutral: "bg-muted text-muted-foreground",
};

export function StatusBadge({ status, children, className }: { status: Status; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", styles[status], className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", {
        "bg-success": status === "success",
        "bg-warning-foreground": status === "pending",
        "bg-destructive": status === "error",
        "bg-primary": status === "info",
        "bg-muted-foreground": status === "neutral",
      })} />
      {children}
    </span>
  );
}
