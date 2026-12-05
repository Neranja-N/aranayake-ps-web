import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Upload,
  CheckCircle2,
  AlertCircle,
  Eye,
  Star,
  X,
  Youtube,
  Images,
  MonitorSmartphone,
  Bell,
  Newspaper,
  KeyRound,
  EyeOff,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  changeAdminPassword,
  createNewsPost,
  deleteNewsPost,
  extractYouTubeId,
  fetchActiveSessions,
  fetchAdminNews,
  fetchCurrentAdmin,
  isRunningInDemoMode,
  loginAdmin,
  logoutAdmin,
  logoutAllAdminSessions,
  revokeAdminSession,
  updateNewsPost,
  uploadNewsImage,
  type NewsPayload,
} from '../services/newsApi';
import type { AdminSessionInfo, AdminUser, NewsCategory, NewsPost } from '../types';
import { CategoryBadge } from '../components/ui/CategoryBadge';
import { AdminBannersPanel } from '../components/admin/AdminBannersPanel';

const EMPTY_FORM: NewsPayload = {
  slug: '',
  category: 'news',
  title_si: '',
  title_en: '',
  title_ta: '',
  excerpt_si: '',
  excerpt_en: '',
  excerpt_ta: '',
  content_si: '',
  content_en: '',
  content_ta: '',
  cover_image: '/assets/images/news-supplier-notice.jpg',
  gallery_images: [],
  youtube_url: '',
  is_featured: false,
  status: 'published',
  published_at: new Date().toISOString().slice(0, 10),
};

