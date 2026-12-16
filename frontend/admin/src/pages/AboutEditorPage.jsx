import { useEffect, useState } from 'react';
import { ExternalLink, FileText, Loader2, Save, Trash2, Upload } from 'lucide-react';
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
  const [resume, setResume] = useState(null);
  const [uploadingCv, setUploadingCv] = useState(false);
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
        if (res.data?.resume) {
          setResume(res.data.resume);
        }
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

      {/* CV / Resume PDF Manager */}
      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
              CV / Resume PDF (About Section Download Button)
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Upload a PDF resume so visitors downloading your CV from About Me get your latest file.
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-violet-200 uppercase hover:bg-violet-500/25">
            {uploadingCv ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            <span>{uploadingCv ? 'Uploading PDF...' : resume?.url ? 'Replace CV PDF' : 'Upload CV PDF'}</span>
            <input
              type="file"
              accept="application/pdf"
              disabled={uploadingCv}
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setUploadingCv(true);
                setStatus(null);
                try {
                  const formData = new FormData();
                  formData.append('resume', file);
                  const uploadRes = await api.post('/upload/resume', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                  });
                  const saveRes = await api.put('/portfolio/resume', {
                    url: uploadRes.data.url,
                    publicId: uploadRes.data.publicId,
                    fileName: uploadRes.data.fileName,
                  });
                  setResume(saveRes.data.resume);
                  setStatus({ type: 'success', message: 'CV PDF uploaded and saved.' });
                } catch (error) {
                  setStatus({ type: 'error', message: extractErrorMessage(error) });
                } finally {
                  setUploadingCv(false);
                  e.target.value = '';
                }
              }}
            />
          </label>
        </div>

        {resume?.url ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#05050c] p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-cyan-300" />
              <div>
                <p className="text-sm font-medium text-white">
                  {resume.fileName || 'Eyob_Molla_Resume.pdf'}
                </p>
                {resume.uploadedAt && (
                  <p className="font-mono text-[11px] text-zinc-500">
                    Uploaded {new Date(resume.uploadedAt).toLocaleString()}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`${api.defaults.baseURL}/portfolio/resume/download?preview=1`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-200 hover:bg-cyan-500/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Preview</span>
              </a>
              <button
                type="button"
                onClick={async () => {
                  if (!window.confirm('Remove the uploaded CV PDF?')) return;
                  try {
                    await api.delete('/portfolio/resume');
                    setResume(null);
                    setStatus({ type: 'success', message: 'CV PDF removed.' });
                  } catch (error) {
                    setStatus({ type: 'error', message: extractErrorMessage(error) });
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-1.5 font-mono text-xs text-rose-300 hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ) : (
          <p className="rounded-xl border border-white/10 bg-[#05050c] p-4 text-xs text-zinc-400">
            No PDF uploaded yet. Public visitors will download the generated text CV summary until a PDF is uploaded.
          </p>
        )}
      </div>
    </div>
  );
}
