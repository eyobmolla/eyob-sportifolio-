import { useCallback, useEffect, useState } from 'react';
import { Loader2, Plus, Trash2, Upload } from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import api, { extractErrorMessage, uploadImage } from '../services/api.js';

export default function SkillsManagerPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  const [newCategoryTitle, setNewCategoryTitle] = useState('');
  const [newCategoryAccent, setNewCategoryAccent] = useState('cyan');
  const [skillInputs, setSkillInputs] = useState({});

  const loadCategories = useCallback(async () => {
    try {
      const res = await api.get('/skills');
      setCategories(res.data?.categories || []);
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const handleCreateCategory = async (event) => {
    event.preventDefault();
    if (!newCategoryTitle.trim()) return;
    setStatus(null);
    try {
      await api.post('/skills', {
        title: newCategoryTitle.trim(),
        accent: newCategoryAccent,
        order: categories.length + 1,
      });
      setNewCategoryTitle('');
      setStatus({ type: 'success', message: 'Skill category created.' });
      await loadCategories();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    }
  };

  const handleDeleteCategory = async (id) => {
    setStatus(null);
    try {
      await api.delete(`/skills/${id}`);
      setStatus({ type: 'success', message: 'Category deleted.' });
      await loadCategories();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    }
  };

  const handleAddSkill = async (categoryId) => {
    const entry = skillInputs[categoryId] || { name: '', iconKey: '', iconUrl: '' };
    if (!entry.name?.trim()) return;
    setStatus(null);
    try {
      await api.post(`/skills/${categoryId}/items`, {
        name: entry.name.trim(),
        iconKey: entry.iconKey?.trim() || undefined,
        iconUrl: entry.iconUrl?.trim() || undefined,
      });
      setSkillInputs((prev) => ({ ...prev, [categoryId]: { name: '', iconKey: '', iconUrl: '' } }));
      setStatus({ type: 'success', message: 'Skill added.' });
      await loadCategories();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    }
  };

  const handleDeleteSkill = async (categoryId, skillId) => {
    setStatus(null);
    try {
      await api.delete(`/skills/${categoryId}/items/${skillId}`);
      setStatus({ type: 'success', message: 'Skill removed.' });
      await loadCategories();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-12 font-mono text-sm text-zinc-400">
        <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
        <span>Loading skills...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Skills Stack</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Add or remove skill categories and individual technologies.
        </p>
      </div>

      <StatusBanner status={status} />

      <form
        onSubmit={handleCreateCategory}
        className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center"
      >
        <input
          type="text"
          value={newCategoryTitle}
          onChange={(e) => setNewCategoryTitle(e.target.value)}
          placeholder="New category title (e.g. Cloud & DevOps)"
          className="flex-1 rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
        />
        <select
          value={newCategoryAccent}
          onChange={(e) => setNewCategoryAccent(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
        >
          <option value="cyan">Cyan</option>
          <option value="violet">Violet</option>
          <option value="indigo">Indigo</option>
          <option value="blue">Blue</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-cyan-200 uppercase hover:bg-cyan-500/25"
        >
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {categories.map((category) => {
          const input = skillInputs[category.id] || { name: '', iconKey: '' };
          return (
            <div
              key={category.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-white">{category.title}</h2>
                    <p className="font-mono text-xs text-zinc-500">
                      Accent: {category.accent} · {category.skills?.length || 0} skills
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(category.id)}
                    aria-label={`Delete ${category.title}`}
                    className="rounded-lg border border-rose-400/25 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mb-4 flex flex-wrap gap-2">
                  {(category.skills || []).map((skill) => (
                    <span
                      key={skill.id}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#05050c] px-3 py-1.5 text-xs text-zinc-200"
                    >
                      <span>{skill.name}</span>
                      <button
                        type="button"
                        onClick={() => handleDeleteSkill(category.id, skill.id)}
                        aria-label={`Remove ${skill.name}`}
                        className="text-zinc-500 hover:text-rose-400"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input.name}
                    onChange={(e) =>
                      setSkillInputs((prev) => ({
                        ...prev,
                        [category.id]: { ...input, name: e.target.value },
                      }))
                    }
                    placeholder="Skill name (e.g. TypeScript, Python)"
                    className="flex-1 rounded-lg border border-white/10 bg-[#05050c] px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                  <label
                    title="Upload custom SVG/PNG/WebP icon (optional)"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-violet-400/35 bg-violet-500/15 px-2.5 py-2 font-mono text-[11px] text-violet-200 hover:bg-violet-500/25"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{input.iconUrl ? 'Icon ✓' : 'Icon'}</span>
                    <input
                      type="file"
                      accept="image/svg+xml,image/png,image/webp,image/jpeg"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          const data = await uploadImage(file, 'eyob_portfolio/skills');
                          setSkillInputs((prev) => ({
                            ...prev,
                            [category.id]: { ...input, iconUrl: data.url },
                          }));
                          setStatus({ type: 'success', message: 'Custom skill icon uploaded.' });
                        } catch (error) {
                          setStatus({ type: 'error', message: extractErrorMessage(error) });
                        } finally {
                          e.target.value = '';
                        }
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => handleAddSkill(category.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-2 font-mono text-xs text-zinc-200 hover:border-cyan-400/50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
