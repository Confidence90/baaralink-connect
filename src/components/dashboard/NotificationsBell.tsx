/**
 * NotificationsBell — notifications in-app (GET /api/v1/notifications/)
 *
 * Les notifications sont créées côté Django par la tâche Celery
 * send_notification_task (nouvelle candidature, candidature acceptée/refusée,
 * mission terminée…). Rafraîchies à l'ouverture et toutes les 60 s.
 */
import { useEffect, useState } from "react";
import { Bell, CheckCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  fetchNotifications, markAllNotificationsRead, markNotificationRead,
  type AppNotification,
} from "@/lib/api";
import { authStore } from "@/lib/auth";
import { useFetch } from "@/lib/hooks";
import { timeAgo } from "@/lib/format";
import { cn } from "@/lib/utils";

const POLL_MS = 60_000;

export function NotificationsBell() {
  const token = authStore.getAccessToken() ?? "";
  const { data, loading, refetch } = useFetch(
    () => (token ? fetchNotifications(token) : Promise.resolve(null)),
    [token],
  );
  const [open, setOpen] = useState(false);
  // Lecture locale optimiste, en attendant le prochain refetch
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!token) return;
    const id = window.setInterval(refetch, POLL_MS);
    return () => window.clearInterval(id);
  }, [token, refetch]);

  const items: AppNotification[] = data?.results ?? [];
  const isRead = (n: AppNotification) => n.is_read || readIds.has(n.id);
  const unread = items.filter((n) => !isRead(n)).length;

  async function readOne(n: AppNotification) {
    if (isRead(n)) return;
    setReadIds((s) => new Set(s).add(n.id));
    try { await markNotificationRead(n.id, token); } catch { /* sans gravité */ }
  }

  async function readAll() {
    setReadIds(new Set(items.map((n) => n.id)));
    try { await markAllNotificationsRead(token); refetch(); } catch { /* sans gravité */ }
  }

  if (!token) return null;

  return (
    <Popover open={open} onOpenChange={(o) => { setOpen(o); if (o) refetch(); }}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost" size="icon" className="relative"
          aria-label={unread > 0 ? `Notifications (${unread} non lues)` : "Notifications"}
        >
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 rounded-full bg-primary text-[10px] font-semibold leading-4 text-primary-foreground">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(22rem,calc(100vw-2rem))] p-0">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <p className="font-semibold text-sm">Notifications</p>
          {unread > 0 && (
            <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={readAll}>
              <CheckCheck className="h-3.5 w-3.5" /> Tout marquer lu
            </Button>
          )}
        </div>
        <div className="max-h-96 overflow-y-auto">
          {loading && !data ? (
            <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin mr-2" /> Chargement…
            </div>
          ) : items.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">Aucune notification.</p>
          ) : (
            <ul className="divide-y">
              {items.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => readOne(n)}
                    className={cn(
                      "w-full text-left px-4 py-3 flex gap-3 hover:bg-muted/50 transition-colors",
                      !isRead(n) && "bg-primary/5",
                    )}
                  >
                    <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", isRead(n) ? "bg-transparent" : "bg-primary")} />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{n.title}</span>
                      <span className="block text-xs text-muted-foreground mt-0.5">{n.body}</span>
                      <span className="block text-[11px] text-muted-foreground mt-1">{timeAgo(n.created_at)}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
