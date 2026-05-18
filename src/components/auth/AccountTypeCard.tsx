import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  icon: LucideIcon;
  title: string;
  desc: string;
  selected: boolean;
  onClick: () => void;
}

export function AccountTypeCard({ icon: Icon, title, desc, selected, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "text-left rounded-xl border p-4 transition-all hover-lift w-full",
        selected ? "border-primary bg-primary/5 shadow-glow" : "bg-card hover:border-primary/50"
      )}
    >
      <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg",
        selected ? "gradient-primary text-white" : "bg-primary/10 text-primary"
      )}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-3 font-semibold text-sm">{title}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
    </button>
  );
}
