import { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import api, { extractErrorMessage } from '../services/api.js';

const EMPTY_ABOUT = {
  heading: 'ABOUT ME',
  introduction: '',
  additionalParagraph: '',
  careerGoalLabel: 'Career Goal',
  careerGoal: '',
  cards: [],
};

export default function AboutEditorPage() {
  const [form, setForm] = useState(EMPTY_ABOUT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .get('/portfolio')
      .then((res) => {
        if (!active) return;
        const about = res.data?.about;
        if (about) {
          setForm({
            heading: about.heading || 'ABOUT ME',
            introduction: about.introduction || '',
            additionalParagraph: about.additionalParagraph || '',
            careerGoalLabel: about.careerGoalLabel || 'Career Goal',
            careerGoal: about.careerGoal || '',
            cards: Array.isArray(about.cards) ? about.cards : [],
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

  const handleCardChange = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      cards: prev.cards.map((card, i) => (i === index ? { ...card, [field]: value } : card)),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.introduction.trim() || !form.careerGoal.trim()) {
      setStatus({ type: 'error', message: 'Introduction and career goal are required.' });
      return;
    }

    setSaving(true);
    setStatus(null);
    try {
      await api.put('/portfolio/about', form);
      setStatus({ type: 'success', message: 'About section updated successfully.' });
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
        <span>Loading about content...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">About Section</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Edit your biography, career goal, and focus-area cards.
        </p>
      </div>

      <StatusBanner status={status} />

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
      >
        <div>
          <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">Introduction *</label>
          <textarea
            rows={3}
            required
            value={form.introduction}
            onChange={(e) => setForm({ ...form, introduction: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">
            Additional Paragraph
          </label>
          <textarea
            rows={3}
            value={form.additionalParagraph}
            onChange={(e) => setForm({ ...form, additionalParagraph: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">
              Goal Label
            </label>
            <input
              type="text"
              value={form.careerGoalLabel}
              onChange={(e) => setForm({ ...form, careerGoalLabel: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">
              Career Goal *
            </label>
            <textarea
              rows={2}
              required
              value={form.careerGoal}
              onChange={(e) => setForm({ ...form, careerGoal: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
        </div>

        {form.cards.length > 0 && (
          <div className="space-y-3 pt-2">
            <p className="font-mono text-xs text-zinc-300 uppercase">Focus Cards</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {form.cards.map((card, index) => (
                <div
                  key={card.id || index}
                  className="space-y-2.5 rounded-xl border border-white/10 bg-[#05050c] p-4"
                >
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => handleCardChange(index, 'title', e.target.value)}
                    placeholder="Card title"
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={card.description}
                    onChange={(e) => handleCardChange(index, 'description', e.target.value)}
                    placeholder="Card description"
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-200 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-200 uppercase transition-colors hover:bg-cyan-500/25 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{saving ? 'Saving...' : 'Save About Changes'}</span>
        </button>
      </form>
    </div>
  );
}
