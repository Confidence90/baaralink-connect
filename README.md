# BaaraLink Connect — Frontend Web

> Plateforme de mise en relation entre prestataires, employeurs et ONG au Mali et en Afrique de l'Ouest.

[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript)](https://www.typescriptlang.org)
[![TanStack Router](https://img.shields.io/badge/TanStack_Router-1.16-ff4154)](https://tanstack.com/router)
[![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss)](https://tailwindcss.com)

---

## Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Stack technique](#stack-technique)
- [Architecture du projet](#architecture-du-projet)
- [Prérequis](#prérequis)
- [Installation & démarrage](#installation--démarrage)
- [Variables d'environnement](#variables-denvironnement)
- [Connexion au backend Django](#connexion-au-backend-django)
- [Authentification](#authentification)
- [Routes & pages](#routes--pages)
- [Composants principaux](#composants-principaux)
- [Bibliothèque API (`src/lib/api.ts`)](#bibliothèque-api-srclibapits)
- [Gestion de l'état auth (`src/lib/auth.ts`)](#gestion-de-létat-auth-srclibauthts)
- [Utilitaires (`src/lib/format.ts`, `hooks.ts`)](#utilitaires)
- [Couverture API actuelle](#couverture-api-actuelle)
- [Ce qui reste à connecter](#ce-qui-reste-à-connecter)
- [Scripts disponibles](#scripts-disponibles)
- [Conventions de code](#conventions-de-code)

---

## Vue d'ensemble

BaaraLink Connect est le frontend web de BaaraLink. Il consomme l'API REST Django (DRF) du backend pour proposer :

- Un **flow d'inscription / connexion par OTP** (pas de mot de passe, juste un numéro de téléphone)
- Une **page de recherche** avec filtres prestataires + onglet missions ouvertes
- Un **dashboard prestataire** avec missions assignées, revenus et wallet
- Un **dashboard employeur** avec gestion des offres et candidatures
- Un **formulaire de profil** prestataire (catégories, compétences, tarifs, disponibilité)
- Des **modales métier** : création d'offre, candidature à une mission

---

## Stack technique

| Couche | Technologie |
|---|---|
| Framework UI | React 19 + TypeScript 5.8 |
| Routing & SSR | TanStack Router v1 + TanStack Start |
| Build tool | Vite 7 |
| Styles | Tailwind CSS 4 |
| Composants UI | shadcn/ui (Radix UI) |
| Graphiques | Recharts 2 |
| Icônes | Lucide React |
| Requêtes | Fetch natif (pas de React Query côté données métier) |
| Formulaires | Natif React (useState) |
| Auth | JWT localStorage + refresh automatique |

---

## Architecture du projet

```
baaralink-connect/
├── src/
│   ├── routes/                    # Pages (file-based routing TanStack)
│   │   ├── __root.tsx             # Layout racine, providers globaux
│   │   ├── index.tsx              # Landing page
│   │   ├── login.tsx              # Connexion par téléphone → OTP
│   │   ├── signup.tsx             # Inscription 2 étapes
│   │   ├── verify-otp.tsx         # Vérification OTP (register + login)
│   │   ├── search.tsx             # Recherche prestataires + missions
│   │   ├── profile.provider.tsx   # Édition profil prestataire
│   │   ├── dashboard.provider.tsx # Dashboard prestataire
│   │   ├── dashboard.employer.tsx # Dashboard employeur
│   │   ├── dashboard.ngo.tsx      # Dashboard ONG
│   │   └── messages.tsx           # Messagerie (UI seulement)
│   │
│   ├── components/
│   │   ├── auth/
│   │   │   ├── AuthLayout.tsx     # Layout centré pour les pages auth
│   │   │   └── AccountTypeCard.tsx
│   │   ├── dashboard/
│   │   │   ├── DashboardShell.tsx # Layout dashboard (header + sidebar + contenu)
│   │   │   └── DashboardSidebar.tsx # Sidebar avec nav + profil user + logout
│   │   ├── jobs/
│   │   │   ├── JobCreateModal.tsx # Dialog création d'offre (employer)
│   │   │   └── ApplyModal.tsx     # Dialog candidature (provider)
│   │   ├── landing/               # Sections de la page d'accueil
│   │   │   ├── Hero.tsx
│   │   │   ├── RecentJobs.tsx     # Offres récentes (API live)
│   │   │   ├── FeaturedProviders.tsx # Prestataires vedette (API live)
│   │   │   ├── Categories.tsx
│   │   │   └── ...
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # Navbar responsive (état connecté/déconnecté)
│   │   │   └── Footer.tsx
│   │   └── ui/                    # shadcn/ui components
│   │
│   └── lib/
│       ├── api.ts                 # Client HTTP + tous les appels backend
│       ├── auth.ts                # Store JWT (localStorage) + hook useAuth
│       ├── format.ts              # Formatters FCFA, timeAgo, initiales...
│       ├── hooks.ts               # Hook useFetch<T> générique
│       ├── utils.ts               # cn() + helpers
│       └── dashboard-data.ts      # Données mock pour les graphiques (wallet, revenus)
│
├── .env.local                     # Variables locales (non commitées)
├── .env.example                   # Template des variables d'environnement
└── vite.config.ts
```

---

## Prérequis

- **Node.js** ≥ 20
- **npm** ≥ 10 (ou pnpm / yarn)
- Le **backend Django** en cours d'exécution (voir dépôt `baaralink-api`)

---

## Installation & démarrage

```bash
# 1. Cloner et installer les dépendances
git clone <url-du-repo>
cd baaralink-connect
npm install

# 2. Configurer l'environnement
cp .env.example .env.local
# Éditer .env.local et renseigner VITE_API_URL

# 3. Lancer le serveur de développement
npm run dev
# → http://localhost:5173
```

---

## Variables d'environnement

| Variable | Description | Exemple |
|---|---|---|
| `VITE_API_URL` | URL de base du backend Django (sans slash final) | `http://localhost:8000` |

Pour Android Emulator, utiliser `http://10.0.2.2:8000` à la place de `localhost`.

```bash
# .env.local
VITE_API_URL=http://localhost:8000
```

---

## Connexion au backend Django

### CORS (obligatoire)

Le backend Django doit autoriser les requêtes depuis le frontend. Ajouter dans `settings.py` :

```python
INSTALLED_APPS = [
    ...
    "corsheaders",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",  # En premier
    ...
]

# Développement local
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:8080",
]

# Ou (dev seulement, ne pas utiliser en prod)
CORS_ALLOW_ALL_ORIGINS = True
```

### Vérifier que l'API tourne

```bash
curl http://localhost:8000/api/health/
# → {"status": "ok", "service": "BaaraLink API"}
```

---

## Authentification

BaaraLink utilise une authentification **par OTP (One-Time Password)** via SMS, pas de mot de passe.

### Flow inscription

```
1. POST /api/v1/auth/register/
   { phone_number, first_name, last_name, role }
   → SMS OTP envoyé

2. POST /api/v1/auth/register/verify/
   { phone_number, code, purpose: "register" }
   → { access, refresh, user }
```

### Flow connexion

```
1. POST /api/v1/auth/login/
   { phone_number }
   → SMS OTP envoyé

2. POST /api/v1/auth/login/verify/
   { phone_number, code, purpose: "login" }
   → { access, refresh, user }
```

### Refresh automatique

Le client HTTP (`src/lib/api.ts`) intègre un intercepteur JWT qui :
- Détecte les réponses `401`
- Appelle automatiquement `POST /auth/token/refresh/`
- Rejoue la requête originale avec le nouveau token
- Utilise un verrou (`_refreshPromise`) pour éviter les refreshs parallèles
- Redirige vers `/login` si le refresh échoue

### Stockage

| Clé | Storage | Contenu |
|---|---|---|
| `bl_access` | `localStorage` | Access token JWT |
| `bl_refresh` | `localStorage` | Refresh token JWT |
| `bl_user` | `localStorage` | Objet `User` sérialisé |
| `bl_pending_phone` | `sessionStorage` | Téléphone en attente OTP |
| `bl_pending_purpose` | `sessionStorage` | `"register"` ou `"login"` |
| `bl_signup_ctx` | `sessionStorage` | Contexte inscription (nom, rôle…) |

---

## Routes & pages

| Route | Fichier | Description | Auth |
|---|---|---|---|
| `/` | `index.tsx` | Landing page | Public |
| `/login` | `login.tsx` | Connexion par téléphone | Public |
| `/signup` | `signup.tsx` | Inscription 2 étapes | Public |
| `/verify-otp` | `verify-otp.tsx` | Vérification OTP | Public |
| `/search` | `search.tsx` | Recherche prestataires + missions | Public |
| `/dashboard/provider` | `dashboard.provider.tsx` | Dashboard prestataire | Prestataire |
| `/dashboard/employer` | `dashboard.employer.tsx` | Dashboard employeur | Client |
| `/dashboard/ngo` | `dashboard.ngo.tsx` | Dashboard ONG | Client |
| `/profile/provider` | `profile.provider.tsx` | Édition profil prestataire | Prestataire |
| `/messages` | `messages.tsx` | Messagerie | Connecté |

---

## Composants principaux

### `DashboardSidebar`

Navigation latérale des espaces connectés. Lit l'utilisateur depuis `authStore.getUser()` pour afficher le nom et les initiales. Le bouton "Déconnexion" appelle `signOut()` qui blackliste le refresh token côté Django.

### `JobCreateModal`

Dialog de création d'offre pour les employeurs. Charge les catégories depuis `/profiles/categories/`, expose tous les champs du `JobCreateSerializer` Django. Après succès, déclenche `refetchJobs()`.

### `ApplyModal`

Dialog de candidature pour les prestataires. Affiche un récapitulatif de la mission (type, ville, budget), puis les champs `cover_letter`, `proposed_price`, `available_date`. Affiche un état de succès inline après envoi.

### `Navbar`

Responsive (mobile + desktop). Deux états distincts :
- **Non connecté** : "Connexion" + "Inscription"
- **Connecté** : avatar avec initiales, "Mon espace" vers le bon dashboard selon le rôle, bouton déconnexion

---

## Bibliothèque API (`src/lib/api.ts`)

Toutes les fonctions d'appel backend sont centralisées ici. Aucune dépendance externe (fetch natif).

### Auth

```typescript
registerRequest({ phone_number, first_name, last_name, role })
registerVerify({ phone_number, code, purpose })
loginRequest({ phone_number })
loginVerify({ phone_number, code, purpose })
refreshToken(refresh)
logout(refresh, accessToken)
getMe(accessToken)
```

### Jobs

```typescript
fetchJobs(filters?)            // GET /jobs/ — liste paginée
fetchMyJobs(token)             // GET /jobs/my-jobs/ — offres du client connecté
fetchAssignedJobs(token)       // GET /jobs/assigned/ — missions du prestataire
fetchJob(id, token?)           // GET /jobs/{id}/
createJob(data, token)         // POST /jobs/
applyToJob(jobId, data, token) // POST /jobs/{id}/apply/
acceptApplication(jobId, appId, token) // PATCH /jobs/{id}/applications/{appId}/accept/
rejectApplication(jobId, appId, token) // PATCH /jobs/{id}/applications/{appId}/reject/
completeJob(jobId, token)      // PATCH /jobs/{id}/complete/
cancelJob(jobId, token)        // PATCH /jobs/{id}/cancel/
```

### Profiles

```typescript
fetchProfiles(filters?)          // GET /profiles/ — liste prestataires
fetchMyProfile(token)            // GET /profiles/me/
updateMyProfile(data, token)     // PATCH /profiles/me/
fetchCategories()                // GET /profiles/categories/
```

### Filtres disponibles pour `fetchJobs`

```typescript
interface JobFilters {
  status?: "draft" | "open" | "in_progress" | "completed" | "cancelled" | "disputed";
  city?: string;
  category?: string;
  job_type?: "mission" | "full_time" | "part_time" | "contract" | "freelance" | "internship";
  budget_min?: number;
  budget_max?: number;
  search?: string;
  ordering?: string;  // Ex: "-created_at", "budget_min"
  page?: number;
  page_size?: number;
}
```

### Filtres disponibles pour `fetchProfiles`

```typescript
interface ProfileFilters {
  city?: string;
  category?: string;
  availability?: "available" | "busy" | "unavailable";
  min_rating?: number;
  min_hourly_rate?: number;
  max_hourly_rate?: number;
  is_verified?: boolean;
  is_certified?: boolean;
  experience_level?: "beginner" | "intermediate" | "experienced" | "expert";
  search?: string;
  lat?: number;        // Géolocalisation
  lng?: number;
  radius_km?: number;
  page?: number;
  page_size?: number;
}
```

---

## Gestion de l'état auth (`src/lib/auth.ts`)

```typescript
import { authStore, useAuth } from "@/lib/auth";

// Dans un composant React
const { user, isAuthenticated, signOut } = useAuth();

// En dehors de React (sidebar, api interceptor…)
const token = authStore.getAccessToken();
const user  = authStore.getUser();
authStore.setSession(tokenPair);
authStore.clear();
```

> Tous les accès `localStorage` / `sessionStorage` sont wrappés avec `typeof window !== "undefined"` pour la compatibilité SSR (TanStack Start).

---

## Utilitaires

### `src/lib/format.ts`

```typescript
formatFCFA(85000)                    // → "85 000 FCFA"
formatBudget(25000, 75000)           // → "25 000 – 75 000 FCFA"
formatHourlyRate(3000)               // → "3 000 FCFA/h"
timeAgo("2025-06-20T10:00:00Z")     // → "Il y a 4 j"
getInitials("Aïssata Traoré")        // → "AT"
jobTypeLabel("full_time")            // → "CDI"
avatarColor(3)                       // → "bg-purple-500/15 text-purple-700"
```

### `src/lib/hooks.ts`

```typescript
// Hook générique avec gestion loading / error / refetch
const { data, loading, error, refetch } = useFetch(
  () => fetchProfiles({ page_size: 6 }),
  [dependency1, dependency2],  // Re-fetch si ces valeurs changent
);
```

---

## Couverture API actuelle

| Fonctionnalité | Endpoint Django | Statut |
|---|---|---|
| Inscription (OTP) | `POST /auth/register/` + `/verify/` | ✅ Connecté |
| Connexion (OTP) | `POST /auth/login/` + `/verify/` | ✅ Connecté |
| Refresh JWT auto | `POST /auth/token/refresh/` | ✅ Intercepteur actif |
| Déconnexion | `POST /auth/logout/` | ✅ Connecté |
| Profil connecté | `GET /auth/me/` | ✅ Connecté |
| Recherche prestataires | `GET /profiles/` | ✅ Connecté + filtres |
| Recherche missions | `GET /jobs/?status=open` | ✅ Connecté |
| Dashboard prestataire | `GET /jobs/assigned/` + `/profiles/me/` | ✅ Connecté |
| Dashboard employeur | `GET /jobs/my-jobs/` | ✅ Connecté |
| Créer une offre | `POST /jobs/` | ✅ Connecté (modale) |
| Postuler | `POST /jobs/{id}/apply/` | ✅ Connecté (modale) |
| Éditer profil | `PATCH /profiles/me/` | ✅ Connecté |
| Catégories | `GET /profiles/categories/` | ✅ Connecté |
| Landing — offres récentes | `GET /jobs/?status=open` | ✅ Connecté |
| Landing — prestataires vedette | `GET /profiles/?ordering=-avg_rating` | ✅ Connecté |
| Accepter / refuser une candidature | `PATCH /jobs/{id}/applications/{appId}/accept\|reject/` | ✅ Connecté (`/dashboard/employer/applications`) |
| Terminer / annuler une mission | `PATCH /jobs/{id}/complete/` · `/cancel/` | ✅ Connecté (côté employeur — action réservée au client par Django) |
| Avis reçus | `GET /reviews/?reviewee=<user.id>` | ✅ Connecté (dashboard + `/dashboard/provider/reviews`) |
| Wallet / transactions | `GET /payments/` | ✅ Connecté (solde estimé depuis l'historique) |
| Portfolio | `POST /profiles/me/portfolio/` (multipart) | ✅ Connecté (`/dashboard/provider/portfolio`) |
| Notifications in-app | `GET /notifications/` · `PATCH /{id}/read/` · `/read-all/` | ✅ Connecté (cloche du dashboard, polling 60 s) |

---

## Ce qui reste à connecter

### Côté backend (aucun endpoint pour l'instant)

- **Messagerie** — la page `/messages` reste une maquette : le backend n'a pas de modèle de conversation. Les notifications in-app sont, elles, branchées.
- **Statistiques** — les graphiques du dashboard prestataire (revenus, répartition par catégorie) utilisent `src/lib/dashboard-data.ts`.
- **Solde du wallet / retraits** — pas d'endpoint de solde ni de retrait ; le solde affiché est calculé depuis `GET /payments/`.

### Côté frontend

- **Laisser un avis** — `createReview()` est disponible dans `api.ts`, l'UI reste à faire (après `complete`).
- **Carte géolocalisée** — intégration Mapbox avec `lat/lng` des profils
- **Notifications push** — `POST /auth/fcm-token/` — déjà dans l'API, à brancher côté Firebase
- **Upload avatar** — `PATCH /profiles/me/` avec `FormData` + `avatar` (le client HTTP gère désormais `FormData`)

---

## Scripts disponibles

```bash
npm run dev        # Serveur de développement (http://localhost:5173)
npm run build      # Build de production
npm run build:dev  # Build en mode développement
npm run preview    # Preview du build de production
npm run lint       # ESLint
npm run format     # Prettier
```

---

## Conventions de code

### Appels API

Toujours passer par `src/lib/api.ts`. Ne jamais appeler `fetch()` directement dans un composant.

```typescript
// ✅ Correct
import { fetchJobs } from "@/lib/api";
const { data } = useFetch(() => fetchJobs({ status: "open" }));

// ❌ À éviter
const res = await fetch("/api/v1/jobs/");
```

### Accès au token

```typescript
// ✅ Dans un composant (réactif)
const { user } = useAuth();

// ✅ En dehors de React (callback, intercepteur)
const token = authStore.getAccessToken();
```

### Formatage des données

Toujours utiliser `src/lib/format.ts` pour les montants FCFA, les dates relatives et les labels.

```typescript
// ✅
import { formatBudget, timeAgo } from "@/lib/format";
<p>{formatBudget(job.budget_min, job.budget_max)}</p>

// ❌
<p>{job.budget_min} FCFA</p>
```

### Nouveaux écrans

1. Créer le fichier dans `src/routes/` avec la convention `segment.sous-segment.tsx`
2. Déclarer `export const Route = createFileRoute("/chemin")({...})`
3. TanStack Router détecte automatiquement la route au prochain démarrage

---

## Équipe

| Rôle | Responsabilité |
|---|---|
| PM + Backend | Architecture API, Django DRF, gestion projet |
| Backend / Tests | Modèles, serializers, tests unitaires |
| Flutter | Application mobile (repo séparé) |
| QA | Recette fonctionnelle, tests end-to-end |

---

*BaaraLink — Le talent du Sahel à portée de clic 🇲🇱*
