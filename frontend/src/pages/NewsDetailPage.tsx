import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  User,
  Images,
  Youtube,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CategoryBadge } from '../components/ui/CategoryBadge';
import { extractYouTubeId, fetchPublicNewsBySlug, getCachedNewsBySlug } from '../services/newsApi';
import type { NewsPost } from '../types';

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, pickNewsField } = useLanguage();
  const initialCached = slug ? getCachedNewsBySlug(slug) : null;
  const [post, setPost] = useState<NewsPost | null>(initialCached);
  const [loading, setLoading] = useState(!initialCached);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    const cached = getCachedNewsBySlug(slug);
    if (cached) {
      setPost(cached);
      setLoading(false);
    } else {
      setLoading(true);
    }
    fetchPublicNewsBySlug(slug)
      .then((item) => {
        if (active) setPost(item);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const gallery = React.useMemo(() => {
    if (!post) return [];
    const list: string[] = [];
    if (post.cover_image) list.push(post.cover_image);
    if (Array.isArray(post.gallery_images)) {
      for (const img of post.gallery_images) {
        if (img && !list.includes(img)) list.push(img);
      }
    }
    return list;
  }, [post]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % gallery.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, gallery.length]);

  if (loading) {
    return (
      <div className="site-container py-16">
        <div className="mx-auto max-w-4xl h-96 animate-pulse rounded-3xl bg-white ring-1 ring-[#E6EAEF]" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="site-container py-20 text-center">
        <p className="text-base font-bold text-[#111518] mb-4">{t('noResults')}</p>
        <Link
          to="/news"
          className="inline-flex items-center gap-2 rounded-full bg-[#FFCD05] px-5 py-2.5 text-sm font-bold text-[#111518]"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToNews')}
        </Link>
      </div>
    );
  }

  const title = pickNewsField(post.title_si, post.title_en, post.title_ta);
  const content = pickNewsField(post.content_si, post.content_en, post.content_ta);
  const youtubeId = extractYouTubeId(post.youtube_url);

  return (
    <article className="site-container py-12 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/news"
          className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#714508] ring-1 ring-[#E6EAEF] hover:bg-[#FDF8EE] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToNews')}
        </Link>

        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#E6EAEF]">
          {/* Primary Cover Photo */}
          {gallery[0] && (
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group relative block aspect-[16/9] w-full bg-[#111518] overflow-hidden cursor-zoom-in"
            >
              <img
                src={gallery[0]}
                alt={title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                <ZoomIn className="h-3.5 w-3.5 text-[#FFCD05]" />
                {gallery.length > 1 ? `1 / ${gallery.length}` : lang === 'si' ? 'විශාල කරන්න' : 'Zoom'}
              </span>
            </button>
          )}

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <CategoryBadge category={post.category} />
              {post.published_at && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#687279] tabular-nums">
                  <Calendar className="h-3.5 w-3.5 text-[#714508]" />
                  {post.published_at.slice(0, 10)}
                </span>
              )}
              {post.author_name && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#687279]">
                  <User className="h-3.5 w-3.5 text-[#714508]" />
                  {post.author_name}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111518] leading-snug">
              {title}
            </h1>

            {/* Safe plain-text paragraph rendering */}
            <div className="mt-6 space-y-4 border-t border-[#E6EAEF] pt-6 text-sm sm:text-base text-[#2E3840] leading-relaxed">
              {content
                .split(/\n{2,}/)
                .filter((p) => p.trim())
                .map((paragraph, idx) => (
                  <p key={idx} className="whitespace-pre-line">
                    {paragraph.trim()}
                  </p>
                ))}
            </div>

            {/* Responsive Privacy-Enhanced YouTube Video Player */}
            {youtubeId && (
              <div className="mt-10 border-t border-[#E6EAEF] pt-8">
                <div className="mb-4 flex items-center gap-2 text-sm font-extrabold text-[#111518]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <Youtube className="h-4 w-4" />
                  </span>
                  <span>{lang === 'si' ? 'වීඩියෝ දර්ශනය' : lang === 'ta' ? 'காணொளி' : 'Official Video'}</span>
                </div>
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#090C0E] shadow-lg ring-1 ring-[#E6EAEF]">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            )}

            {/* Multi-Image Photo Gallery Grid */}
            {gallery.length > 1 && (
              <div className="mt-10 border-t border-[#E6EAEF] pt-8">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#111518]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#FDF8EE] text-[#714508]">
                      <Images className="h-4 w-4" />
                    </span>
                    <span>
                      {lang === 'si'
                        ? `ඡායාරූප ගැලරිය (${gallery.length})`
                        : lang === 'ta'
                        ? `புகைப்பட தொகுப்பு (${gallery.length})`
                        : `Photo Gallery (${gallery.length})`}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={imgUrl + idx}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#111518] ring-1 ring-[#E6EAEF] hover:ring-[#FFCD05] transition-all cursor-zoom-in"
                    >
                      <img
                        src={imgUrl}
                        alt={`${title} - ${idx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                        <ZoomIn className="h-5 w-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && gallery[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setLightboxIdx(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute right-5 top-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + gallery.length) % gallery.length);
                  }}
                  className="absolute left-4 sm:left-8 rounded-full bg-white/15 p-3 text-white hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % gallery.length);
                  }}
                  className="absolute right-4 sm:right-8 rounded-full bg-white/15 p-3 text-white hover:bg-[#FFCD05] hover:text-[#111518] transition-colors cursor-pointer"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.img
              key={gallery[lightboxIdx]}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              src={gallery[lightboxIdx]}
              alt={`${title} - ${lightboxIdx + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-4 py-1.5 text-xs font-bold text-[#FFCD05] tabular-nums ring-1 ring-white/15">
              {lightboxIdx + 1} / {gallery.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};
