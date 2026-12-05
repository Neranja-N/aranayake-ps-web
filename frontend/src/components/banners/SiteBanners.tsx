import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Bell,
  Megaphone,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { fetchPublicBanners } from '../../services/bannerApi';
import type { Language, PopupBanner } from '../../types';

const SESSION_POPUP_KEY = 'aps_popup_dismissed_session_v1';
const DAILY_POPUP_KEY = 'aps_popup_dismissed_date_v1';
const SESSION_RIBBON_KEY = 'aps_ribbon_dismissed_session_v1';

function pickField(
  lang: Language,
  si: string,
  en: string,
  ta: string
): string {
  if (lang === 'en') return en || si;
  if (lang === 'ta') return ta || si;
  return si || en;
}

function isSafeExternalUrl(url: string): boolean {
  return url.startsWith('https://');
}

function isSafeInternalPath(url: string): boolean {
  return url.startsWith('/') && !url.startsWith('//');
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Slim non-blocking Top Announcement Ribbon (rendered above Navbar).
 */
export const TopAnnouncementRibbon: React.FC = () => {
  const { lang } = useLanguage();
  const { pathname } = useLocation();
  const [ribbons, setRibbons] = useState<PopupBanner[]>([]);
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_RIBBON_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    let active = true;
    fetchPublicBanners().then((items) => {
      if (active) {
        setRibbons(items.filter((b) => b.display_mode === 'ribbon' && b.is_active));
      }
    });
    return () => {
      active = false;
    };
  }, [pathname]);

  if (pathname.startsWith('/admin') || dismissed || ribbons.length === 0) {
    return null;
  }

  const banner = ribbons[0];
  const badge = pickField(lang, banner.badge_si, banner.badge_en, banner.badge_ta);
  const title = pickField(lang, banner.title_si, banner.title_en, banner.title_ta);
  const ctaLabel = pickField(lang, banner.cta_label_si, banner.cta_label_en, banner.cta_label_ta);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(SESSION_RIBBON_KEY, '1');
    } catch {
      // ignore storage restrictions
    }
  };

  return (
    <div className="relative z-50 bg-gradient-to-r from-[#482C04] via-[#714508] to-[#5A3706] text-white border-b border-[#FFCD05]/30">
      <div className="site-container py-2 flex items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          {badge && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFCD05] px-2.5 py-0.5 text-[11px] font-extrabold text-[#111518]">
              <Megaphone className="h-3 w-3" />
              {badge}
            </span>
          )}
          <span className="font-semibold text-white/95 line-clamp-1">{title}</span>
          {ctaLabel && banner.cta_url && (
            isSafeInternalPath(banner.cta_url) ? (
              <Link
                to={banner.cta_url}
                className="inline-flex shrink-0 items-center gap-1 font-extrabold text-[#FFCD05] hover:underline"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : isSafeExternalUrl(banner.cta_url) ? (
              <a
                href={banner.cta_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-extrabold text-[#FFCD05] hover:underline"
              >
                <span>{ctaLabel}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null
          )}
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss notice ribbon"
          className="shrink-0 rounded-full p-1 text-white/75 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

/**
 * Creative Spotlight Popup Modal + Minimized Floating Gold Re-Open Pill.
 */
export const PopupBannerSystem: React.FC = () => {
  const { lang } = useLanguage();
  const { pathname } = useLocation();
  const [banners, setBanners] = useState<PopupBanner[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [dontShowToday, setDontShowToday] = useState(false);

  const popupBanners = useMemo(
    () => banners.filter((b) => b.display_mode === 'popup' && b.is_active),
    [banners]
  );

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    let active = true;
    fetchPublicBanners().then((items) => {
      if (!active) return;
      setBanners(items);

      const popups = items.filter((b) => b.display_mode === 'popup' && b.is_active);
      if (popups.length > 0) {
        const primaryFreq = popups[0].frequency;
        let shouldAutoOpen = true;
        try {
          if (primaryFreq === 'session' && sessionStorage.getItem(SESSION_POPUP_KEY) === '1') {
            shouldAutoOpen = false;
          }
          if (localStorage.getItem(DAILY_POPUP_KEY) === todayKey() && primaryFreq !== 'always') {
            shouldAutoOpen = false;
          }
        } catch {
          // ignore storage errors
        }

        if (shouldAutoOpen) {
          window.setTimeout(() => {
            if (active) setModalOpen(true);
          }, 650);
        }
      }
    });
    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      } else if (e.key === 'ArrowRight' && popupBanners.length > 1) {
        setActiveIdx((prev) => (prev + 1) % popupBanners.length);
      } else if (e.key === 'ArrowLeft' && popupBanners.length > 1) {
        setActiveIdx((prev) => (prev - 1 + popupBanners.length) % popupBanners.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, popupBanners.length]);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const handleCloseModal = () => {
    setModalOpen(false);
    try {
      sessionStorage.setItem(SESSION_POPUP_KEY, '1');
      if (dontShowToday || popupBanners[0]?.frequency === 'daily') {
        localStorage.setItem(DAILY_POPUP_KEY, todayKey());
      }
    } catch {
      // ignore storage errors
    }
  };

  const activeBanner = popupBanners[activeIdx % Math.max(1, popupBanners.length)];

  const pillLabel =
    lang === 'si' ? 'විශේෂ නිවේදන' : lang === 'ta' ? 'சிறப்பு அறிவிப்புகள்' : 'Special Notices';
  const dontShowLabel =
    lang === 'si'
      ? 'අද දින නැවත නොපෙන්වන්න'
      : lang === 'ta'
        ? 'இன்று மீண்டும் காட்ட வேண்டாம்'
        : "Don't show again today";

  return (
    <>
      {/* 1. SPOTLIGHT POPUP MODAL */}
      <AnimatePresence>
        {modalOpen && activeBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090C0E]/68 backdrop-blur-sm p-4 sm:p-6"
            onClick={handleCloseModal}
            role="dialog"
            aria-modal="true"
            aria-label={pickField(lang, activeBanner.title_si, activeBanner.title_en, activeBanner.title_ta)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/40 ring-1 ring-[#FFCD05]/45"
            >
              {/* Top Gold Accent Hairline */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#714508] via-[#FFCD05] to-[#F7B500]" />

              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close announcement popup"
                className="absolute right-4 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#111518]/75 text-white ring-1 ring-white/25 backdrop-blur-md hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Optimized 16:9 Banner Visual with Multi-Banner Switcher */}
              {activeBanner.image_url && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111518]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeBanner.id}
                      src={activeBanner.image_url}
                      alt={pickField(lang, activeBanner.title_si, activeBanner.title_en, activeBanner.title_ta)}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  {/* Soft bottom edge gradient for badge readability */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />

                  {/* Badge Overlay (Bottom-Left of Image) */}
                  {pickField(lang, activeBanner.badge_si, activeBanner.badge_en, activeBanner.badge_ta) && (
                    <div className="absolute bottom-3.5 left-5 inline-flex items-center gap-1.5 rounded-full bg-[#FFCD05] px-3.5 py-1 text-[11px] font-extrabold text-[#111518] shadow-md">
                      <Bell className="h-3 w-3" />
                      <span>
                        {pickField(lang, activeBanner.badge_si, activeBanner.badge_en, activeBanner.badge_ta)}
                      </span>
                    </div>
                  )}

                  {/* Slide Counter when multiple popups exist */}
                  {popupBanners.length > 1 && (
                    <div className="absolute bottom-3.5 right-5 rounded-full bg-[#111518]/70 px-3 py-1 text-[11px] font-bold text-white ring-1 ring-white/20 backdrop-blur-md tabular-nums">
                      0{activeIdx + 1} / 0{popupBanners.length}
                    </div>
                  )}

                  {/* Left / Right Arrows for Multi-Banner Popups */}
                  {popupBanners.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIdx((prev) => (prev - 1 + popupBanners.length) % popupBanners.length)
                        }
                        aria-label="Previous announcement"
                        className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#111518]/65 text-white ring-1 ring-white/25 backdrop-blur-md hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIdx((prev) => (prev + 1) % popupBanners.length)}
                        aria-label="Next announcement"
                        className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#111518]/65 text-white ring-1 ring-white/25 backdrop-blur-md hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Crisp Trilingual Content Footer */}
              <div className="p-6 sm:p-7 bg-gradient-to-b from-white to-[#FDF8EE]/65">
                {!activeBanner.image_url &&
                  pickField(lang, activeBanner.badge_si, activeBanner.badge_en, activeBanner.badge_ta) && (
                    <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#FDF8EE] px-3 py-1 text-xs font-extrabold text-[#714508] ring-1 ring-[#FFCD05]/60">
                      <Bell className="h-3.5 w-3.5" />
                      <span>
                        {pickField(lang, activeBanner.badge_si, activeBanner.badge_en, activeBanner.badge_ta)}
                      </span>
                    </div>
                  )}

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#111518] leading-snug">
                  {pickField(lang, activeBanner.title_si, activeBanner.title_en, activeBanner.title_ta)}
                </h2>

                {pickField(lang, activeBanner.subtitle_si, activeBanner.subtitle_en, activeBanner.subtitle_ta) && (
                  <p className="mt-2.5 text-sm text-[#525C65] leading-relaxed">
                    {pickField(lang, activeBanner.subtitle_si, activeBanner.subtitle_en, activeBanner.subtitle_ta)}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E8DACB]">
                  <div className="flex flex-wrap items-center gap-3">
                    {activeBanner.cta_url &&
                      pickField(lang, activeBanner.cta_label_si, activeBanner.cta_label_en, activeBanner.cta_label_ta) && (
                        isSafeInternalPath(activeBanner.cta_url) ? (
                          <Link
                            to={activeBanner.cta_url}
                            onClick={handleCloseModal}
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFCD05] to-[#F7B500] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-[#111518] shadow-md shadow-[#FFCD05]/30 hover:brightness-105 transition-all"
                          >
                            <span>
                              {pickField(
                                lang,
                                activeBanner.cta_label_si,
                                activeBanner.cta_label_en,
                                activeBanner.cta_label_ta
                              )}
                            </span>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        ) : isSafeExternalUrl(activeBanner.cta_url) ? (
                          <a
                            href={activeBanner.cta_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handleCloseModal}
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFCD05] to-[#F7B500] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-[#111518] shadow-md shadow-[#FFCD05]/30 hover:brightness-105 transition-all"
                          >
                            <span>
                              {pickField(
                                lang,
                                activeBanner.cta_label_si,
                                activeBanner.cta_label_en,
                                activeBanner.cta_label_ta
                              )}
                            </span>
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        ) : null
                      )}

                    {/* Multi-Banner Dot Selector */}
                    {popupBanners.length > 1 && (
                      <div className="flex items-center gap-1.5 ml-1">
                        {popupBanners.map((b, idx) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setActiveIdx(idx)}
                            aria-label={`Announcement ${idx + 1}`}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              idx === activeIdx
                                ? 'w-6 bg-[#714508]'
                                : 'w-2 bg-[#E8DACB] hover:bg-[#FFCD05]'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Polite "Don't show again today" preference */}
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#525C65] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={dontShowToday}
                      onChange={(e) => setDontShowToday(e.target.checked)}
                      className="h-3.5 w-3.5 rounded accent-[#714508]"
                    />
                    <span>{dontShowLabel}</span>
                  </label>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. CREATIVE MINIMIZED FLOATING RE-OPEN PILL (Always lets citizens re-open notices) */}
      <AnimatePresence>
        {!modalOpen && popupBanners.length > 0 && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            whileHover={{ scale: 1.04 }}
            onClick={() => setModalOpen(true)}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#111518]/92 pl-3 pr-4 py-2.5 text-xs font-extrabold text-white shadow-xl shadow-black/25 ring-1 ring-[#FFCD05]/60 backdrop-blur-md hover:bg-[#111518] cursor-pointer"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#FFCD05] text-[#111518]">
              <Bell className="h-3.5 w-3.5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFCD05] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#714508] ring-1 ring-white" />
              </span>
            </span>
            <span>{pillLabel}</span>
            <span className="rounded-full bg-[#FFCD05]/20 px-2 py-0.5 text-[11px] font-black text-[#FFCD05] tabular-nums">
              {popupBanners.length}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
