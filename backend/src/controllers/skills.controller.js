import SkillCategory from '../models/SkillCategory.js';
import { slugify } from '../utils/validators.js';

const VALID_ACCENTS = new Set(['cyan', 'violet', 'indigo', 'blue']);

export async function listSkillCategories(req, res, next) {
  try {
    const categories = await SkillCategory.find().sort({ order: 1, createdAt: 1 }).lean();
    return res.status(200).json({ categories });
  } catch (error) {
    return next(error);
  }
}

export async function createSkillCategory(req, res, next) {
  try {
    const { title, icon, accent, order, skills } = req.body || {};
    if (!title?.trim()) {
      return res.status(400).json({ message: 'Category title is required.' });
    }

    const baseId = slugify(title) || `category-${Date.now()}`;
    const exists = await SkillCategory.findOne({ id: baseId });
    const id = exists ? `${baseId}-${Date.now()}` : baseId;

    const category = await SkillCategory.create({
      id,
      title: title.trim(),
      icon: icon?.trim() || 'frontend',
      accent: VALID_ACCENTS.has(accent) ? accent : 'cyan',
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
      skills: Array.isArray(skills)
        ? skills
            .filter((s) => s?.name?.trim())
            .map((s) => ({
              id: s.id?.trim() || slugify(s.name) || `skill-${Date.now()}`,
              name: s.name.trim(),
              iconKey: s.iconKey?.trim() || slugify(s.name) || 'code',
              iconUrl: s.iconUrl?.trim() || null,
              proficiency: s.proficiency?.trim() || '',
            }))
        : [],
    });

    return res.status(201).json({ message: 'Skill category created.', category });
  } catch (error) {
    return next(error);
  }
}

export async function updateSkillCategory(req, res, next) {
  try {
    const { id } = req.params;
    const { title, icon, accent, order, skills } = req.body || {};

    const category = await SkillCategory.findOne({ id });
    if (!category) {
      return res.status(404).json({ message: 'Skill category not found.' });
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ message: 'Category title cannot be empty.' });
      }
      category.title = title.trim();
    }
    if (icon !== undefined) category.icon = icon.trim() || category.icon;
    if (accent !== undefined && VALID_ACCENTS.has(accent)) category.accent = accent;
    if (order !== undefined && Number.isFinite(Number(order))) category.order = Number(order);
    if (Array.isArray(skills)) {
      category.skills = skills
        .filter((s) => s?.name?.trim())
        .map((s) => ({
          id: s.id?.trim() || slugify(s.name) || `skill-${Date.now()}`,
          name: s.name.trim(),
          iconKey: s.iconKey?.trim() || slugify(s.name) || 'code',
          iconUrl: s.iconUrl?.trim() || null,
          proficiency: s.proficiency?.trim() || '',
        }));
    }

    await category.save();
    return res.status(200).json({ message: 'Skill category updated.', category });
  } catch (error) {
    return next(error);
  }
}

export async function deleteSkillCategory(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await SkillCategory.findOneAndDelete({ id });
    if (!deleted) {
      return res.status(404).json({ message: 'Skill category not found.' });
    }
    return res.status(200).json({ message: 'Skill category deleted.' });
  } catch (error) {
    return next(error);
  }
}

export async function addSkillToCategory(req, res, next) {
  try {
    const { id } = req.params;
    const { name, iconKey, iconUrl, proficiency } = req.body || {};

    if (!name?.trim()) {
      return res.status(400).json({ message: 'Skill name is required.' });
    }

    const category = await SkillCategory.findOne({ id });
    if (!category) {
      return res.status(404).json({ message: 'Skill category not found.' });
    }

    const skillId = slugify(name) || `skill-${Date.now()}`;
    const duplicate = category.skills.some((s) => s.id === skillId);
    category.skills.push({
      id: duplicate ? `${skillId}-${Date.now()}` : skillId,
      name: name.trim(),
      iconKey: iconKey?.trim() || skillId,
      iconUrl: iconUrl?.trim() || null,
      proficiency: proficiency?.trim() || '',
    });

    await category.save();
    return res.status(201).json({ message: 'Skill added.', category });
  } catch (error) {
    return next(error);
  }
}

export async function deleteSkillFromCategory(req, res, next) {
  try {
    const { id, skillId } = req.params;
    const category = await SkillCategory.findOne({ id });
    if (!category) {
      return res.status(404).json({ message: 'Skill category not found.' });
    }

    const initialLength = category.skills.length;
    category.skills = category.skills.filter((s) => s.id !== skillId);
    if (category.skills.length === initialLength) {
      return res.status(404).json({ message: 'Skill not found in category.' });
    }

    await category.save();
    return res.status(200).json({ message: 'Skill removed.', category });
  } catch (error) {
    return next(error);
  }
}
