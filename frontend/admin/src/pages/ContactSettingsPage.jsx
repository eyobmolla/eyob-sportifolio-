import { useEffect, useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import api, { extractErrorMessage } from '../services/api.js';

const EMPTY_CONTACT = {
  subtitle: '',
  email: '',
  location: '',
  availability: '',
  responseTime: '',
  socialLinks: [],
};

export default function ContactSettingsPage() {
  const [form, setForm] = useState(EMPTY_CONTACT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .get('/portfolio')
      .then((res) => {
        if (!active) return;
        const contact = res.data?.contact;
        if (contact) {
          setForm({
            subtitle: contact.subtitle || '',
            email: contact.email || '',
            location: contact.location || '',
            availability: contact.availability || '',
            responseTime: contact.responseTime || '',
            socialLinks: Array.isArray(contact.socialLinks) ? contact.socialLinks : [],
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

  const addSocialLink = () => {
    setForm((prev) => ({
      ...prev,
      socialLinks: [
        ...prev.socialLinks,
        { id: `social-${Date.now()}`, label: '', url: '', handle: '' },
      ],
    }));
  };

  const updateSocialLink = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeSocialLink = (index) => {
    setForm((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await api.put('/portfolio/contact', form);
      setStatus({ type: 'success', message: 'Contact details and social links updated.' });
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
        <span>Loading contact settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Contact & Social Links</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Update your public contact details, availability, and social profile links.
        </p>
      </div>

      <StatusBanner status={status} />

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Public Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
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
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Response Time</label>
            <input
              type="text"
              value={form.responseTime}
              onChange={(e) => setForm({ ...form, responseTime: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Section Subtitle</label>
          <textarea
            rows={2}
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
          />
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-zinc-300 uppercase">Social Links</p>
            <button
              type="button"
              onClick={addSocialLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-cyan-400/50"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Link</span>
            </button>
          </div>

          <div className="space-y-3">
            {form.socialLinks.map((link, index) => (
              <div
                key={link.id || index}
                className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#05050c] p-4 sm:grid-cols-12"
              >
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => updateSocialLink(index, 'label', e.target.value)}
                  placeholder="Label (e.g. GitHub)"
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white sm:col-span-3"
                />
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => updateSocialLink(index, 'url', e.target.value)}
                  placeholder="https://..."
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white sm:col-span-5"
                />
                <input
                  type="text"
                  value={link.handle}
                  onChange={(e) => updateSocialLink(index, 'handle', e.target.value)}
                  placeholder="Handle"
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white sm:col-span-3"
                />
                <button
                  type="button"
                  onClick={() => removeSocialLink(index)}
                  aria-label="Remove social link"
                  className="inline-flex items-center justify-center rounded-lg border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-rose-300 hover:bg-rose-500/20 sm:col-span-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-200 uppercase transition-colors hover:bg-cyan-500/25 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{saving ? 'Saving...' : 'Save Contact Settings'}</span>
        </button>
      </form>
    </div>
  );
}
