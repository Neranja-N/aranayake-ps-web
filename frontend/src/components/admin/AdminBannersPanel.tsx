import React, { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  CheckCircle2,
  AlertCircle,
  Megaphone,
  Bell,
  LayoutTemplate,
  Power,
  X,
} from 'lucide-react';
import {
  createBanner,
  deleteBanner,
  fetchAdminBanners,
  updateBanner,
  uploadBannerImage,
  type BannerPayload,
} from '../../services/bannerApi';
import type { BannerDisplayMode, BannerFrequency, PopupBanner } from '../../types';

const EMPTY_BANNER: BannerPayload = {
  display_mode: 'popup',
  badge_si: 'විශේෂ නිවේදනය',
  badge_en: 'Special Announcement',
  badge_ta: 'சிறப்பு அறிவிப்பு',
  title_si: '',
  title_en: '',
  title_ta: '',
  subtitle_si: '',
  subtitle_en: '',
  subtitle_ta: '',
  image_url: '/assets/images/banner-tax-discount-10.jpg',
  cta_label_si: 'වැඩි විස්තර',
  cta_label_en: 'Learn More',
  cta_label_ta: 'மேலும் அறிக',
  cta_url: '/pay-online',
  frequency: 'session',
  priority: 10,
  starts_at: '',
  ends_at: '',
  is_active: true,
};

const MODE_LABELS: Record<BannerDisplayMode, string> = {
  popup: 'Spotlight Popup',
  ribbon: 'Top Ribbon',
};

