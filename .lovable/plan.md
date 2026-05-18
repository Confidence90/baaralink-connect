## BaaraLink — Plateforme web complète

Vu l'ampleur (12 modules, ~40+ pages), je propose de livrer en **3 itérations** plutôt qu'un seul mégabuild (qui serait fragile, lent, et difficile à itérer). Chaque itération est complète, déployable, et reliée.

### Design system (fait dans l'itération 1, réutilisé partout)

Basé sur vos fichiers uploadés (`DESIGN.md` + `design_tokens_baaralink_web.json`) :
- **Couleurs** (oklch dans `src/styles.css`) : primary `#FF7A00`, primary-dark `#994700`, surface `#FFF8F5`, sidebar `#FFF1EA`, success `#2E7D32`, error `#B3261E`
- **Dark mode** complet avec tokens miroir
- **Typo** : Inter (Google Fonts), échelle H1 48 → label 12
- **Radius** : 8px boutons, 12px cartes, 100px pills
- **Composants** : variantes Shadcn custom (`hero`, `ghost-brand`), KPI card, status badge, glassmorphism léger, ombres douces
- **Animations** : fade-in, scale-in, slide, hover-lift (via tw-animate-css)
- **Icônes** : Lucide
- **Note tech** : le projet est **TanStack Start** (pas Next.js) — même résultat React/TS/Tailwind/Shadcn, routing file-based dans `src/routes/`. Framer Motion ajouté.

---

### Itération 1 — Fondations + Vitrine + Auth (cette session)

**Design system complet** + ces pages reliées :

1. **Landing page premium** (`/`)
   - Navbar sticky + mega menu, hero avec double CTA + search bar intelligente, catégories populaires, prestataires vedettes, offres récentes, stats, "Comment ça marche", avantages, témoignages, section ONG, section Mobile App, footer pro
2. **Auth** : `/login`, `/signup` (avec choix type compte : Prestataire / Employeur / ONG / Particulier), `/verify-otp`, `/forgot-password`, `/reset-password` — cartes glassmorphism
3. **Pages support** : `/faq`, `/contact`, `/cgu`, `/privacy`, `/help`, page 404 moderne (déjà custom dans `__root.tsx`, on l'améliore)
4. **Mock data** : noms maliens/africains réalistes (Aïssata Traoré, Moussa Diarra, Fatoumata Coulibaly, ONG Sahel Avenir, etc.) dans `src/lib/mock-data.ts`

### Itération 2 — Dashboards (prochaine demande)
- Layout dashboard partagé (sidebar collapsible, header, breadcrumbs)
- Dashboard **Prestataire** complet (KPIs, revenus, missions, portfolio, calendrier, wallet, avis, charts Recharts)
- Dashboard **Employeur** (offres, candidatures, matching, chat, factures)
- Dashboard **ONG/Institution** (cohortes, bénéficiaires, analytics impact, cartes géo)
- **Recherche** intelligente + filtres + carte + résultats
- **Messagerie** temps réel (UI style WhatsApp Web)

### Itération 3 — Admin + Verticales (prochaine demande)
- Admin panel complet (users, modération, paiements, logs, rôles)
- Formations & certifications (catalogue, lecteur, quiz, certificat)
- Paiements / Wallet (Orange Money, Wave, abonnements, boost)
- Blog emploi (liste + détail)
- Maintenance page

---

### Détails techniques itération 1

**Fichiers créés** :
```
src/styles.css                          (refonte tokens BaaraLink + dark mode)
src/components/layout/Navbar.tsx        (sticky, mega menu, mobile drawer)
src/components/layout/Footer.tsx
src/components/landing/Hero.tsx
src/components/landing/SearchBar.tsx
src/components/landing/Categories.tsx
src/components/landing/FeaturedProviders.tsx
src/components/landing/RecentJobs.tsx
src/components/landing/Stats.tsx
src/components/landing/HowItWorks.tsx
src/components/landing/Benefits.tsx
src/components/landing/Testimonials.tsx
src/components/landing/NgoSection.tsx
src/components/landing/MobileApp.tsx
src/components/auth/AuthLayout.tsx
src/components/auth/AccountTypeCard.tsx
src/components/ui/kpi-card.tsx          (réutilisable dashboards)
src/components/ui/status-badge.tsx
src/lib/mock-data.ts
src/routes/index.tsx                    (landing)
src/routes/login.tsx
src/routes/signup.tsx
src/routes/verify-otp.tsx
src/routes/forgot-password.tsx
src/routes/reset-password.tsx
src/routes/faq.tsx
src/routes/contact.tsx
src/routes/cgu.tsx
src/routes/privacy.tsx
src/routes/help.tsx
src/routes/__root.tsx                   (police Inter + meta SEO FR)
```

**Hors scope itération 1** (pas d'auth backend) :
- Pas de Lovable Cloud activé tant que vous ne le demandez pas — toutes les pages auth sont UI uniquement pour l'instant. Quand vous voudrez la vraie auth + DB, je propose Lovable Cloud (Supabase managé) en itération 2.
- Pas d'images générées dans l'itération 1 — j'utilise des avatars CSS et placeholders SVG stylés pour rester rapide. Images IA si vous le demandez après.

---

**Confirmez "go" et je lance l'itération 1.** Si vous voulez démarrer par les dashboards à la place, ou ajouter Lovable Cloud dès maintenant, dites-le.
