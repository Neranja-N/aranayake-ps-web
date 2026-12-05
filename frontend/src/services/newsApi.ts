import type { AdminSessionInfo, AdminUser, NewsCategory, NewsPost } from '../types';
import { seedNewsPosts } from '../data/seedNews';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) || '/api';
const DEMO_STORAGE_KEY = 'aps_local_demo_news_v1';
const CACHE_TTL_MS = 60_000; // 60s fresh SWR cache
const OFFLINE_COOLDOWN_MS = 20_000; // Avoid repeated 2s connection timeouts if local DB is offline

let csrfTokenCache = '';
let isDemoFallback = false;
let offlineUntil = 0;

interface CacheEntry<T> {
  data: T;
  ts: number;
}

const listCache = new Map<string, CacheEntry<NewsListResponse>>();
const detailCache = new Map<string, CacheEntry<NewsPost>>();

export function clearNewsCache(): void {
  listCache.clear();
  detailCache.clear();
  offlineUntil = 0;
}

function readCookie(name: string): string {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : '';
}

function getCsrfToken(): string {
  // Always prefer the live browser cookie (__Host-aps_csrf in production HTTPS, aps_csrf_token locally)
  const fromCookie = readCookie('__Host-aps_csrf') || readCookie('aps_csrf_token');
  if (fromCookie) {
    csrfTokenCache = fromCookie;
    return fromCookie;
  }
  return csrfTokenCache;
}

function getDemoPosts(): NewsPost[] {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as NewsPost[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // fallback
  }
  return seedNewsPosts;
}

function saveDemoPosts(posts: NewsPost[]): void {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // ignore quota errors
  }
}

export function isRunningInDemoMode(): boolean {
  return isDemoFallback;
}

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers || {});
  const method = (init.method || 'GET').toUpperCase();

  if (method !== 'GET' && method !== 'HEAD') {
    const csrf = getCsrfToken();
    if (csrf) headers.set('X-CSRF-Token', csrf);
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    credentials: 'include',
    headers,
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('NON_JSON_RESPONSE');
  }

  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }

  return data;
}

