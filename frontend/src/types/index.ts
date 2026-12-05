export type Language = 'si' | 'en' | 'ta';

export interface LocalizedText {
  si: string;
  en: string;
  ta: string;
}

export interface Division {
  id: string;
  slug: string;
  icon: 'droplets' | 'coins' | 'hard-hat' | 'building' | 'calculator';
  name: LocalizedText;
  shortDesc: LocalizedText;
  goal: LocalizedText;
  objectives: LocalizedText[];
  keyFunctions?: LocalizedText[];
}

export interface CitizenService {
  id: string;
  slug: string;
  divisionSlug: string;
  title: LocalizedText;
  summary: LocalizedText;
  legalAuthority: LocalizedText;
  eligibility: LocalizedText;
  feeSummary: LocalizedText;
  requiredDocs: LocalizedText[];
  downloadUrl?: string;
  onlinePaySupported?: boolean;
}

export interface OfficialDocument {
  id: string;
  category: 'application' | 'report' | 'act' | 'charter' | 'rti';
  title: LocalizedText;
  description: LocalizedText;
  fileUrl?: string;
  fileSize?: string;
  year?: string;
}

export interface Attraction {
  id: string;
  slug: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  elevationOrDistance: LocalizedText;
  bestTime: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  image: string;
}

export type NewsCategory = 'news' | 'notice' | 'tender' | 'project';

export interface NewsPost {
  id: number;
  slug: string;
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
  cover_image: string | null;
  gallery_images?: string[];
  youtube_url?: string | null;
  is_featured: boolean | number;
  status: 'draft' | 'published';
  published_at: string | null;
  created_at?: string;
  author_id?: number | null;
  author_name?: string;
}

export interface AdminUser {
  id: number;
  username: string;
  full_name: string;
  email: string;
  role: 'admin' | 'editor';
  permissions?: string[];
}

export interface AdminSessionInfo {
  id: number;
  device: string;
  created_at: string;
  last_seen_at: string;
  expires_at: string;
  is_current: boolean;
}

export type BannerDisplayMode = 'popup' | 'ribbon';
export type BannerFrequency = 'session' | 'daily' | 'always';

export interface PopupBanner {
  id: number;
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
  image_url: string | null;
  cta_label_si: string;
  cta_label_en: string;
  cta_label_ta: string;
  cta_url: string | null;
  frequency: BannerFrequency;
  priority: number;
  starts_at: string | null;
  ends_at: string | null;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}
