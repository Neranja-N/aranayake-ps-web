import type { BannerDisplayMode, BannerFrequency, PopupBanner } from '../types';
import { seedBanners } from '../data/seedBanners';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) || '/api';
const CACHE_TTL_MS = 45_000;

let cachedPublic: { items: PopupBanner[]; ts: number } | null = null;

function readCookie(name: string): string {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : '';
}

function getCsrfToken(): string {
  return readCookie('__Host-aps_csrf') || readCookie('aps_csrf_token');
}

export function clearBannerCache(): void {
  cachedPublic = null;
}

async function bannerFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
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

export async function fetchPublicBanners(): Promise<PopupBanner[]> {
  if (cachedPublic && Date.now() - cachedPublic.ts < CACHE_TTL_MS) {
    return cachedPublic.items;
  }
  try {
    const data = await bannerFetch<{ items: PopupBanner[] }>('/banners');
    cachedPublic = { items: data.items, ts: Date.now() };
    return data.items;
  } catch {
    return seedBanners;
  }
}

export interface BannerPayload {
  display_mode: BannerDisplayMode;
  badge_si: string;
  badge_en: string;
  badge_ta: string;
  title_si: string;
  title_en: string;
  title_ta: string;
  subtitle_si: string;
  subtitle_en: string;
  subtitle_ta: string;
  image_url: string;
  cta_label_si: string;
  cta_label_en: string;
  cta_label_ta: string;
  cta_url: string;
  frequency: BannerFrequency;
  priority: number;
  starts_at: string;
  ends_at: string;
  is_active: boolean;
}

export async function fetchAdminBanners(): Promise<PopupBanner[]> {
  const data = await bannerFetch<{ items: PopupBanner[] }>('/admin/banners');
  return data.items;
}

export async function createBanner(payload: BannerPayload): Promise<{ id: number }> {
  clearBannerCache();
  return bannerFetch<{ id: number }>('/admin/banners', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function updateBanner(id: number, payload: BannerPayload): Promise<void> {
  clearBannerCache();
  await bannerFetch(`/admin/banners/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function deleteBanner(id: number): Promise<void> {
  clearBannerCache();
  await bannerFetch(`/admin/banners/${id}`, { method: 'DELETE' });
}

export async function uploadBannerImage(file: File): Promise<string> {
  const form = new FormData();
  form.append('image', file);
  const data = await bannerFetch<{ url: string }>('/admin/upload-banner', {
    method: 'POST',
    body: form,
  });
  return data.url;
}
