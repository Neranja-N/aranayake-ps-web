import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CategoryBadge } from '../components/ui/CategoryBadge';
import { fetchPublicNewsBySlug } from '../services/newsApi';
import type { NewsPost } from '../types';

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, pickNewsField } = useLanguage();
  const [post, setPost] = useState<NewsPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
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

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="h-96 animate-pulse rounded-3xl bg-white ring-1 ring-[#EDEFF2]" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-base font-bold text-[#111518] mb-4">{t('noResults')}</p>
        <Link
          to="/news"
          className="inline-flex items-center gap-2 rounded-xl bg-[#FFCD05] px-5 py-2.5 text-sm font-bold text-[#111518]"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToNews')}
        </Link>
      </div>
    );
  }

  const title = pickNewsField(post.title_si, post.title_en, post.title_ta);
  const content = pickNewsField(post.content_si, post.content_en, post.content_ta);

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/news"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#714508] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('backToNews')}
      </Link>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#EDEFF2]">
        {post.cover_image && (
          <div className="aspect-[16/9] w-full bg-[#111518]">
            <img
              src={post.cover_image}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <CategoryBadge category={post.category} />
            {post.published_at && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#687279] tabular-nums">
                <Calendar className="h-3.5 w-3.5 text-[#714508]" />
                {post.published_at.slice(0, 10)}
              </span>
            )}
            {post.author_name && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#687279]">
                <User className="h-3.5 w-3.5 text-[#714508]" />
                {post.author_name}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111518] leading-snug">
            {title}
          </h1>

          {/* Plain-text paragraph rendering (zero unsafe innerHTML — strict XSS protection) */}
          <div className="mt-6 space-y-4 border-t border-[#EDEFF2] pt-6 text-sm sm:text-base text-[#2E3840] leading-relaxed">
            {content
              .split(/\n{2,}/)
              .filter((p) => p.trim())
              .map((paragraph, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {paragraph.trim()}
                </p>
              ))}
          </div>
        </div>
      </div>
    </article>
  );
};