export interface NewsListResponse {
  items: NewsPost[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  source: 'api' | 'demo';
}

function buildListCacheKey(params?: {
  category?: NewsCategory | '';
  search?: string;
  page?: number;
  limit?: number;
}): string {
  return `${params?.category || ''}|${(params?.search || '').trim().toLowerCase()}|${params?.page || 1}|${params?.limit || 12}`;
}

export function getCachedPublicNews(params?: {
  category?: NewsCategory | '';
  search?: string;
  page?: number;
  limit?: number;
}): NewsListResponse | null {
  const entry = listCache.get(buildListCacheKey(params));
  return entry ? entry.data : null;
}

export function getCachedNewsBySlug(slug: string): NewsPost | null {
  const entry = detailCache.get(slug);
  return entry ? entry.data : null;
}

function getDemoListResponse(params?: {
  category?: NewsCategory | '';
  search?: string;
  page?: number;
  limit?: number;
}): NewsListResponse {
  const all = getDemoPosts().filter((p) => p.status === 'published');
  const filtered = all.filter((p) => {
    const catOk = !params?.category || p.category === params.category;
    const q = (params?.search || '').trim().toLowerCase();
    const qOk =
      !q ||
      p.title_si.toLowerCase().includes(q) ||
      p.title_en.toLowerCase().includes(q) ||
      p.title_ta.toLowerCase().includes(q) ||
      p.excerpt_si.toLowerCase().includes(q);
    return catOk && qOk;
  });
  const limit = params?.limit || 12;
  const page = params?.page || 1;
  const start = (page - 1) * limit;
  return {
    items: filtered.slice(start, start + limit),
    pagination: {
      page,
      limit,
      total: filtered.length,
      totalPages: Math.max(1, Math.ceil(filtered.length / limit)),
    },
    source: 'demo',
  };
}

export async function fetchPublicNews(params?: {
  category?: NewsCategory | '';
  search?: string;
  page?: number;
  limit?: number;
}): Promise<NewsListResponse> {
  const cacheKey = buildListCacheKey(params);
  const cached = listCache.get(cacheKey);
  const now = Date.now();

  if (cached && now - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }

  if (now < offlineUntil) {
    return getDemoListResponse(params);
  }

  const qs = new URLSearchParams();
  if (params?.category) qs.set('category', params.category);
  if (params?.search) qs.set('search', params.search);
  if (params?.page) qs.set('page', String(params.page));
  if (params?.limit) qs.set('limit', String(params.limit));

  try {
    const data = await apiFetch<{
      items: NewsPost[];
      pagination: NewsListResponse['pagination'];
    }>(`/news${qs.toString() ? `?${qs.toString()}` : ''}`);
    isDemoFallback = false;
    offlineUntil = 0;
    const response: NewsListResponse = { ...data, source: 'api' };
    listCache.set(cacheKey, { data: response, ts: Date.now() });
    return response;
  } catch {
    isDemoFallback = true;
    offlineUntil = Date.now() + OFFLINE_COOLDOWN_MS;
    return getDemoListResponse(params);
  }
}

export async function fetchPublicNewsBySlug(slug: string): Promise<NewsPost | null> {
  const cached = detailCache.get(slug);
  const now = Date.now();

  if (cached && now - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }

  if (now < offlineUntil) {
    return getDemoPosts().find((p) => p.slug === slug && p.status === 'published') || null;
  }

  try {
    const data = await apiFetch<{ item: NewsPost }>(`/news/${encodeURIComponent(slug)}`);
    isDemoFallback = false;
    offlineUntil = 0;
    detailCache.set(slug, { data: data.item, ts: Date.now() });
    return data.item;
  } catch {
    isDemoFallback = true;
    offlineUntil = Date.now() + OFFLINE_COOLDOWN_MS;
    const found = getDemoPosts().find((p) => p.slug === slug && p.status === 'published');
    return found || null;
  }
}

// ============================================================================
// Staff Authentication & Protected Admin News Management
// ============================================================================

export async function loginAdmin(
  username: string,
  password: string
): Promise<{ user: AdminUser; mode: 'api' | 'demo' }> {
  try {
    const data = await apiFetch<{ user: AdminUser; csrfToken: string }>('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    csrfTokenCache = data.csrfToken;
    isDemoFallback = false;
    offlineUntil = 0;
    return { user: data.user, mode: 'api' };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    // OWASP ASVS v5.0 L3: Offline preview credentials are strictly compiled out of production builds
    if (
      import.meta.env.DEV &&
      (msg === 'NON_JSON_RESPONSE' || msg.includes('Failed to fetch') || msg.includes('NetworkError'))
    ) {
      if (username === 'demo' && password === 'demo1234') {
        isDemoFallback = true;
        return {
          user: {
            id: 1,
            username: 'demo',
            full_name: 'Local Preview Editor',
            email: 'aranayakeps@gmail.com',
            role: 'admin',
            permissions: [
              'news:list_admin',
              'news:create',
              'news:publish',
              'news:feature',
              'news:update_any',
              'news:update_own',
              'news:delete',
              'upload:image',
              'sessions:manage_own',
            ],
          },
          mode: 'demo',
        };
      }
      throw new Error(
        'Live PHP/MySQL API not reachable. Start local PHP + MySQL servers or use local dev preview.'
      );
    }
    throw err;
  }
}

export async function fetchCurrentAdmin(): Promise<AdminUser | null> {
  try {
    const data = await apiFetch<{ user: AdminUser; csrfToken: string }>('/auth/me');
    csrfTokenCache = data.csrfToken;
    isDemoFallback = false;
    return data.user;
  } catch {
    return null;
  }
}

export async function logoutAdmin(): Promise<void> {
  if (isDemoFallback) return;
  try {
    await apiFetch('/auth/logout', { method: 'POST' });
  } catch {
    // ignore
  }
  csrfTokenCache = '';
}

export async function logoutAllAdminSessions(): Promise<void> {
  if (isDemoFallback) return;
  await apiFetch('/auth/logout-all', { method: 'POST' });
  csrfTokenCache = '';
}

export async function fetchActiveSessions(): Promise<AdminSessionInfo[]> {
  if (isDemoFallback) return [];
  const data = await apiFetch<{ sessions: AdminSessionInfo[] }>('/auth/sessions');
  return data.sessions;
}

export async function revokeAdminSession(sessionId: number): Promise<void> {
  if (isDemoFallback) return;
  await apiFetch(`/auth/sessions/${sessionId}`, { method: 'DELETE' });
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string,
  confirmPassword: string
): Promise<{ message: string; revokedSessions: number }> {
  if (isDemoFallback) {
    throw new Error('Password changes require a live PHP/MySQL connection.');
  }
  const data = await apiFetch<{
    message: string;
    revokedSessions: number;
    csrfToken: string;
  }>('/auth/change-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      current_password: currentPassword,
      new_password: newPassword,
      confirm_password: confirmPassword,
    }),
  });
  if (data.csrfToken) {
    csrfTokenCache = data.csrfToken;
  }
  return { message: data.message, revokedSessions: data.revokedSessions };
}

