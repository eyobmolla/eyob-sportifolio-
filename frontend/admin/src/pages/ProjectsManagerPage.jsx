import { useCallback, useEffect, useState } from 'react';
import { Edit3, Loader2, Plus, Trash2, Upload, X } from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import api, { extractErrorMessage, uploadImage } from '../services/api.js';

const EMPTY_PROJECT = {
  name: '',
  description: '',
  technologies: '',
  status: 'In Progress',
  demoStatus: 'Coming soon',
  demoId: '',
  githubUrl: '',
  liveUrl: '',
  image: '',
  accent: 'violet',
  tag: 'PROJECT',
  role: '',
  problem: '',
  solution: '',
  lessonsLearned: '',
};

export default function ProjectsManagerPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [status, setStatus] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);

  const loadProjects = useCallback(async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data?.projects || []);
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_PROJECT);
  };

  const handleEdit = (project) => {
    setEditingId(project.id);
    setForm({
      name: project.name || '',
      description: project.description || '',
      technologies: (project.technologies || []).join(', '),
      status: project.status || 'In Progress',
      demoStatus: project.demoStatus || 'Coming soon',
      demoId: project.demoId || '',
      githubUrl: project.githubUrl || '',
      liveUrl: project.liveUrl || '',
      image: project.image || '',
      accent: project.accent || 'violet',
      tag: project.tag || 'PROJECT',
      role: project.role || '',
      problem: project.problem || '',
      solution: project.solution || '',
      lessonsLearned: project.lessonsLearned || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.description.trim()) {
      setStatus({ type: 'error', message: 'Project name and description are required.' });
      return;
    }

    setSaving(true);
    setStatus(null);
    const payload = {
      ...form,
      demoId: form.demoId.trim() || null,
      githubUrl: form.githubUrl.trim() || null,
      liveUrl: form.liveUrl.trim() || null,
      image: form.image.trim() || null,
    };

    try {
      if (editingId) {
        await api.put(`/projects/${editingId}`, payload);
        setStatus({ type: 'success', message: 'Project updated.' });
      } else {
        await api.post('/projects', payload);
        setStatus({ type: 'success', message: 'Project created.' });
      }
      resetForm();
      await loadProjects();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setStatus(null);
    try {
      await api.delete(`/projects/${id}`);
      if (editingId === id) resetForm();
      setStatus({ type: 'success', message: 'Project deleted.' });
      await loadProjects();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-12 font-mono text-sm text-zinc-400">
        <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
        <span>Loading projects...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Projects</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Create, edit, and remove featured projects shown on your public portfolio.
        </p>
      </div>

      <StatusBanner status={status} />

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
            {editingId ? 'Edit Project' : 'Add New Project'}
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
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Project Name *"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <input
            type="text"
            value={form.tag}
            onChange={(e) => setForm({ ...form, tag: e.target.value })}
            placeholder="Tag (e.g. AI // MARKETPLACE)"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
          >
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Concept">Concept</option>
            <option value="Planned">Planned</option>
          </select>
          <select
            value={form.demoStatus}
            onChange={(e) => setForm({ ...form, demoStatus: e.target.value })}
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
          >
            <option value="Live Demo available">Live Demo available</option>
            <option value="Walkthrough only">Walkthrough only</option>
            <option value="Coming soon">Coming soon</option>
          </select>
          <select
            value={form.accent}
            onChange={(e) => setForm({ ...form, accent: e.target.value })}
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
          >
            <option value="violet">Violet</option>
            <option value="cyan">Cyan</option>
            <option value="blue">Blue</option>
          </select>
          <input
            type="text"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="Your Role (e.g. Full-Stack Developer)"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>

        <textarea
          rows={3}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Project description *"
          className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <textarea
            rows={2}
            value={form.problem}
            onChange={(e) => setForm({ ...form, problem: e.target.value })}
            placeholder="Problem statement (case study)"
            className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <textarea
            rows={2}
            value={form.solution}
            onChange={(e) => setForm({ ...form, solution: e.target.value })}
            placeholder="Solution built (case study)"
            className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <textarea
            rows={2}
            value={form.lessonsLearned}
            onChange={(e) => setForm({ ...form, lessonsLearned: e.target.value })}
            placeholder="Lessons learned (case study)"
            className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>

        <input
          type="text"
          value={form.technologies}
          onChange={(e) => setForm({ ...form, technologies: e.target.value })}
          placeholder="Technologies (comma-separated: React, Node.js, MongoDB)"
          className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            type="text"
            value={form.githubUrl}
            onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
            placeholder="GitHub URL (https://...)"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <input
            type="text"
            value={form.liveUrl}
            onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
            placeholder="Live URL (https://...)"
            className="rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <div className="flex flex-col gap-2 sm:col-span-2 lg:col-span-3">
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Preview Image URL (or upload below)"
                className="min-w-[240px] flex-1 rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-violet-200 uppercase hover:bg-violet-500/25">
                {uploadingImage ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingImage}
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setUploadingImage(true);
                    setStatus(null);
                    try {
                      const data = await uploadImage(file, 'eyob_portfolio/projects');
                      setForm((prev) => ({ ...prev, image: data.url }));
                      setStatus({ type: 'success', message: 'Image uploaded to Cloudinary.' });
                    } catch (error) {
                      setStatus({ type: 'error', message: extractErrorMessage(error) });
                    } finally {
                      setUploadingImage(false);
                      e.target.value = '';
                    }
                  }}
                />
              </label>
            </div>
            {form.image && (
              <img
                src={form.image}
                alt="Project preview"
                className="h-24 w-40 rounded-xl border border-white/10 object-cover"
              />
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-200 uppercase hover:bg-cyan-500/25 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          <span>{editingId ? 'Update Project' : 'Create Project'}</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] text-cyan-300 uppercase">
                    {project.tag} · {project.status}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">{project.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(project)}
                    aria-label={`Edit ${project.name}`}
                    className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-zinc-300 hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(project.id)}
                    aria-label={`Delete ${project.name}`}
                    className="rounded-lg border border-rose-400/25 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-2 text-sm text-zinc-300">{project.description}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {(project.technologies || []).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-[#05050c] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
