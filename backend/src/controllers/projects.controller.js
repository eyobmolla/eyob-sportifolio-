import Project from '../models/Project.js';
import { isValidOptionalUrl, slugify } from '../utils/validators.js';

const VALID_STATUSES = new Set(['Completed', 'In Progress', 'Concept', 'Planned']);
const VALID_DEMO_STATUSES = new Set(['Live Demo available', 'Walkthrough only', 'Coming soon']);
const VALID_ACCENTS = new Set(['violet', 'cyan', 'blue']);

function normalizeTechnologies(technologies) {
  if (Array.isArray(technologies)) {
    return technologies.map((t) => String(t).trim()).filter(Boolean);
  }
  if (typeof technologies === 'string') {
    return technologies
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

export async function listProjects(req, res, next) {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: 1 }).lean();
    return res.status(200).json({ projects });
  } catch (error) {
    return next(error);
  }
}

export async function createProject(req, res, next) {
  try {
    const {
      name,
      description,
      technologies,
      status,
      demoStatus,
      demoId,
      image,
      githubUrl,
      liveUrl,
      accent,
      tag,
      category,
      featured,
      visible,
      role,
      problem,
      solution,
      lessonsLearned,
      order,
    } = req.body || {};

    if (!name?.trim() || !description?.trim()) {
      return res.status(400).json({ message: 'Project name and description are required.' });
    }

    if (!isValidOptionalUrl(githubUrl) || !isValidOptionalUrl(liveUrl)) {
      return res.status(400).json({
        message: 'GitHub and Live URLs must start with http:// or https://.',
      });
    }

    const baseId = slugify(name) || `project-${Date.now()}`;
    const exists = await Project.findOne({ id: baseId });
    const id = exists ? `${baseId}-${Date.now()}` : baseId;

    const project = await Project.create({
      id,
      name: name.trim(),
      description: description.trim(),
      technologies: normalizeTechnologies(technologies),
      status: VALID_STATUSES.has(status) ? status : 'In Progress',
      demoStatus: VALID_DEMO_STATUSES.has(demoStatus) ? demoStatus : 'Coming soon',
      demoId: demoId?.trim() || null,
      image: image?.trim() || null,
      githubUrl: githubUrl?.trim() || null,
      liveUrl: liveUrl?.trim() || null,
      accent: VALID_ACCENTS.has(accent) ? accent : 'violet',
      tag: tag?.trim() || 'PROJECT',
      category: category?.trim() || 'Full-Stack',
      featured: Boolean(featured),
      visible: visible === undefined ? true : Boolean(visible),
      role: role?.trim() || '',
      problem: problem?.trim() || '',
      solution: solution?.trim() || '',
      lessonsLearned: lessonsLearned?.trim() || '',
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    return res.status(201).json({ message: 'Project created.', project });
  } catch (error) {
    return next(error);
  }
}

export async function updateProject(req, res, next) {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      technologies,
      status,
      demoStatus,
      demoId,
      image,
      githubUrl,
      liveUrl,
      accent,
      tag,
      category,
      featured,
      visible,
      role,
      problem,
      solution,
      lessonsLearned,
      order,
    } = req.body || {};

    const project = await Project.findOne({ id });
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    if (githubUrl !== undefined && !isValidOptionalUrl(githubUrl)) {
      return res.status(400).json({ message: 'GitHub URL must start with http:// or https://.' });
    }
    if (liveUrl !== undefined && !isValidOptionalUrl(liveUrl)) {
      return res.status(400).json({ message: 'Live URL must start with http:// or https://.' });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({ message: 'Project name cannot be empty.' });
      }
      project.name = name.trim();
    }
    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({ message: 'Project description cannot be empty.' });
      }
      project.description = description.trim();
    }
    if (technologies !== undefined) project.technologies = normalizeTechnologies(technologies);
    if (status !== undefined && VALID_STATUSES.has(status)) project.status = status;
    if (demoStatus !== undefined && VALID_DEMO_STATUSES.has(demoStatus)) {
      project.demoStatus = demoStatus;
    }
    if (demoId !== undefined) project.demoId = demoId?.trim() || null;
    if (image !== undefined) project.image = image?.trim() || null;
    if (githubUrl !== undefined) project.githubUrl = githubUrl?.trim() || null;
    if (liveUrl !== undefined) project.liveUrl = liveUrl?.trim() || null;
    if (accent !== undefined && VALID_ACCENTS.has(accent)) project.accent = accent;
    if (tag !== undefined) project.tag = tag.trim() || project.tag;
    if (category !== undefined) project.category = category.trim() || project.category;
    if (featured !== undefined) project.featured = Boolean(featured);
    if (visible !== undefined) project.visible = Boolean(visible);
    if (role !== undefined) project.role = role?.trim() || '';
    if (problem !== undefined) project.problem = problem?.trim() || '';
    if (solution !== undefined) project.solution = solution?.trim() || '';
    if (lessonsLearned !== undefined) project.lessonsLearned = lessonsLearned?.trim() || '';
    if (order !== undefined && Number.isFinite(Number(order))) project.order = Number(order);

    await project.save();
    return res.status(200).json({ message: 'Project updated.', project });
  } catch (error) {
    return next(error);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await Project.findOneAndDelete({ id });
    if (!deleted) {
      return res.status(404).json({ message: 'Project not found.' });
    }
    return res.status(200).json({ message: 'Project deleted.' });
  } catch (error) {
    return next(error);
  }
}
