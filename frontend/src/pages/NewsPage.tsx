import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, ArrowRight, Newspaper, Images, Youtube } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { CategoryBadge } from '../components/ui/CategoryBadge';
import { fetchPublicNews, getCachedPublicNews } from '../services/newsApi';
import type { NewsCategory, NewsPost } from '../types';

export const NewsPage: React.FC = () => {
  const { t, pickNewsField } = useLanguage();
  const [category, setCategory] = useState<NewsCategory | ''>('');
  const [search, setSearch] = useState('');
  const initialCached = getCachedPublicNews({ category: '', search: '', limit: 24 });
  const [posts, setPosts] = useState<NewsPost[]>(initialCached?.items || []);
  const [loading, setLoading] = useState(!initialCached);

  useEffect(() => {
    let active = true;
    const cached = getCachedPublicNews({ category, search, limit: 24 });
    if (cached) {
      setPosts(cached.items);
      setLoading(false);
    } else {
      setLoading(true);
    }

    const delay = search.trim() ? 180 : 0;
    const timer = setTimeout(() => {
      fetchPublicNews({ category, search, limit: 24 })
        .then((res) => {
          if (active) setPosts(res.items);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, delay);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [category, search]);

  const categories: { id: NewsCategory | ''; label: string }[] = [
    { id: '', label: t('catAll') },
    { id: 'news', label: t('catNews') },
    { id: 'notice', label: t('catNotice') },
    { id: 'tender', label: t('catTender') },
    { id: 'project', label: t('catProject') },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t('siteName')}
        title={t('latestNewsTitle')}
        subtitle={t('latestNewsSubtitle')}
        breadcrumbCurrent={t('navNews')}
      />

      <section className="site-container py-12">
        {/* Category Filters & Search */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id || 'all'}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  category === cat.id
                    ? 'bg-[#111518] text-[#FFCD05]'
                    : 'bg-white text-[#525C65] ring-1 ring-[#EDEFF2] hover:bg-[#FDF8EE]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687279]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`${t('searchButton')}...`}
              className="w-full rounded-xl border border-[#EDEFF2] bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#FFCD05] focus:outline-none"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-96 animate-pulse rounded-2xl bg-white ring-1 ring-[#EDEFF2]" />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl bg-white p-14 text-center ring-1 ring-[#EDEFF2]">
            <Newspaper className="mx-auto h-10 w-10 text-[#687279] mb-3" />
            <p className="text-sm font-semibold text-[#525C65]">{t('noResults')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/news/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-[#EDEFF2] hover:ring-[#FFCD05] hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111518]">
                  <img
                    src={post.cover_image || '/assets/images/news-supplier-notice.jpg'}
                    alt={pickNewsField(post.title_si, post.title_en, post.title_ta)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
                    <CategoryBadge category={post.category} />
                  </div>
                  <div className="absolute right-3 bottom-3 flex items-center gap-1.5">
                    {Array.isArray(post.gallery_images) && post.gallery_images.length > 1 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
                        <Images className="h-3 w-3 text-[#FFCD05]" />
                        {post.gallery_images.length}
                      </span>
                    )}
                    {post.youtube_url && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-600/90 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
                        <Youtube className="h-3 w-3" />
                        Video
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs text-[#687279] tabular-nums mb-2">
                    <Calendar className="h-3.5 w-3.5 text-[#714508]" />
                    <span>{post.published_at ? post.published_at.slice(0, 10) : ''}</span>
                  </div>
                  <h2 className="text-base font-extrabold text-[#111518] group-hover:text-[#714508] transition-colors line-clamp-2">
                    {pickNewsField(post.title_si, post.title_en, post.title_ta)}
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#525C65] line-clamp-3 flex-1 leading-relaxed">
                    {pickNewsField(post.excerpt_si, post.excerpt_en, post.excerpt_ta)}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#714508]">
                    <span>{t('readMore')}</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
