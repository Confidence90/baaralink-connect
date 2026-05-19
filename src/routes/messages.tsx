import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search, Send, Paperclip, Smile, Phone, Video, MoreVertical,
  CheckCheck, ArrowLeft, Image as ImageIcon, Mic,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { conversations, messages as initialMessages } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/messages")({
  head: () => ({ meta: [
    { title: "Messagerie — BaaraLink" },
    { name: "description", content: "Échangez en temps réel avec vos clients, prestataires et partenaires." },
  ]}),
  component: MessagesPage,
});

function MessagesPage() {
  const [activeId, setActiveId] = useState(conversations[0].id);
  const [draft, setDraft] = useState("");
  const [allMessages, setAllMessages] = useState(initialMessages);
  const active = conversations.find((c) => c.id === activeId)!;

  function send() {
    if (!draft.trim()) return;
    setAllMessages((m) => [...m, { id: `n${m.length}`, from: "me", text: draft, time: "maintenant" }]);
    setDraft("");
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="h-14 shrink-0 border-b flex items-center px-4 lg:px-6 gap-4 bg-background/80 backdrop-blur-xl">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary text-white font-bold text-sm">B</div>
          <span className="font-bold tracking-tight hidden sm:inline">BaaraLink</span>
        </Link>
        <span className="text-sm text-muted-foreground hidden md:inline">/ Messagerie</span>
        <div className="flex-1" />
        <Button variant="ghost" size="sm" asChild><Link to="/dashboard/provider">Tableau de bord</Link></Button>
      </header>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-[340px_1fr] min-h-0">
        <aside className="border-r flex flex-col min-h-0 bg-sidebar/40">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher une conversation…" className="pl-9 h-9 bg-background" />
            </div>
          </div>
          <ul className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <li key={c.id}>
                <button onClick={() => setActiveId(c.id)} className={cn(
                  "w-full text-left flex items-center gap-3 px-4 py-3 border-b border-border/60 transition-colors",
                  activeId === c.id ? "bg-primary/8" : "hover:bg-accent/40"
                )}>
                  <div className="relative shrink-0">
                    <div className={cn("flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold", c.color)}>{c.avatar}</div>
                    {c.online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-success border-2 border-background" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold truncate">{c.name}</p>
                      <span className="text-[10px] text-muted-foreground shrink-0">{c.time}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <p className="text-xs text-muted-foreground truncate">{c.last}</p>
                      {c.unread > 0 && <span className="rounded-full bg-primary text-primary-foreground text-[10px] font-bold h-5 min-w-5 px-1.5 flex items-center justify-center shrink-0">{c.unread}</span>}
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="flex flex-col min-h-0 bg-surface-container">
          <div className="h-16 border-b bg-background flex items-center gap-3 px-4 lg:px-6">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setActiveId("")}><ArrowLeft className="h-4 w-4" /></Button>
            <div className="relative">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold", active.color)}>{active.avatar}</div>
              {active.online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-success border-2 border-background" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{active.name}</p>
              <p className="text-xs text-muted-foreground">{active.online ? "En ligne · Vu à l'instant" : "Vu il y a 1h"}</p>
            </div>
            <Button variant="ghost" size="icon"><Phone className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"><Video className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-3">
            <div className="flex justify-center">
              <span className="rounded-full bg-card border px-3 py-1 text-[11px] text-muted-foreground shadow-soft">Aujourd'hui</span>
            </div>
            {allMessages.map((m) => {
              const mine = m.from === "me";
              return (
                <div key={m.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-soft",
                    mine ? "gradient-primary text-primary-foreground rounded-br-md" : "bg-card border rounded-bl-md"
                  )}>
                    <p className="whitespace-pre-wrap">{m.text}</p>
                    <div className={cn("flex items-center gap-1 justify-end mt-1 text-[10px]", mine ? "text-white/80" : "text-muted-foreground")}>
                      <span>{m.time}</span>
                      {mine && <CheckCheck className="h-3 w-3" />}
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md bg-card border px-4 py-3 shadow-soft flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>

          <div className="border-t bg-background p-3 lg:p-4">
            <div className="flex items-end gap-2 rounded-2xl border bg-card p-2 shadow-soft focus-within:ring-2 focus-within:ring-ring">
              <Button variant="ghost" size="icon"><Paperclip className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="hidden sm:inline-flex"><ImageIcon className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="hidden sm:inline-flex"><Smile className="h-4 w-4" /></Button>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                placeholder="Écrivez un message…"
                rows={1}
                className="flex-1 resize-none bg-transparent border-0 outline-none text-sm py-2 max-h-32"
              />
              {draft.trim() ? (
                <Button variant="hero" size="icon" onClick={send} aria-label="Envoyer"><Send className="h-4 w-4" /></Button>
              ) : (
                <Button variant="ghost" size="icon" aria-label="Vocal"><Mic className="h-4 w-4" /></Button>
              )}
            </div>
            <p className="text-[10px] text-muted-foreground mt-2 text-center">Messages chiffrés · BaaraLink ne lit jamais vos conversations.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
