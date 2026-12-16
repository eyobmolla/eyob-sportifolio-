import { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import api, { extractErrorMessage } from '../services/api.js';

const EMPTY_HERO = {
  greeting: "HELLO, I'M",
  name: '',
  title: '',
  description: '',
  location: '',
  availability: '',
  profileImage: '',
  profileImageAlt: '',
};

export default function HeroEditorPage() {
  const [form, setForm] = useState(EMPTY_HERO);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .get('/portfolio')
      .then((res) => {
        if (!active) return;
        const hero = res.data?.hero;
        if (hero) {
          setForm({
            greeting: hero.greeting || "HELLO, I'M",
            name: hero.name || '',
            title: hero.title || '',
            description: hero.description || '',
            location: hero.location || '',
            availability: hero.availability || '',
            profileImage: hero.profileImage || '',
            profileImageAlt: hero.profileImageAlt || '',
          });
        }
      })
      .catch((error) => {
        if (active) setStatus({ type: 'error', message: extractErrorMessage(error) });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.title.trim() || !form.description.trim()) {
      setStatus({ type: 'error', message: 'Name, title, and description are required.' });
      return;
    }

    setSaving(true);
    setStatus(null);
    try {
      await api.put('/portfolio/hero', {
        ...form,
        profileImage: form.profileImage.trim() || null,
      });
      setStatus({ type: 'success', message: 'Hero section updated successfully.' });
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-12 font-mono text-sm text-zinc-400">
        <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
        <span>Loading hero content...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Hero Section</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Update the main headline, role, availability, and profile image shown at the top of your portfolio.
        </p>
      </div>

      <StatusBanner status={status} />

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Greeting</label>
            <input
              type="text"
              value={form.greeting}
              onChange={(e) => setForm({ ...form, greeting: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Full Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Role / Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Description *</label>
          <textarea
            rows={3}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Availability</label>
            <input
              type="text"
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">
              Profile Image URL (optional)
            </label>
            <input
              type="text"
              value={form.profileImage}
              onChange={(e) => setForm({ ...form, profileImage: e.target.value })}
              placeholder="https://... or /images/profile.jpg"
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-200 uppercase transition-colors hover:bg-cyan-500/25 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{saving ? 'Saving...' : 'Save Hero Changes'}</span>
        </button>
      </form>
    </div>
  );
}