export const AdminBannersPanel: React.FC = () => {
  const [banners, setBanners] = useState<PopupBanner[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [langTab, setLangTab] = useState<'si' | 'en' | 'ta'>('si');
  const [form, setForm] = useState<BannerPayload>(EMPTY_BANNER);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const loadBanners = async () => {
    setLoading(true);
    try {
      const items = await fetchAdminBanners();
      setBanners(items);
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Failed to load banners.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBanners();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_BANNER });
    setLangTab('si');
    setFeedback(null);
    setShowForm(true);
  };

  const openEdit = (b: PopupBanner) => {
    setEditingId(b.id);
    setForm({
      display_mode: b.display_mode,
      badge_si: b.badge_si || '',
      badge_en: b.badge_en || '',
      badge_ta: b.badge_ta || '',
      title_si: b.title_si || '',
      title_en: b.title_en || '',
      title_ta: b.title_ta || '',
      subtitle_si: b.subtitle_si || '',
      subtitle_en: b.subtitle_en || '',
      subtitle_ta: b.subtitle_ta || '',
      image_url: b.image_url || '',
      cta_label_si: b.cta_label_si || '',
      cta_label_en: b.cta_label_en || '',
      cta_label_ta: b.cta_label_ta || '',
      cta_url: b.cta_url || '',
      frequency: b.frequency,
      priority: b.priority,
      starts_at: b.starts_at ? b.starts_at.slice(0, 10) : '',
      ends_at: b.ends_at ? b.ends_at.slice(0, 10) : '',
      is_active: Boolean(b.is_active),
    });
    setLangTab('si');
    setFeedback(null);
    setShowForm(true);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setFeedback(null);
    try {
      const url = await uploadBannerImage(file);
      setForm((prev) => ({ ...prev, image_url: url }));
      setFeedback({ type: 'ok', msg: 'Banner image verified, auto-optimized (1200px) & ready.' });
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Banner upload failed.' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      if (editingId) {
        await updateBanner(editingId, form);
        setFeedback({ type: 'ok', msg: 'Banner updated successfully.' });
      } else {
        await createBanner(form);
        setFeedback({ type: 'ok', msg: 'New popup/announcement banner created.' });
      }
      setShowForm(false);
      await loadBanners();
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Save failed.' });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (b: PopupBanner) => {
    try {
      await updateBanner(b.id, {
        display_mode: b.display_mode,
        badge_si: b.badge_si || '',
        badge_en: b.badge_en || '',
        badge_ta: b.badge_ta || '',
        title_si: b.title_si || '',
        title_en: b.title_en || '',
        title_ta: b.title_ta || '',
        subtitle_si: b.subtitle_si || '',
        subtitle_en: b.subtitle_en || '',
        subtitle_ta: b.subtitle_ta || '',
        image_url: b.image_url || '',
        cta_label_si: b.cta_label_si || '',
        cta_label_en: b.cta_label_en || '',
        cta_label_ta: b.cta_label_ta || '',
        cta_url: b.cta_url || '',
        frequency: b.frequency,
        priority: b.priority,
        starts_at: b.starts_at ? b.starts_at.slice(0, 10) : '',
        ends_at: b.ends_at ? b.ends_at.slice(0, 10) : '',
        is_active: !b.is_active,
      });
      await loadBanners();
      setFeedback({
        type: 'ok',
        msg: !b.is_active ? 'Banner activated on website.' : 'Banner paused (hidden from public).',
      });
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Status update failed.' });
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this popup banner permanently?')) return;
    try {
      await deleteBanner(id);
      await loadBanners();
      setFeedback({ type: 'ok', msg: 'Banner deleted.' });
    } catch (err) {
      setFeedback({ type: 'err', msg: err instanceof Error ? err.message : 'Delete failed.' });
    }
  };

  return (
    <div>
      {/* Action Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#111518] flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#714508]" />
            Popups &amp; Announcement Banners Studio
          </h2>
          <p className="text-xs text-[#525C65] mt-0.5">
            Create Spotlight Popups or Top Announcement Ribbons with auto-optimized images &amp; date scheduling.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#FFCD05] px-5 py-2.5 text-xs font-extrabold text-[#111518] shadow-sm hover:bg-[#F7B500] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          නව බැනරයක් එක් කරන්න (New Banner)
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

      {/* Create / Edit Banner Form */}
      {showForm && (
        <form
          onSubmit={handleSave}
          className="mb-8 rounded-3xl bg-white p-6 sm:p-8 shadow-lg ring-1 ring-[#FFCD05]"
        >
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E6EAEF]">
            <h3 className="text-base font-extrabold text-[#111518]">
              {editingId ? 'Edit Banner / Popup' : 'Create New Popup or Announcement Banner'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-1.5 text-[#525C65] hover:bg-[#F2F4F7] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Core Configuration Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-6">
            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">Display Mode</label>
              <select
                value={form.display_mode}
                onChange={(e) => setForm({ ...form, display_mode: e.target.value as BannerDisplayMode })}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3 py-2.5 text-sm"
              >
                <option value="popup">Spotlight Popup Modal</option>
                <option value="ribbon">Top Announcement Ribbon</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">Display Frequency</label>
              <select
                value={form.frequency}
                onChange={(e) => setForm({ ...form, frequency: e.target.value as BannerFrequency })}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3 py-2.5 text-sm"
              >
                <option value="session">Once per Session</option>
                <option value="daily">Once per Day</option>
                <option value="always">Every Page Load</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">Priority (1 = First)</label>
              <input
                type="number"
                min={1}
                max={99}
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: Math.max(1, Math.min(99, Number(e.target.value) || 10)) })
                }
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">Start Date (Optional)</label>
              <input
                type="date"
                value={form.starts_at}
                onChange={(e) => setForm({ ...form, starts_at: e.target.value })}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">End Date (Optional)</label>
              <input
                type="date"
                value={form.ends_at}
                onChange={(e) => setForm({ ...form, ends_at: e.target.value })}
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          {/* Optimized Image Upload + Preview (for Popup & Corner modes) */}
          {form.display_mode !== 'ribbon' && (
            <div className="mb-6 rounded-2xl bg-[#FDF8EE] p-4 ring-1 ring-[#E8DACB]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <div className="text-xs font-extrabold text-[#714508]">
                    Optimized Banner Image (16:9 Landscape — Auto-Resized to 1200px)
                  </div>
                  <div className="text-[11px] text-[#525C65]">
                    JPEG, PNG, or WebP up to 5 MB • Re-encoded &amp; EXIF-stripped on server (ASVS v5.0 L3).
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, image_url: '/assets/images/banner-tax-discount-10.jpg' })}
                    className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#714508] ring-1 ring-[#E8DACB] hover:bg-[#FFCD05]/20 cursor-pointer"
                  >
                    Sample: 10% Tax
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, image_url: '/assets/images/banner-new-year-2027.jpg' })}
                    className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#714508] ring-1 ring-[#E8DACB] hover:bg-[#FFCD05]/20 cursor-pointer"
                  >
                    Sample: New Year 2027
                  </button>
                  <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#111518] px-4 py-2 text-xs font-bold text-[#FFCD05] hover:bg-[#20282E] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploading ? 'Optimizing...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {form.image_url && (
                <div className="relative max-w-md overflow-hidden rounded-xl ring-1 ring-[#E8DACB] bg-[#111518]">
                  <img
                    src={form.image_url}
                    alt="Banner preview"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, image_url: '' })}
                    className="absolute right-2 top-2 rounded-full bg-[#111518]/75 p-1 text-white hover:bg-red-600 cursor-pointer"
                    title="Remove image"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Trilingual Text Tabs */}
          <div className="mb-4 flex items-center gap-2 border-b border-[#E6EAEF] pb-3">
            {(['si', 'en', 'ta'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLangTab(code)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                  langTab === code
                    ? 'bg-[#111518] text-[#FFCD05]'
                    : 'bg-[#F8FAFC] text-[#525C65] hover:bg-[#FDF8EE]'
                }`}
              >
                {code === 'si' ? 'සිංහල (Required)' : code === 'en' ? 'English' : 'தமிழ்'}
              </button>
            ))}
          </div>

          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">
                  Badge Label ({langTab.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={langTab === 'si' ? form.badge_si : langTab === 'en' ? form.badge_en : form.badge_ta}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      ...(langTab === 'si'
                        ? { badge_si: e.target.value }
                        : langTab === 'en'
                          ? { badge_en: e.target.value }
                          : { badge_ta: e.target.value }),
                    })
                  }
                  placeholder="e.g. විශේෂ නිවේදනය"
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">
                  Button Label ({langTab.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={
                    langTab === 'si' ? form.cta_label_si : langTab === 'en' ? form.cta_label_en : form.cta_label_ta
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      ...(langTab === 'si'
                        ? { cta_label_si: e.target.value }
                        : langTab === 'en'
                          ? { cta_label_en: e.target.value }
                          : { cta_label_ta: e.target.value }),
                    })
                  }
                  placeholder="e.g. මාර්ගගතව ගෙවන්න"
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2E3840] mb-1">
                Headline ({langTab.toUpperCase()}) {langTab === 'si' && '*'}
              </label>
              <input
                type="text"
                required={langTab === 'si'}
                value={langTab === 'si' ? form.title_si : langTab === 'en' ? form.title_en : form.title_ta}
                onChange={(e) =>
                  setForm({
                    ...form,
                    ...(langTab === 'si'
                      ? { title_si: e.target.value }
                      : langTab === 'en'
                        ? { title_en: e.target.value }
                        : { title_ta: e.target.value }),
                  })
                }
                placeholder="Banner main headline..."
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
              />
            </div>

            {form.display_mode !== 'ribbon' && (
              <div>
                <label className="block text-xs font-bold text-[#2E3840] mb-1">
                  Description / Details ({langTab.toUpperCase()})
                </label>
                <textarea
                  rows={3}
                  value={
                    langTab === 'si' ? form.subtitle_si : langTab === 'en' ? form.subtitle_en : form.subtitle_ta
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      ...(langTab === 'si'
                        ? { subtitle_si: e.target.value }
                        : langTab === 'en'
                          ? { subtitle_en: e.target.value }
                          : { subtitle_ta: e.target.value }),
                    })
                  }
                  placeholder="Short description shown under the banner headline..."
                  className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
                />
              </div>
            )}
          </div>

          {/* Target Link + Active Checkbox + Save */}
          <div className="flex flex-wrap items-end justify-between gap-4 pt-4 border-t border-[#E6EAEF]">
            <div className="flex-1 min-w-[240px]">
              <label className="block text-xs font-bold text-[#2E3840] mb-1">
                Target Link (Internal path e.g. <code>/pay-online</code> or <code>https://...</code>)
              </label>
              <input
                type="text"
                value={form.cta_url}
                onChange={(e) => setForm({ ...form, cta_url: e.target.value })}
                placeholder="/pay-online"
                className="w-full rounded-xl border border-[#E6EAEF] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#111518] cursor-pointer py-2.5">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                className="h-4 w-4 rounded accent-[#714508]"
              />
              <span>Active (Show on Website)</span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#FFCD05] px-7 py-3 text-xs sm:text-sm font-extrabold text-[#111518] shadow-md hover:bg-[#F7B500] disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : editingId ? 'Update Banner' : 'Publish Banner'}
            </button>
          </div>
        </form>
      )}

      {/* Banners Table */}
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#E6EAEF]">
        {loading ? (
          <div className="p-10 text-center text-sm text-[#687279]">Loading banners...</div>
        ) : banners.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#687279]">
            No popup banners configured yet. Click &ldquo;New Banner&rdquo; to create one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] text-[11px] font-bold uppercase text-[#525C65] border-b border-[#E6EAEF]">
                <tr>
                  <th className="px-5 py-3.5">Banner</th>
                  <th className="px-5 py-3.5">Mode</th>
                  <th className="px-5 py-3.5">Frequency / Priority</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EAEF]">
                {banners.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FDFCFB]">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3.5">
                        {b.image_url ? (
                          <img
                            src={b.image_url}
                            alt={b.title_si}
                            className="h-12 w-20 shrink-0 rounded-xl object-cover ring-1 ring-[#E8DACB]"
                          />
                        ) : (
                          <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-xl bg-[#FDF8EE] text-[#714508] ring-1 ring-[#E8DACB]">
                            <Megaphone className="h-5 w-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="font-bold text-[#111518] line-clamp-1">{b.title_si}</div>
                          {b.title_en && (
                            <div className="text-xs text-[#687279] line-clamp-1">{b.title_en}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF8EE] px-2.5 py-1 text-[11px] font-bold text-[#714508] ring-1 ring-[#E8DACB]">
                        <LayoutTemplate className="h-3 w-3" />
                        {MODE_LABELS[b.display_mode]}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#525C65]">
                      <div className="font-semibold capitalize">{b.frequency}</div>
                      <div className="text-[11px] text-[#687279] tabular-nums">
                        Priority #{b.priority}
                        {b.starts_at || b.ends_at
                          ? ` • ${b.starts_at?.slice(0, 10) || 'Any'} → ${b.ends_at?.slice(0, 10) || 'Any'}`
                          : ''}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          b.is_active
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {b.is_active ? 'Active' : 'Paused'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleActive(b)}
                          className={`rounded-lg p-2 cursor-pointer ${
                            b.is_active
                              ? 'text-emerald-700 hover:bg-emerald-50'
                              : 'text-slate-500 hover:bg-slate-100'
                          }`}
                          title={b.is_active ? 'Pause banner' : 'Activate banner'}
                        >
                          <Power className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(b)}
                          className="rounded-lg p-2 text-[#714508] hover:bg-[#FDF8EE] cursor-pointer"
                          title="Edit banner"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(b.id)}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Delete banner"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