export const AdminNewsPage: React.FC = () => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [editorLangTab, setEditorLangTab] = useState<'si' | 'en' | 'ta'>('si');
  const [form, setForm] = useState<NewsPayload>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [showSessions, setShowSessions] = useState(false);
  const [sessions, setSessions] = useState<AdminSessionInfo[]>([]);
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [activeTab, setActiveTab] = useState<'news' | 'banners'>('news');
  const [showPasswordPanel, setShowPasswordPanel] = useState(false);
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [showPwdChars, setShowPwdChars] = useState(false);
  const [changingPwd, setChangingPwd] = useState(false);
  const [pwdFeedback, setPwdFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const hasPermission = (perm: string) => {
    if (!user) return false;
    if (Array.isArray(user.permissions) && user.permissions.length > 0) {
      return user.permissions.includes(perm);
    }
    return user.role === 'admin';
  };

  const canPublish = hasPermission('news:publish');
  const canDelete = hasPermission('news:delete');
  const canManageBanners = hasPermission('banners:manage');
  const canEditPost = (post: NewsPost) =>
    hasPermission('news:update_any') ||
    (hasPermission('news:update_own') && user !== null && post.author_id === user.id);

  const loadSessions = async () => {
    setLoadingSessions(true);
    try {
      const list = await fetchActiveSessions();
      setSessions(list);
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Failed to load sessions.' });
    } finally {
      setLoadingSessions(false);
    }
  };

  const handleToggleSessions = async () => {
    const next = !showSessions;
    setShowSessions(next);
    if (next) {
      await loadSessions();
    }
  };

  const handleRevokeSession = async (sessionId: number, isCurrent: boolean) => {
    try {
      await revokeAdminSession(sessionId);
      if (isCurrent) {
        setUser(null);
        setPosts([]);
        setShowEditor(false);
        setShowSessions(false);
        return;
      }
      await loadSessions();
      setFeedback({ type: 'ok', msg: 'Selected session revoked server-side.' });
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Failed to revoke session.' });
    }
  };

  const handleLogoutAll = async () => {
    if (!window.confirm('Sign out and revoke ALL active sessions across all devices?')) {
      return;
    }
    try {
      await logoutAllAdminSessions();
      setUser(null);
      setPosts([]);
      setShowEditor(false);
      setShowSessions(false);
      setShowPasswordPanel(false);
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Failed to sign out all devices.' });
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdFeedback(null);
    if (newPwd.length < 12) {
      setPwdFeedback({ type: 'err', msg: 'New password must be at least 12 characters long.' });
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdFeedback({ type: 'err', msg: 'New password and confirmation do not match.' });
      return;
    }
    setChangingPwd(true);
    try {
      const res = await changeAdminPassword(currentPwd, newPwd, confirmPwd);
      setCurrentPwd('');
      setNewPwd('');
      setConfirmPwd('');
      setPwdFeedback({ type: 'ok', msg: res.message });
      if (showSessions) {
        await loadSessions();
      }
    } catch (err) {
      setPwdFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Password change failed.' });
    } finally {
      setChangingPwd(false);
    }
  };

  useEffect(() => {
    fetchCurrentAdmin()
      .then((u) => {
        if (u) {
          setUser(u);
          return fetchAdminNews().then(setPosts);
        }
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  const refreshPosts = async () => {
    const items = await fetchAdminNews();
    setPosts(items);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);
    try {
      const res = await loginAdmin(username.trim(), password);
      setUser(res.user);
      setPassword('');
      await refreshPosts();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setUser(null);
    setPosts([]);
    setShowEditor(false);
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      status: canPublish ? 'published' : 'draft',
      is_featured: false,
      published_at: new Date().toISOString().slice(0, 10),
    });
    setEditorLangTab('si');
    setFeedback(null);
    setShowEditor(true);
  };

  const openEdit = (post: NewsPost) => {
    setEditingId(post.id);
    const existingGallery = Array.isArray(post.gallery_images) ? [...post.gallery_images] : [];
    if (post.cover_image && !existingGallery.includes(post.cover_image)) {
      existingGallery.unshift(post.cover_image);
    }
    setForm({
      slug: post.slug,
      category: post.category,
      title_si: post.title_si,
      title_en: post.title_en || '',
      title_ta: post.title_ta || '',
      excerpt_si: post.excerpt_si || '',
      excerpt_en: post.excerpt_en || '',
      excerpt_ta: post.excerpt_ta || '',
      content_si: post.content_si || '',
      content_en: post.content_en || '',
      content_ta: post.content_ta || '',
      cover_image: post.cover_image || existingGallery[0] || '/assets/images/news-supplier-notice.jpg',
      gallery_images: existingGallery,
      youtube_url: post.youtube_url || '',
      is_featured: Boolean(post.is_featured),
      status: post.status,
      published_at: post.published_at
        ? post.published_at.slice(0, 10)
        : new Date().toISOString().slice(0, 10),
    });
    setEditorLangTab('si');
    setFeedback(null);
    setShowEditor(true);
  };

  const handleMultiImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remainingSlots = Math.max(0, 10 - form.gallery_images.length);
    const toUpload = files.slice(0, remainingSlots);
    if (toUpload.length === 0) {
      setFeedback({ type: 'err', msg: 'Maximum 10 gallery images allowed per post.' });
      return;
    }

    setUploading(true);
    setFeedback(null);
    try {
      const uploadedUrls: string[] = [];
      for (const file of toUpload) {
        const url = await uploadNewsImage(file);
        uploadedUrls.push(url);
      }
      setForm((prev) => {
        const merged = [...prev.gallery_images];
        for (const u of uploadedUrls) {
          if (!merged.includes(u)) merged.push(u);
        }
        const cover =
          prev.cover_image && prev.cover_image !== '/assets/images/news-supplier-notice.jpg'
            ? prev.cover_image
            : uploadedUrls[0] || prev.cover_image;
        return { ...prev, cover_image: cover, gallery_images: merged };
      });
      setFeedback({
        type: 'ok',
        msg: `${uploadedUrls.length} image(s) verified, re-encoded safely & added to gallery.`,
      });
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Image upload failed.' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const removeGalleryImage = (url: string) => {
    setForm((prev) => {
      const next = prev.gallery_images.filter((i) => i !== url);
      const nextCover =
        prev.cover_image === url ? next[0] || '/assets/images/news-supplier-notice.jpg' : prev.cover_image;
      return { ...prev, gallery_images: next, cover_image: nextCover };
    });
  };

  const setAsCover = (url: string) => {
    setForm((prev) => ({ ...prev, cover_image: url }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      if (editingId) {
        await updateNewsPost(editingId, form);
        setFeedback({ type: 'ok', msg: 'ප්‍රවෘත්තිය සාර්ථකව යාවත්කාලීන කරන ලදී / News post updated.' });
      } else {
        await createNewsPost(form);
        setFeedback({ type: 'ok', msg: 'නව ප්‍රවෘත්තිය සාර්ථකව ප්‍රකාශයට පත් කරන ලදී / News post published.' });
      }
      await refreshPosts();
      setShowEditor(false);
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Save failed.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('මෙම ප්‍රවෘත්තිය මකා දැමීමට ඔබට විශ්වාසද? / Delete this post permanently?')) {
      return;
    }
    try {
      await deleteNewsPost(id);
      await refreshPosts();
      setFeedback({ type: 'ok', msg: 'News post deleted.' });
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Delete failed.' });
    }
  };

  if (checkingAuth) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center text-sm text-[#525C65]">
        Checking secure staff session...
      </div>
    );
  }

  // LOGIN VIEW
  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-[#E6EAEF]">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111518] text-[#FFCD05] mb-3">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-extrabold text-[#111518]">
              කාර්ය මණ්ඩල ප්‍රවෘත්ති පාලන පුවරුව
            </h1>
            <p className="mt-1 text-xs text-[#525C65]">
              Aranayake PS Staff News CMS — OWASP ASVS v5.0 L3 (Server-Side Sessions, RBAC &amp; Session-Bound CSRF)
            </p>
          </div>

          {authError && (
            <div className="mb-4 flex items-start gap-2 rounded-xl bg-red-50 p-3.5 text-xs font-medium text-red-900 ring-1 ring-red-200">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1.5">Username</label>
              <input
                required
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1.5">Password</label>
              <input
                required
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="w-full rounded-xl bg-[#FFCD05] py-3 text-sm font-extrabold text-[#111518] hover:bg-[#F7B500] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {signingIn ? 'Verifying...' : 'Sign In to News Portal'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const previewYouTubeId = extractYouTubeId(form.youtube_url);

  // AUTHENTICATED NEWS CMS DASHBOARD
  return (
    <div className="site-container py-10">
      {/* Header Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-3xl bg-[#111518] p-6 sm:p-7 text-white sm:flex-row sm:items-center sm:justify-between shadow-lg">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFCD05]">
            <ShieldCheck className="h-4 w-4" />
            {isRunningInDemoMode()
              ? 'Local Offline Preview Mode (Browser Storage)'
              : 'Connected to Live Hardened MySQL + PHP 8.3 API'}
          </div>
          <h1 className="mt-1 text-2xl font-extrabold">
            ප්‍රවෘත්ති කළමනාකරණ පුවරුව — News CMS
          </h1>
          <p className="text-xs text-white/70">
            Signed in as {user.full_name} ({user.username}) • Role: <span className="uppercase font-bold text-[#FFCD05]">{user.role}</span> • 15m idle / 4h max session
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isRunningInDemoMode() && (
            <>
              <button
                type="button"
                onClick={() => {
                  setShowPasswordPanel((v) => !v);
                  setPwdFeedback(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
              >
                <KeyRound className="h-4 w-4 text-[#FFCD05]" />
                Password
              </button>
              <button
                type="button"
                onClick={handleToggleSessions}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
              >
                <MonitorSmartphone className="h-4 w-4 text-[#FFCD05]" />
                Sessions
              </button>
            </>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* CMS Section Switcher: News & Notices | Popups & Banners Studio */}
      {canManageBanners && (
        <div className="mb-7 inline-flex items-center gap-1.5 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-[#E8DACB]">
          <button
            type="button"
            onClick={() => setActiveTab('news')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === 'news'
                ? 'bg-[#111518] text-[#FFCD05] shadow-sm'
                : 'text-[#525C65] hover:bg-[#FDF8EE] hover:text-[#714508]'
            }`}
          >
            <Newspaper className="h-4 w-4" />
            <span>ප්‍රවෘත්ති සහ නිවේදන (News CMS)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('banners')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === 'banners'
                ? 'bg-[#111518] text-[#FFCD05] shadow-sm'
                : 'text-[#525C65] hover:bg-[#FDF8EE] hover:text-[#714508]'
            }`}
          >
            <Bell className="h-4 w-4" />
            <span>Popups &amp; Banners Studio</span>
          </button>
        </div>
      )}

      {/* OWASP ASVS v5.0 Level 3 Change Password Panel */}
      {showPasswordPanel && !isRunningInDemoMode() && (
        <form
          onSubmit={handleChangePassword}
          className="mb-8 rounded-3xl bg-white p-6 shadow-md ring-1 ring-[#FFCD05]/70"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6EAEF]">
            <div>
              <h2 className="text-sm font-extrabold text-[#111518] flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-[#714508]" />
                Change Staff Password (OWASP ASVS v5.0 L3)
              </h2>
              <p className="text-xs text-[#525C65] mt-0.5">
                Use 12–128 characters (passphrases with spaces supported). All other active sessions will be signed out immediately.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPwdChars((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#525C65] hover:bg-[#F2F4F7] cursor-pointer"
              >
                {showPwdChars ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showPwdChars ? 'Hide' : 'Show'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPasswordPanel(false)}
                className="rounded-lg p-1.5 text-[#525C65] hover:bg-[#F2F4F7] cursor-pointer"
                aria-label="Close change password"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {pwdFeedback && (
            <div
              className={`mt-4 flex items-center gap-2 rounded-xl p-3.5 text-xs font-bold ring-1 ${
                pwdFeedback.type === 'ok'
                  ? 'bg-emerald-50 text-emerald-900 ring-emerald-200'
                  : 'bg-red-50 text-red-900 ring-red-200'
              }`}
            >
              {pwdFeedback.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{pwdFeedback.msg}</span>
            </div>
          )}

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">Current Password</label>
              <input
                required
                type={showPwdChars ? 'text' : 'password'}
                autoComplete="current-password"
                value={currentPwd}
                onChange={(e) => setCurrentPwd(e.target.value)}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">
                New Password{' '}
                <span className={newPwd.length >= 12 ? 'text-emerald-700' : 'text-[#687279]'}>
                  ({newPwd.length}/12+ chars)
                </span>
              </label>
              <input
                required
                minLength={12}
                maxLength={128}
                type={showPwdChars ? 'text' : 'password'}
                autoComplete="new-password"
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">Confirm New Password</label>
              <input
                required
                minLength={12}
                maxLength={128}
                type={showPwdChars ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmPwd}
                onChange={(e) => setConfirmPwd(e.target.value)}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              disabled={changingPwd}
              className="rounded-full bg-[#FFCD05] px-6 py-2.5 text-xs font-extrabold text-[#111518] shadow-sm hover:bg-[#F7B500] disabled:opacity-60 cursor-pointer"
            >
              {changingPwd ? 'Updating & Rotating Session...' : 'Update Password Securely'}
            </button>
          </div>
        </form>
      )}

      {/* OWASP ASVS v5.0 V7.4 Active Sessions Panel */}
      {showSessions && !isRunningInDemoMode() && (
        <div className="mb-8 rounded-3xl bg-white p-6 shadow-md ring-1 ring-[#E8DACB]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6EAEF]">
            <div>
              <h2 className="text-sm font-extrabold text-[#111518] flex items-center gap-2">
                <MonitorSmartphone className="h-4 w-4 text-[#714508]" />
                Active Server-Side Sessions (OWASP ASVS v5.0 L3)
              </h2>
              <p className="text-xs text-[#525C65] mt-0.5">
                Max 3 concurrent sessions • Auto-expires after 15 min idle or 4 hours total.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLogoutAll}
                className="rounded-full bg-red-50 px-3.5 py-1.5 text-xs font-bold text-red-700 ring-1 ring-red-200 hover:bg-red-100 cursor-pointer"
              >
                Sign Out All Devices
              </button>
              <button
                type="button"
                onClick={() => setShowSessions(false)}
                className="rounded-lg p-1.5 text-[#525C65] hover:bg-[#F2F4F7] cursor-pointer"
                aria-label="Close sessions"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {loadingSessions ? (
            <div className="py-6 text-center text-xs text-[#687279]">Loading active sessions...</div>
          ) : sessions.length === 0 ? (
            <div className="py-6 text-center text-xs text-[#687279]">No active sessions found.</div>
          ) : (
            <div className="mt-4 divide-y divide-[#E6EAEF]">
              {sessions.map((s) => (
                <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                  <div>
                    <div className="font-bold text-[#111518] flex items-center gap-2">
                      <span>{s.device}</span>
                      {s.is_current && (
                        <span className="rounded-full bg-[#FDF8EE] px-2 py-0.5 text-[10px] font-extrabold text-[#714508] ring-1 ring-[#FFCD05]">
                          Current Session
                        </span>
                      )}
                    </div>
                    <div className="text-[#687279] mt-0.5 tabular-nums">
                      Started: {s.created_at} • Last Active: {s.last_seen_at} • Expires: {s.expires_at}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRevokeSession(s.id, s.is_current)}
                    className="rounded-lg px-3 py-1.5 font-bold text-red-700 hover:bg-red-50 ring-1 ring-red-200 cursor-pointer"
                  >
                    {s.is_current ? 'Sign Out' : 'Revoke'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'banners' && canManageBanners ? (
        <AdminBannersPanel />
      ) : (
        <>
          {/* News CMS Action Header (Matches Popups & Banners Studio Layout) */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#111518] flex items-center gap-2">
                <Newspaper className="h-5 w-5 text-[#714508]" />
                ප්‍රවෘත්ති සහ නිවේදන — News &amp; Notices CMS
              </h2>
              <p className="text-xs text-[#525C65] mt-0.5">
                Publish trilingual council news, public notices, tenders, and development updates with galleries &amp; YouTube videos.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFCD05] px-5 py-2.5 text-xs font-extrabold text-[#111518] shadow-sm hover:bg-[#F7B500] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              නව ප්‍රවෘත්තියක් එක් කරන්න (New Post)
            </button>
          </div>

          {feedback && (
            <div
              className={`mb-6 flex items-center gap-2 rounded-xl p-4 text-xs font-bold ring-1 ${
                feedback.type === 'ok'
                  ? 'bg-emerald-50 text-emerald-900 ring-emerald-200'
                  : 'bg-red-50 text-red-900 ring-red-200'
              }`}
            >
              {feedback.type === 'ok' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
              <span>{feedback.msg}</span>
            </div>
          )}

          {/* Create / Edit Post Form */}
      {showEditor && (
        <form
          onSubmit={handleSave}
          className="mb-10 rounded-3xl bg-white p-6 sm:p-8 shadow-lg ring-1 ring-[#FFCD05]"
        >
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E6EAEF]">
            <h2 className="text-lg font-extrabold text-[#111518]">
              {editingId ? 'Edit News Post' : 'Create New News / Notice Post'}
            </h2>
            <button
              type="button"
              onClick={() => setShowEditor(false)}
              className="rounded-lg px-3 py-1.5 text-xs font-bold text-[#687279] hover:bg-[#F2F4F7] hover:text-[#111518] cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as NewsCategory })}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3 py-2.5 text-sm"
              >
                <option value="news">ප්‍රවෘත්ති (News)</option>
                <option value="notice">නිවේදන (Notice)</option>
                <option value="tender">ටෙන්ඩර් (Tender)</option>
                <option value="project">ව්‍යාපෘති (Project)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as 'draft' | 'published' })}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3 py-2.5 text-sm"
              >
                {canPublish && <option value="published">Published (Live)</option>}
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">Publish Date</label>
              <input
                type="date"
                value={form.published_at || ''}
                onChange={(e) => setForm({ ...form, published_at: e.target.value })}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">URL Slug (English)</label>
              <input
                type="text"
                placeholder="e.g. new-road-project-2026"
                value={form.slug || ''}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          {/* Language Tabs */}
          <div className="mb-4 flex items-center gap-2 border-b border-[#E6EAEF] pb-3">
            {(['si', 'en', 'ta'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setEditorLangTab(code)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                  editorLangTab === code
                    ? 'bg-[#111518] text-[#FFCD05]'
                    : 'bg-[#F8FAFC] text-[#525C65] hover:bg-[#FDF8EE]'
                }`}
              >
                {code === 'si' ? 'සිංහල (Required)' : code === 'en' ? 'English (Optional)' : 'தமிழ் (Optional)'}
              </button>
            ))}
          </div>

          {editorLangTab === 'si' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">සිංහල සිරස්තලය (Title SI) *</label>
                <input
                  required
                  type="text"
                  maxLength={240}
                  value={form.title_si}
                  onChange={(e) => setForm({ ...form, title_si: e.target.value })}
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">කෙටි සාරාංශය (Excerpt SI)</label>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={form.excerpt_si}
                  onChange={(e) => setForm({ ...form, excerpt_si: e.target.value })}
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">සම්පූර්ණ විස්තරය (Content SI) *</label>
                <textarea
                  required
                  rows={5}
                  value={form.content_si}
                  onChange={(e) => setForm({ ...form, content_si: e.target.value })}
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          )}

          {editorLangTab === 'en' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">English Title</label>
                <input
                  type="text"
                  maxLength={240}
                  value={form.title_en}
                  onChange={(e) => setForm({ ...form, title_en: e.target.value })}
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">English Excerpt</label>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={form.excerpt_en}
                  onChange={(e) => setForm({ ...form, excerpt_en: e.target.value })}
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">English Content</label>
                <textarea
                  rows={5}
                  value={form.content_en}
                  onChange={(e) => setForm({ ...form, content_en: e.target.value })}
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          )}

          {editorLangTab === 'ta' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">தமிழ் தலைப்பு (Tamil Title)</label>
                <input
                  type="text"
                  maxLength={240}
                  value={form.title_ta}
                  onChange={(e) => setForm({ ...form, title_ta: e.target.value })}
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">சுருக்கம் (Tamil Excerpt)</label>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={form.excerpt_ta}
                  onChange={(e) => setForm({ ...form, excerpt_ta: e.target.value })}
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">முழு விபரம் (Tamil Content)</label>
                <textarea
                  rows={5}
                  value={form.content_ta}
                  onChange={(e) => setForm({ ...form, content_ta: e.target.value })}
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          )}

          {/* Multi-Image Gallery & Cover Uploader */}
          <div className="mt-6 rounded-2xl bg-[#F8FAFC] p-5 ring-1 ring-[#E6EAEF] space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF8EE] text-[#714508]">
                  <Images className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-extrabold text-[#111518]">
                    Photo Gallery — Upload Multiple Images ({form.gallery_images.length} / 10)
                  </div>
                  <div className="text-[11px] text-[#687279]">
                    JPEG, PNG, or WebP (max 5 MB each). Click the star icon to pick the main cover photo.
                  </div>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 rounded-xl bg-[#111518] px-4 py-2.5 text-xs font-bold text-[#FFCD05] hover:bg-[#20282E] cursor-pointer shrink-0">
                <Upload className="h-4 w-4" />
                <span>{uploading ? 'Uploading...' : 'Add Photos (Multiple)'}</span>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleMultiImageUpload}
                  className="hidden"
                />
              </label>
            </div>

            {form.gallery_images.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
                {form.gallery_images.map((imgUrl) => {
                  const isCover = form.cover_image === imgUrl;
                  return (
                    <div
                      key={imgUrl}
                      className={`group relative overflow-hidden rounded-xl aspect-[4/3] bg-[#111518] ring-2 ${
                        isCover ? 'ring-[#FFCD05]' : 'ring-[#E6EAEF]'
                      }`}
                    >
                      <img src={imgUrl} alt="Gallery item" className="h-full w-full object-cover" />
                      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-1.5 bg-gradient-to-b from-black/60 to-transparent">
                        <button
                          type="button"
                          onClick={() => setAsCover(imgUrl)}
                          title="Set as main cover image"
                          className={`rounded-full p-1 cursor-pointer ${
                            isCover ? 'bg-[#FFCD05] text-[#111518]' : 'bg-black/50 text-white hover:bg-[#FFCD05] hover:text-[#111518]'
                          }`}
                        >
                          <Star className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeGalleryImage(imgUrl)}
                          title="Remove image"
                          className="rounded-full bg-black/60 p-1 text-white hover:bg-red-600 cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                      {isCover && (
                        <span className="absolute bottom-1.5 left-1.5 rounded bg-[#FFCD05] px-1.5 py-0.5 text-[10px] font-extrabold text-[#111518]">
                          Cover
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* YouTube Video Link Input + Live Preview */}
          <div className="mt-5 rounded-2xl bg-[#F8FAFC] p-5 ring-1 ring-[#E6EAEF] space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#111518]">
              <Youtube className="h-4 w-4 text-red-600" />
              <span>YouTube Video Link (Optional)</span>
            </div>
            <input
              type="url"
              placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
              value={form.youtube_url}
              onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
              className="w-full rounded-xl border border-[#E6EAEF] bg-white px-3.5 py-2.5 text-sm focus:border-[#FFCD05] focus:outline-none"
            />
            {form.youtube_url.trim() !== '' && !previewYouTubeId && (
              <p className="text-[11px] font-semibold text-red-600">
                Please enter a valid YouTube link (youtube.com/watch?v=... or youtu.be/...).
              </p>
            )}
            {previewYouTubeId && (
              <div className="max-w-md overflow-hidden rounded-xl aspect-video bg-black ring-1 ring-[#E6EAEF]">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${previewYouTubeId}?rel=0`}
                  title="YouTube Preview"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#2E3840] cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                className="h-4 w-4 rounded border-[#E6EAEF] accent-[#714508]"
              />
              Feature this post at top of Home Page
            </label>

            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#FFCD05] px-7 py-3 text-sm font-extrabold text-[#111518] hover:bg-[#F7B500] disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : editingId ? 'Update News Post' : 'Publish News Post'}
            </button>
          </div>
        </form>
      )}

      {/* News Posts Management Table */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#E6EAEF]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E6EAEF] text-xs text-[#525C65]">
              <tr>
                <th className="px-5 py-3.5 font-bold">Title (Sinhala / English)</th>
                <th className="px-5 py-3.5 font-bold">Media</th>
                <th className="px-5 py-3.5 font-bold">Category</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold">Date</th>
                <th className="px-5 py-3.5 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EAEF]">
              {posts.map((post) => {
                const photoCount = Array.isArray(post.gallery_images)
                  ? post.gallery_images.length
                  : post.cover_image
                  ? 1
                  : 0;
                return (
                  <tr key={post.id} className="hover:bg-[#FDFCFB]">
                    <td className="px-5 py-4">
                      <div className="font-bold text-[#111518] line-clamp-1">{post.title_si}</div>
                      {post.title_en && (
                        <div className="text-xs text-[#687279] line-clamp-1">{post.title_en}</div>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold">
                        {photoCount > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-[#FDF8EE] px-2 py-0.5 text-[#714508]">
                            <Images className="h-3 w-3" />
                            {photoCount}
                          </span>
                        )}
                        {post.youtube_url && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-red-50 px-2 py-0.5 text-red-700">
                            <Youtube className="h-3 w-3" />
                            YT
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <CategoryBadge category={post.category} />
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          post.status === 'published'
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#687279] tabular-nums">
                      {post.published_at ? post.published_at.slice(0, 10) : '—'}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {post.status === 'published' && (
                          <Link
                            to={`/news/${post.slug}`}
                            className="rounded-lg p-2 text-[#525C65] hover:bg-[#F8FAFC] hover:text-[#111518]"
                            title="View live"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        )}
                        {canEditPost(post) && (
                          <button
                            type="button"
                            onClick={() => openEdit(post)}
                            className="rounded-lg p-2 text-[#714508] hover:bg-[#FDF8EE] cursor-pointer"
                            title="Edit"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => handleDelete(post.id)}
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}
    </div>
  );
};
