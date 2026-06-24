import { Bell, Search, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { DashboardSidebar } from "./DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Role = "provider" | "employer" | "ngo";

interface DashboardShellProps {
  role: Role;
  title: string;
  subtitle?: string;
  cta?: { label: string; to?: string; onClick?: () => void };
  children: React.ReactNode;
}

export function DashboardShell({ role, title, subtitle, cta, children }: DashboardShellProps) {
  return (
    <div className="min-h-screen flex bg-surface-container">
      <DashboardSidebar role={role} />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 shrink-0 border-b bg-background/80 backdrop-blur-xl sticky top-0 z-30">
          <div className="flex h-full items-center gap-4 px-6">
            <div className="hidden md:flex relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher missions, talents, projets…" className="pl-9 h-9" />
            </div>
            <div className="flex-1 md:hidden" />
            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary animate-pulse-ring" />
            </Button>
            <Button variant="ghost" size="sm" asChild><Link to="/messages">Messages</Link></Button>
            {cta && (
              cta.onClick ? (
                <Button variant="hero" size="sm" onClick={cta.onClick}>
                  <Plus className="h-4 w-4" />{cta.label}
                </Button>
              ) : (
                <Button variant="hero" size="sm" asChild>
                  <Link to={cta.to as string}><Plus className="h-4 w-4" />{cta.label}</Link>
                </Button>
              )
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="px-6 lg:px-10 py-8 space-y-8 max-w-[1400px]">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">{title}</h1>
              {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
