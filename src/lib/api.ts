/**
 * BaaraLink – API Client
 * Connecte le frontend React au backend Django REST Framework.
 *
 * Base URL : variable d'env VITE_API_URL (défaut : http://localhost:8000)
 * Auth : JWT Bearer token stocké dans localStorage via auth.ts
 */

const BASE_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:8000").replace(/\/$/, "");

// ─── Types ────────────────────────────────────────────────────────────────────

export type UserRole = "client" | "provider" | "admin";

export interface User {
  id: string;
  phone_number: string;
  email: string | null;
  first_name: string;
  last_name: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
  phone_verified: boolean;
  date_joined: string;
  last_seen: string | null;
  language: string;
  fcm_token: string | null;
}

export interface TokenPair {
  access: string;
  refresh: string;
  user: User;
}

export type OtpPurpose = "register" | "login" | "reset_pin" | "verify_change";

// ─── Erreur API ───────────────────────────────────────────────────────────────

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly detail: string,
    public readonly raw: unknown = null,
  ) {
    super(detail);
    this.name = "ApiError";
  }
}

// ─── Requête générique + intercepteur JWT ─────────────────────────────────────

/**
 * Verrou pour éviter plusieurs refreshs simultanés.
 * Si une requête est déjà en train de rafraîchir le token,
 * les autres attendent sa résolution.
 */
let _refreshPromise: Promise<string | null> | null = null;

