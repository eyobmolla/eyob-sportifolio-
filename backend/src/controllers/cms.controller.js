import Activity from '../models/Activity.js';
import BlogPost from '../models/BlogPost.js';
import Education from '../models/Education.js';
import Experience from '../models/Experience.js';
import Service from '../models/Service.js';
import Testimonial from '../models/Testimonial.js';
import { slugify } from '../utils/validators.js';

function normalizeStringArray(val) {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') return val.split(',').map((v) => v.trim()).filter(Boolean);
  return [];
}

function createCrudHandlers(Model, resourceLabel, sortSpec = { order: 1, createdAt: -1 }) {
  return {
    list: async (_req, res, next) => {
      try {
        const items = await Model.find().sort(sortSpec).lean();
        return res.status(200).json({ items });
      } catch (error) {
        return next(error);
      }
    },
    create: async (req, res, next) => {
      try {
        const payload = { ...(req.body || {}) };
        if (payload.responsibilities !== undefined) {
          payload.responsibilities = normalizeStringArray(payload.responsibilities);
        }
        if (payload.achievements !== undefined) {
          payload.achievements = normalizeStringArray(payload.achievements);
        }
        if (payload.technologies !== undefined) {
          payload.technologies = normalizeStringArray(payload.technologies);
        }
        const created = await Model.create(payload);
        return res.status(201).json({ message: `${resourceLabel} created.`, item: created });
      } catch (error) {
        return next(error);
      }
    },
    update: async (req, res, next) => {
      try {
        const { id } = req.params;
        const payload = { ...(req.body || {}) };
        if (payload.responsibilities !== undefined) {
          payload.responsibilities = normalizeStringArray(payload.responsibilities);
        }
        if (payload.achievements !== undefined) {
          payload.achievements = normalizeStringArray(payload.achievements);
        }
        if (payload.technologies !== undefined) {
          payload.technologies = normalizeStringArray(payload.technologies);
        }
        const updated = await Model.findByIdAndUpdate(id, payload, {
          new: true,
          runValidators: true,
        }).lean();
        if (!updated) {
          return res.status(404).json({ message: `${resourceLabel} not found.` });
        }
        return res.status(200).json({ message: `${resourceLabel} updated.`, item: updated });
      } catch (error) {
        return next(error);
      }
    },
    remove: async (req, res, next) => {
      try {
        const { id } = req.params;
        const deleted = await Model.findByIdAndDelete(id);
        if (!deleted) {
          return res.status(404).json({ message: `${resourceLabel} not found.` });
        }
        return res.status(200).json({ message: `${resourceLabel} deleted.` });
      } catch (error) {
        return next(error);
      }
    },
  };
}

export const experienceHandlers = createCrudHandlers(Experience, 'Experience');
export const educationHandlers = createCrudHandlers(Education, 'Education');
export const serviceHandlers = createCrudHandlers(Service, 'Service', { order: 1, createdAt: 1 });
export const testimonialHandlers = createCrudHandlers(Testimonial, 'Testimonial');
export const activityHandlers = createCrudHandlers(Activity, 'Activity');

export const blogHandlers = {
  list: async (_req, res, next) => {
    try {
      const items = await BlogPost.find().sort({ createdAt: -1 }).lean();
      return res.status(200).json({ items });
    } catch (error) {
      return next(error);
    }
  },
  create: async (req, res, next) => {
    try {
      const { title, slug, excerpt, content, coverImage, category, tags, status, publishedAt } =
        req.body || {};
      if (!title?.trim() || !content?.trim()) {
        return res.status(400).json({ message: 'Article title and content are required.' });
      }
      const baseSlug = slugify(slug || title) || `post-${Date.now()}`;
      const exists = await BlogPost.findOne({ slug: baseSlug });
      const finalSlug = exists ? `${baseSlug}-${Date.now()}` : baseSlug;
      const finalStatus = status === 'published' ? 'published' : 'draft';

      const created = await BlogPost.create({
        title: title.trim(),
        slug: finalSlug,
        excerpt: excerpt?.trim() || content.trim().slice(0, 180),
        content: content.trim(),
        coverImage: coverImage?.trim() || null,
        category: category?.trim() || 'Engineering',
        tags: normalizeStringArray(tags),
        status: finalStatus,
        publishedAt: finalStatus === 'published' ? publishedAt || new Date() : null,
      });
      return res.status(201).json({ message: 'Article created.', item: created });
    } catch (error) {
      return next(error);
    }
  },
  update: async (req, res, next) => {
    try {
      const { id } = req.params;
      const post = await BlogPost.findById(id);
      if (!post) {
        return res.status(404).json({ message: 'Article not found.' });
      }
      const { title, slug, excerpt, content, coverImage, category, tags, status, publishedAt } =
        req.body || {};

      if (title !== undefined) post.title = title.trim();
      if (slug !== undefined && slug.trim()) post.slug = slugify(slug);
      if (excerpt !== undefined) post.excerpt = excerpt.trim();
      if (content !== undefined) post.content = content.trim();
      if (coverImage !== undefined) post.coverImage = coverImage?.trim() || null;
      if (category !== undefined) post.category = category.trim() || 'Engineering';
      if (tags !== undefined) post.tags = normalizeStringArray(tags);
      if (status === 'published' || status === 'draft') {
        post.status = status;
        if (status === 'published' && !post.publishedAt) {
          post.publishedAt = publishedAt || new Date();
        }
      }

      await post.save();
      return res.status(200).json({ message: 'Article updated.', item: post });
    } catch (error) {
      return next(error);
    }
  },
  remove: async (req, res, next) => {
    try {
      const { id } = req.params;
      const deleted = await BlogPost.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({ message: 'Article not found.' });
      }
      return res.status(200).json({ message: 'Article deleted.' });
    } catch (error) {
      return next(error);
    }
  },
};
