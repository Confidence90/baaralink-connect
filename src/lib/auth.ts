/**
 * BaaraLink – Auth Store
 *
 * Gestion des tokens JWT et de l'utilisateur courant.
 * Persistance dans localStorage pour survivre au rechargement.
 *
 * Usage :
 *   import { authStore } from "@/lib/auth";
 *   authStore.setSession(tokenPair);
 *   authStore.getAccessToken();
 *   authStore.clear();
 */

import type { TokenPair, User } from "./api";

const KEYS = {
  ACCESS: "bl_access",
  REFRESH: "bl_refresh",
  USER: "bl_user",
  /** Données temporaires de signup entre les deux étapes d'inscription */
  SIGNUP_CONTEXT: "bl_signup_ctx",
  /** phone_number en attente de vérification OTP */
  PENDING_PHONE: "bl_pending_phone",
  /** Purpose OTP en attente */
  PENDING_PURPOSE: "bl_pending_purpose",
} as const;

export interface SignupContext {
  phone_number: string;
  first_name: string;
  last_name: string;
  role: "client" | "provider" | "admin";
}

/** true uniquement côté navigateur */
const isBrowser = typeof window !== "undefined";

const ls = {
  get: (key: string): string | null => (isBrowser ? localStorage.getItem(key) : null),
  set: (key: string, val: string): void => { if (isBrowser) localStorage.setItem(key, val); },
  del: (key: string): void => { if (isBrowser) localStorage.removeItem(key); },
};

const ss = {
  get: (key: string): string | null => (isBrowser ? sessionStorage.getItem(key) : null),
  set: (key: string, val: string): void => { if (isBrowser) sessionStorage.setItem(key, val); },
  del: (key: string): void => { if (isBrowser) sessionStorage.removeItem(key); },
};

export const authStore = {
  // ── Session ──────────────────────────────────────────────────────────────

  setSession(pair: TokenPair): void {
    ls.set(KEYS.ACCESS,  pair.access);
    ls.set(KEYS.REFRESH, pair.refresh);
    ls.set(KEYS.USER,    JSON.stringify(pair.user));
  },

  getAccessToken(): string | null {
    return ls.get(KEYS.ACCESS);
  },

  getRefreshToken(): string | null {
    return ls.get(KEYS.REFRESH);
  },

  getUser(): User | null {
    const raw = ls.get(KEYS.USER);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  },

  clear(): void {
    ls.del(KEYS.ACCESS);
    ls.del(KEYS.REFRESH);
    ls.del(KEYS.USER);
    this.clearPending();
  },

  // ── Contexte d'inscription (stocké entre étapes 1 et 2) ──────────────────

  saveSignupContext(ctx: SignupContext): void {
    ss.set(KEYS.SIGNUP_CONTEXT, JSON.stringify(ctx));
  },

  getSignupContext(): SignupContext | null {
    const raw = ss.get(KEYS.SIGNUP_CONTEXT);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as SignupContext;
    } catch {
      return null;
    }
  },

  clearSignupContext(): void {
    ss.del(KEYS.SIGNUP_CONTEXT);
  },

  // ── Téléphone + purpose en attente de vérification OTP ───────────────────

  savePending(phone: string, purpose: "register" | "login"): void {
    ss.set(KEYS.PENDING_PHONE,   phone);
    ss.set(KEYS.PENDING_PURPOSE, purpose);
  },

  getPending(): { phone: string; purpose: "register" | "login" } | null {
    const phone   = ss.get(KEYS.PENDING_PHONE);
    const purpose = ss.get(KEYS.PENDING_PURPOSE) as "register" | "login" | null;
    if (!phone || !purpose) return null;
    return { phone, purpose };
  },

  clearPending(): void {
    ss.del(KEYS.PENDING_PHONE);
    ss.del(KEYS.PENDING_PURPOSE);
    ss.del(KEYS.SIGNUP_CONTEXT);
  },
};

// ─── Hook React minimal (sans bibliothèque externe) ───────────────────────────
// Si tu veux Zustand / Jotai plus tard, adapte ce store.

import { useState, useEffect, useCallback } from "react";

export function useAuth() {
  const [user, setUser] = useState<User | null>(authStore.getUser);
  const [loading, setLoading] = useState(false);

  // Sync avec localStorage si changement dans un autre onglet
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === "bl_user") {
        setUser(authStore.getUser());
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const signOut = useCallback(async () => {
    const { logout } = await import("./api");
    const refresh = authStore.getRefreshToken();
    const access = authStore.getAccessToken();
    if (refresh && access) {
      try {
        await logout(refresh, access);
      } catch {
        // Ignore les erreurs réseau au logout
      }
    }
    authStore.clear();
    setUser(null);
  }, []);

  return {
    user,
    loading,
    setLoading,
    setUser,
    isAuthenticated: !!user,
    signOut,
  };
}