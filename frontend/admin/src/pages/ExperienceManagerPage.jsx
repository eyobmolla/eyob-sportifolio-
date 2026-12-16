import { useCallback, useEffect, useState } from 'react';
import { Edit3, Loader2, Plus, Trash2, X } from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import api, { extractErrorMessage } from '../services/api.js';

const EMPTY_EXPERIENCE = {
  title: '',
  organization: '',
  employmentType: 'Internship',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
  responsibilities: '',
  order: 0,
  visible: true,
};

export default function ExperienceManagerPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_EXPERIENCE);

  const loadExperiences = useCallback(async () => {
    try {
      const res = await api.get('/cms/experiences');
      setItems(res.data?.items || []);
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExperiences();
  }, [loadExperiences]);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_EXPERIENCE);
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      organization: item.organization || '',
      employmentType: item.employmentType || 'Internship',
      startDate: item.startDate || '',
      endDate: item.endDate || '',
      current: Boolean(item.current),
      description: item.description || '',
      responsibilities: (item.responsibilities || []).join(', '),
      order: item.order ?? 0,
      visible: item.visible !== false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.organization.trim() || !form.startDate.trim()) {
      setStatus({
        type: 'error',
        message: 'Title, organization, and start date are required.',
      });
      return;
    }

    setSaving(true);
    setStatus(null);
    try {
      const payload = {
        ...form,
        title: form.title.trim(),
        organization: form.organization.trim(),
        startDate: form.startDate.trim(),
        endDate: form.current ? 'Present' : form.endDate.trim(),
        order: Number(form.order) || 0,
      };
      if (editingId) {
        await api.put(`/cms/experiences/${editingId}`, payload);
        setStatus({ type: 'success', message: 'Experience updated.' });
      } else {
        await api.post('/cms/experiences', payload);
        setStatus({ type: 'success', message: 'Experience added.' });
      }
      resetForm();
      await loadExperiences();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this experience entry?')) return;
    setStatus(null);
    try {
      await api.delete(`/cms/experiences/${id}`);
      if (editingId === id) resetForm();
      setStatus({ type: 'success', message: 'Experience deleted.' });
      await loadExperiences();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-12 font-mono text-sm text-zinc-400">
        <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
        <span>Loading experience entries...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Experience & Milestones</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Manage internships, education milestones, hackathons, and certifications shown on your portfolio.
        </p>
      </div>

      <StatusBanner status={status} />

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
            {editingId ? 'Edit Experience' : 'Add Experience / Milestone'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
              <span>Cancel Edit</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Title / Role (e.g. Full-Stack Intern) *"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <input
            type="text"
            required
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            placeholder="Organization / University *"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <select
            value={form.employmentType}
            onChange={(e) => setForm({ ...form, employmentType: e.target.value })}
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
          >
            <option value="Internship">Internship</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Freelance">Freelance</option>
            <option value="Contract">Contract</option>
            <option value="Hackathon">Hackathon</option>
            <option value="Milestone">Milestone</option>
          </select>
          <input
            type="number"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: e.target.value })}
            placeholder="Display Order (0, 1, 2...)"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <input
            type="text"
            required
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            placeholder="Start Date (e.g. 2024 or Jan 2025) *"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <input
            type="text"
            disabled={form.current}
            value={form.current ? 'Present' : form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            placeholder="End Date (e.g. Dec 2025)"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none disabled:opacity-50"
          />
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
            <input
              type="checkbox"
              checked={form.current}
              onChange={(e) => setForm({ ...form, current: e.target.checked })}
              className="h-4 w-4 accent-cyan-400"
            />
            <span>Current position / ongoing</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
            <input
              type="checkbox"
              checked={form.visible}
              onChange={(e) => setForm({ ...form, visible: e.target.checked })}
              className="h-4 w-4 accent-cyan-400"
            />
            <span>Visible on public portfolio</span>
          </label>
        </div>

        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Summary / responsibilities description"
          className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
        />

        <input
          type="text"
          value={form.responsibilities}
          onChange={(e) => setForm({ ...form, responsibilities: e.target.value })}
          placeholder="Highlights / tags (comma-separated: React, Node.js, API Design)"
          className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
        />

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-200 uppercase hover:bg-cyan-500/25 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          <span>{editingId ? 'Update Experience' : 'Add Experience'}</span>
        </button>
      </form>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-zinc-400">
          No experience entries added yet. Use the form above to add one.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] text-cyan-300 uppercase">
                      {item.employmentType} · {item.startDate} – {item.current ? 'Present' : item.endDate || 'Present'}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-white">{item.title}</h3>
                    <p className="text-xs text-violet-300">{item.organization}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      aria-label={`Edit ${item.title}`}
                      className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-zinc-300 hover:border-cyan-400/50 hover:text-white"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      aria-label={`Delete ${item.title}`}
                      className="rounded-lg border border-rose-400/25 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                {item.description && (
                  <p className="mt-2.5 text-sm text-zinc-300">{item.description}</p>
                )}
              </div>
              {item.visible === false && (
                <span className="mt-3 inline-block w-fit rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
                  Hidden from public
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