export async function fetchAdminNews(): Promise<NewsPost[]> {
  if (isDemoFallback) {
    return getDemoPosts();
  }
  const data = await apiFetch<{ items: NewsPost[] }>('/admin/news');
  return data.items;
}

export interface NewsPayload {
  slug?: string;
  category: NewsCategory;
  title_si: string;
  title_en: string;
  title_ta: string;
  excerpt_si: string;
  excerpt_en: string;
  excerpt_ta: string;
  content_si: string;
  content_en: string;
  content_ta: string;
  cover_image: string;
  gallery_images: string[];
  youtube_url: string;
  is_featured: boolean;
  status: 'draft' | 'published';
  published_at?: string;
}

export function extractYouTubeId(url?: string | null): string | null {
  if (!url) return null;
  const m = url
    .trim()
    .match(
      /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})(?:[?&#].*)?$/
    );
  return m ? m[1] : null;
}

export async function createNewsPost(payload: NewsPayload): Promise<{ id: number; slug: string }> {
  clearNewsCache();
  if (isDemoFallback) {
    const posts = getDemoPosts();
    const newId = Math.max(200, ...posts.map((p) => p.id)) + 1;
    const slug =
      payload.slug?.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
      `news-${Date.now().toString(36)}`;
    const newPost: NewsPost = {
      id: newId,
      slug,
      ...payload,
      cover_image: payload.cover_image || '/assets/images/news-supplier-notice.jpg',
      published_at: payload.status === 'published' ? new Date().toISOString() : null,
      author_name: 'Local Preview Editor',
    };
    saveDemoPosts([newPost, ...posts]);
    return { id: newId, slug };
  }

  return apiFetch<{ id: number; slug: string }>('/admin/news', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function updateNewsPost(id: number, payload: NewsPayload): Promise<void> {
  clearNewsCache();
  if (isDemoFallback) {
    const posts = getDemoPosts().map((p) =>
      p.id === id
        ? {
            ...p,
            ...payload,
            cover_image: payload.cover_image || p.cover_image,
            published_at:
              payload.status === 'published' ? p.published_at || new Date().toISOString() : null,
          }
        : p
    );
    saveDemoPosts(posts);
    return;
  }

  await apiFetch(`/admin/news/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function deleteNewsPost(id: number): Promise<void> {
  clearNewsCache();
  if (isDemoFallback) {
    saveDemoPosts(getDemoPosts().filter((p) => p.id !== id));
    return;
  }

  await apiFetch(`/admin/news/${id}`, { method: 'DELETE' });
}

export async function uploadNewsImage(file: File): Promise<string> {
  if (isDemoFallback) {
    return '/assets/images/news-dippitiya-market.jpg';
  }
  const form = new FormData();
  form.append('image', file);
  const data = await apiFetch<{ url: string }>('/admin/upload', {
    method: 'POST',
    body: form,
  });
  return data.url;
}