async function _doRefresh(): Promise<string | null> {
  // Import dynamique pour éviter la dépendance circulaire auth <> api
  const { authStore } = await import("./auth");
  const refresh = authStore.getRefreshToken();
  if (!refresh) return null;
  try {
    const res = await fetch(`${BASE_URL}/api/v1/auth/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
    if (!res.ok) {
      authStore.clear();
      if (typeof window !== "undefined") window.location.href = "/login";
      return null;
    }
    const { access } = (await res.json()) as { access: string };
    localStorage.setItem("bl_access", access);
    return access;
  } catch {
    return null;
  }
}

async function _getValidToken(token?: string): Promise<string | undefined> {
  if (token) return token;
  if (typeof window === "undefined") return undefined;
  return localStorage.getItem("bl_access") ?? undefined;
}

async function _rawFetch(
  method: string,
  path: string,
  body: unknown,
  token: string | undefined,
): Promise<Response> {
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  // Pour un FormData, le navigateur pose lui-même le Content-Type multipart + boundary.
  const headers: Record<string, string> = isForm ? {} : { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : isForm ? (body as FormData) : JSON.stringify(body),
  });
}

async function _parseResponse<T>(res: Response): Promise<T> {
  if (res.status === 204) return undefined as T;
  let data: unknown;
  try { data = await res.json(); }
  catch { throw new ApiError(res.status, "Reponse invalide du serveur"); }
  if (!res.ok) throw new ApiError(res.status, extractErrorMessage(data), data);
  return data as T;
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  token?: string,
): Promise<T> {
  const accessToken = await _getValidToken(token);
  const res = await _rawFetch(method, path, body, accessToken);

  // Pas de 401 -> reponse normale
  if (res.status !== 401) return _parseResponse<T>(res);

  // 401 sur les endpoints d'auth -> ne pas tenter le refresh
  if (path.includes("/auth/")) return _parseResponse<T>(res);

  // Un seul refresh a la fois
  if (!_refreshPromise) {
    _refreshPromise = _doRefresh().finally(() => { _refreshPromise = null; });
  }
  const newToken = await _refreshPromise;

  if (!newToken) {
    throw new ApiError(401, "Session expiree. Veuillez vous reconnecter.");
  }

  // Rejoue la requete avec le nouveau token
  const retried = await _rawFetch(method, path, body, newToken);
  return _parseResponse<T>(retried);
}

/** Extrait un message lisible depuis une erreur DRF. */
function extractErrorMessage(data: unknown): string {
  if (!data || typeof data !== "object") return "Une erreur est survenue.";
  const d = data as Record<string, unknown>;
  if (typeof d.detail === "string") return d.detail;
  // Champs de validation → premier message
  for (const key of Object.keys(d)) {
    const val = d[key];
    if (Array.isArray(val) && typeof val[0] === "string") return val[0];
    if (typeof val === "string") return val;
  }
  return "Une erreur est survenue.";
}

// ─── Auth API ─────────────────────────────────────────────────────────────────

const AUTH = "/api/v1/auth";

/**
 * Étape 1 inscription : envoie OTP au téléphone.
 * Stocke temporairement first_name, last_name, role dans sessionStorage
 * pour les réutiliser lors de la vérification.
 */
export async function registerRequest(payload: {
  phone_number: string;
  first_name: string;
  last_name: string;
  role: UserRole;
}): Promise<{ message: string }> {
  return request("POST", `${AUTH}/register/`, payload);
}

/**
 * Étape 2 inscription : vérifie OTP → renvoie JWT + user.
 */
export async function registerVerify(payload: {
  phone_number: string;
  code: string;
  purpose: OtpPurpose;
}): Promise<TokenPair> {
  return request("POST", `${AUTH}/register/verify/`, payload);
}

/**
 * Étape 1 connexion : envoie OTP au téléphone existant.
 */
export async function loginRequest(payload: {
  phone_number: string;
}): Promise<{ message: string }> {
  return request("POST", `${AUTH}/login/`, payload);
}

/**
 * Étape 2 connexion : vérifie OTP → renvoie JWT + user.
 */
export async function loginVerify(payload: {
  phone_number: string;
  code: string;
  purpose: OtpPurpose;
}): Promise<TokenPair> {
  return request("POST", `${AUTH}/login/verify/`, payload);
}

/**
 * Rafraîchit l'access token avec le refresh token.
 */
export async function refreshToken(refresh: string): Promise<{ access: string }> {
  return request("POST", `${AUTH}/token/refresh/`, { refresh });
}

/**
 * Déconnexion (blacklist du refresh token côté serveur).
 */
export async function logout(refresh: string, accessToken: string): Promise<void> {
  return request("POST", `${AUTH}/logout/`, { refresh }, accessToken);
}

/**
 * Profil de l'utilisateur connecté.
 */
export async function getMe(accessToken: string): Promise<User> {
  return request("GET", `${AUTH}/me/`, undefined, accessToken);
}

/**
 * Met à jour le FCM token (notifications push).
 */
export async function updateFcmToken(
  fcmToken: string,
  accessToken: string,
): Promise<void> {
  return request("POST", `${AUTH}/fcm-token/`, { fcm_token: fcmToken }, accessToken);
}

// ─── Types Jobs ───────────────────────────────────────────────────────────────

export type JobType = "mission" | "full_time" | "part_time" | "contract" | "freelance" | "internship";
export type JobStatus = "draft" | "open" | "in_progress" | "completed" | "cancelled" | "disputed";
export type UrgencyLevel = "low" | "medium" | "high";
export type ApplicationStatus = "pending" | "accepted" | "rejected" | "withdrawn";

export interface JobListItem {
  id: string;
  title: string;
  job_type: JobType;
  status: JobStatus;
  urgency: UrgencyLevel;
  city: string;
  district: string;
  budget_min: number | null;
  budget_max: number | null;
  category_name: string | null;
  category_icon: string | null;
  client_name: string;
  applications_count: number;
  start_date: string | null;
  created_at: string;
}

export interface Application {
  id: string;
  applicant: string;
  applicant_name: string;
  applicant_phone: string;
  status: ApplicationStatus;
  proposed_price: number | null;
  available_date: string | null;
  cover_letter: string;
  created_at: string;
}

export interface JobDetail extends Omit<JobListItem, "applications_count"> {
  description: string;
  address: string;
  latitude: number | string | null;
  longitude: number | string | null;
  budget_max: number | null;
  agreed_price: number | null;
  client: string;
  client_phone: string;
  assigned_to: string | null;
  assigned_name: string | null;
  end_date: string | null;
  duration_hours: number | null;
  is_premium_pack: boolean;
  pack_type: string;
  is_verified: boolean;
  applications: Application[];
  user_application: Application | null;
  updated_at: string;
  completed_at: string | null;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// ─── Types Profiles ───────────────────────────────────────────────────────────

export type AvailabilityStatus = "available" | "busy" | "unavailable";
export type ExperienceLevel = "beginner" | "intermediate" | "experienced" | "expert";

export interface Category {
  id: string;
  name: string;
  name_bambara: string;
  slug: string;
  icon: string;
  description: string;
  skills: { id: string; name: string; slug: string }[];
}

export interface ProfileListItem {
  id: string;
  user: string;
  user_name: string;
  user_phone: string;
  avatar: string | null;
  city: string;
  district: string;
  categories: string[];
  /** DecimalField Django → sérialisé en chaîne ("4.50"). Utiliser Number(). */
  avg_rating: number | string;
  total_reviews: number;
  completed_missions: number;
  hourly_rate: number | null;
  min_rate: number | null;
  availability: AvailabilityStatus;
  is_verified: boolean;
  is_certified: boolean;
  badge: string;
  completion_score: number;
  distance_km: number | null;
}
// ─── Jobs API ─────────────────────────────────────────────────────────────────

const JOBS = "/api/v1/jobs";

export interface JobFilters {
  status?: JobStatus;
  city?: string;
  category?: string;
  job_type?: JobType;
  budget_min?: number;
  budget_max?: number;
  search?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
}

function buildQuery(params: Record<string, string | number | boolean | undefined>): string {
  const q = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join("&");
  return q ? `?${q}` : "";
}

export async function fetchJobs(
  filters: JobFilters = {},
  token?: string,
): Promise<PaginatedResponse<JobListItem>> {
  const { page_size = 6, status = "open", ordering = "-created_at", ...rest } = filters;
  const qs = buildQuery({ status, ordering, page_size, ...rest });
  return request("GET", `${JOBS}/${qs}`, undefined, token);
}

export async function fetchMyJobs(token: string): Promise<PaginatedResponse<JobListItem>> {
  return request("GET", `${JOBS}/my-jobs/`, undefined, token);
}

export async function fetchAssignedJobs(token: string): Promise<PaginatedResponse<JobListItem>> {
  return request("GET", `${JOBS}/assigned/`, undefined, token);
}

export async function fetchJob(id: string, token?: string): Promise<JobDetail> {
  return request("GET", `${JOBS}/${id}/`, undefined, token);
}

export async function createJob(
  data: {
    title: string;
    description: string;
    job_type: JobType;
    urgency: UrgencyLevel;
    city: string;
    district?: string;
    budget_min?: number;
    budget_max?: number;
    category_id?: string;
    start_date?: string;
  },
  token: string,
): Promise<JobDetail> {
  return request("POST", `${JOBS}/`, data, token);
}

export async function applyToJob(
  jobId: string,
  data: { cover_letter?: string; proposed_price?: number; available_date?: string },
  token: string,
): Promise<Application> {
  return request("POST", `${JOBS}/${jobId}/apply/`, data, token);
}

export async function acceptApplication(
  jobId: string,
  appId: string,
  token: string,
): Promise<{ message: string; job_status: JobStatus }> {
  return request("PATCH", `${JOBS}/${jobId}/applications/${appId}/accept/`, {}, token);
}

export async function rejectApplication(
  jobId: string,
  appId: string,
  token: string,
): Promise<{ message: string }> {
  return request("PATCH", `${JOBS}/${jobId}/applications/${appId}/reject/`, {}, token);
}

export async function completeJob(
  jobId: string,
  token: string,
): Promise<{ message: string; job_status: JobStatus }> {
  return request("PATCH", `${JOBS}/${jobId}/complete/`, {}, token);
}

export async function cancelJob(
  jobId: string,
  token: string,
): Promise<{ message: string }> {
  return request("PATCH", `${JOBS}/${jobId}/cancel/`, {}, token);
}

// ─── Profiles API ─────────────────────────────────────────────────────────────

const PROFILES = "/api/v1/profiles";

export interface ProfileFilters {
  city?: string;
  district?: string;
  category?: string;
  availability?: AvailabilityStatus;
  min_rating?: number;
  min_hourly_rate?: number;
  max_hourly_rate?: number;
  is_verified?: boolean;
  is_certified?: boolean;
  experience_level?: ExperienceLevel;
  search?: string;
  ordering?: string;
  lat?: number;
  lng?: number;
  radius_km?: number;
  page?: number;
  page_size?: number;
}

/**
 * Détail d'un profil (GET /profiles/{id}/ et /profiles/me/).
 * Attention : contrairement à la liste, `categories` contient des objets
 * complets, et `user_phone` / `distance_km` ne sont pas renvoyés.
 */
export interface ProfileDetail extends Omit<ProfileListItem, "categories" | "user_phone" | "distance_km"> {
  categories: Category[];
  bio: string;
  latitude: number | string | null;
  longitude: number | string | null;
  experience_level: ExperienceLevel;
  certification_date: string | null;
  total_missions: number;
  response_rate: number;
  skills: {
    id: string;
    name: string;
    slug: string;
  }[];
  portfolio: {
    id: string;
    image: string;
    title: string;
    description: string;
    created_at: string;
  }[];
  updated_at: string;
}

export async function fetchProfiles(
  filters: ProfileFilters = {},
): Promise<PaginatedResponse<ProfileListItem>> {
  const { page_size = 6, ordering = "-avg_rating", ...rest } = filters;
  const qs = buildQuery({ ordering, page_size, ...rest });

  return request("GET", `${PROFILES}/${qs}`);
}

export async function fetchMyProfile(
  token: string,
): Promise<ProfileDetail> {
  return request("GET", `${PROFILES}/me/`, undefined, token);
}

export async function updateMyProfile(
  data: Partial<{
    bio: string;
    city: string;
    district: string;
    category_ids: string[];
    skill_ids: string[];
    experience_level: ExperienceLevel;
    hourly_rate: number;
    min_rate: number;
    availability: AvailabilityStatus;
  }>,
  token: string,
): Promise<ProfileDetail> {
  return request("PATCH", `${PROFILES}/me/`, data, token);
}

export async function fetchCategories(): Promise<Category[]> {
  return request("GET", `${PROFILES}/categories/`);
}

export interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  description: string;
  created_at: string;
}

/** POST /profiles/me/portfolio/ — multipart (image obligatoire). */
export async function addPortfolioItem(
  data: { image: File; title?: string; description?: string },
  token: string,
): Promise<PortfolioItem> {
  const form = new FormData();
  form.append("image", data.image);
  if (data.title) form.append("title", data.title);
  if (data.description) form.append("description", data.description);
  return request("POST", `${PROFILES}/me/portfolio/`, form, token);
}

// ─── Reviews API ──────────────────────────────────────────────────────────────

const REVIEWS = "/api/v1/reviews";

export interface Review {
  id: string;
  job: string;
  reviewer: string;
  reviewer_name: string;
  reviewer_avatar: string | null;
  /** id de l'utilisateur noté (User.id, pas Profile.id) */
  reviewee: string;
  rating: number;
  comment: string;
  quality_rating: number | null;
  punctuality_rating: number | null;
  communication_rating: number | null;
  response: string;
  created_at: string;
}

/** GET /reviews/?reviewee=<user_id>&job=<job_id> (authentification requise). */
export async function fetchReviews(
  filters: { reviewee?: string; job?: string; page?: number; page_size?: number },
  token: string,
): Promise<PaginatedResponse<Review>> {
  return request("GET", `${REVIEWS}/${buildQuery(filters)}`, undefined, token);
}

/** POST /reviews/ — uniquement sur une mission terminée, par le client ou le prestataire. */
export async function createReview(
  data: {
    job: string;
    reviewee: string;
    rating: number;
    comment?: string;
    quality_rating?: number;
    punctuality_rating?: number;
    communication_rating?: number;
  },
  token: string,
): Promise<Review> {
  return request("POST", `${REVIEWS}/`, data, token);
}

// ─── Notifications API ────────────────────────────────────────────────────────

const NOTIFICATIONS = "/api/v1/notifications";

export type NotificationType =
  | "new_application"
  | "app_accepted"
  | "app_rejected"
  | "job_completed"
  | "new_review"
  | "payment_received"
  | "new_message"
  | "match_found"
  | "system";

export interface AppNotification {
  id: string;
  notif_type: NotificationType;
  title: string;
  body: string;
  data: Record<string, string> | null;
  is_read: boolean;
  created_at: string;
  read_at: string | null;
}

export async function fetchNotifications(
  token: string,
  page = 1,
): Promise<PaginatedResponse<AppNotification>> {
  return request("GET", `${NOTIFICATIONS}/${buildQuery({ page })}`, undefined, token);
}

export async function markNotificationRead(id: string, token: string): Promise<{ message: string }> {
  return request("PATCH", `${NOTIFICATIONS}/${id}/read/`, {}, token);
}

export async function markAllNotificationsRead(token: string): Promise<{ message: string }> {
  return request("PATCH", `${NOTIFICATIONS}/read-all/`, {}, token);
}

// ─── Payments API ─────────────────────────────────────────────────────────────

const PAYMENTS = "/api/v1/payments";

export type PaymentProvider = "orange_money" | "wave" | "moov_money" | "cash" | "internal";
export type TransactionStatus = "pending" | "success" | "failed" | "cancelled" | "refunded";
export type TransactionType = "payment" | "commission" | "pack" | "training" | "refund" | "withdrawal";

export interface Transaction {
  id: string;
  job: string | null;
  payer: string;
  payee: string | null;
  transaction_type: TransactionType;
  provider: PaymentProvider;
  status: TransactionStatus;
  gross_amount: number;
  commission_amount: number;
  net_amount: number;
  provider_reference: string;
  payer_phone: string;
  description: string;
  created_at: string;
  completed_at: string | null;
}

/** GET /payments/ — transactions où l'utilisateur est payeur OU bénéficiaire. */
export async function fetchTransactions(
  token: string,
  page = 1,
  page_size = 20,
): Promise<PaginatedResponse<Transaction>> {
  return request("GET", `${PAYMENTS}/${buildQuery({ page, page_size })}`, undefined, token);
}
