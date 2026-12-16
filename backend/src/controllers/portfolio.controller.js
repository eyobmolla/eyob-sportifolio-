import mongoose from 'mongoose';
import cloudinary, { isCloudinaryConfigured } from '../config/cloudinary.js';
import Activity from '../models/Activity.js';
import BlogPost from '../models/BlogPost.js';
import ContactMessage from '../models/ContactMessage.js';
import Education from '../models/Education.js';
import Experience from '../models/Experience.js';
import PortfolioContent from '../models/PortfolioContent.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';
import SkillCategory from '../models/SkillCategory.js';
import Testimonial from '../models/Testimonial.js';
import { isValidEmail, isValidOptionalUrl } from '../utils/validators.js';

async function getOrCreateContent() {
  let content = await PortfolioContent.findOne({ key: 'main' });
  if (!content) {
    content = await PortfolioContent.create({ key: 'main' });
  }
  return content;
}

export async function getPublicPortfolio(req, res, next) {
  try {
    const [
      content,
      skillCategories,
      projects,
      experiences,
      educations,
      services,
      testimonials,
      blogs,
      activities,
    ] = await Promise.all([
      PortfolioContent.findOne({ key: 'main' }).lean(),
      SkillCategory.find().sort({ order: 1, createdAt: 1 }).lean(),
      Project.find({ visible: { $ne: false } }).sort({ featured: -1, order: 1, createdAt: 1 }).lean(),
      Experience.find({ visible: { $ne: false } }).sort({ order: 1, createdAt: -1 }).lean(),
      Education.find({ visible: { $ne: false } }).sort({ order: 1, createdAt: -1 }).lean(),
      Service.find({ visible: { $ne: false } }).sort({ order: 1, createdAt: 1 }).lean(),
      Testimonial.find({ visible: { $ne: false } }).sort({ order: 1, createdAt: -1 }).lean(),
      BlogPost.find({ status: 'published' }).sort({ publishedAt: -1, createdAt: -1 }).lean(),
      Activity.find({ visible: { $ne: false } }).sort({ order: 1, createdAt: -1 }).lean(),
    ]);

    return res.status(200).json({
      hero: content?.hero || null,
      about: content?.about || null,
      contact: content?.contact || null,
      resume: content?.resume || null,
      skillCategories,
      projects,
      experiences,
      educations,
      services,
      testimonials,
      blogs,
      activities,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getAdminOverviewStats(req, res, next) {
  try {
    const [
      projectsCount,
      skillCategories,
      experiencesCount,
      educationsCount,
      publishedBlogsCount,
      unreadMessagesCount,
    ] = await Promise.all([
      Project.countDocuments(),
      SkillCategory.find().lean(),
      Experience.countDocuments(),
      Education.countDocuments(),
      BlogPost.countDocuments({ status: 'published' }),
      ContactMessage.countDocuments({ status: 'unread' }),
    ]);

    const totalSkillsCount = skillCategories.reduce(
      (acc, cat) => acc + (cat.skills?.length || 0),
      0
    );

    const dbStateMap = {
      0: 'Disconnected',
      1: 'Connected',
      2: 'Connecting',
      3: 'Disconnecting',
    };

    return res.status(200).json({
      stats: {
        projects: projectsCount,
        skillCategories: skillCategories.length,
        totalSkills: totalSkillsCount,
        experiences: experiencesCount,
        educations: educationsCount,
        publishedBlogs: publishedBlogsCount,
        unreadMessages: unreadMessagesCount,
        dbStatus: dbStateMap[mongoose.connection.readyState] || 'Unknown',
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateHero(req, res, next) {
  try {
    const {
      greeting,
      name,
      title,
      description,
      location,
      availability,
      profileImage,
      profileImageAlt,
      ctaProjectsLabel,
      ctaContactLabel,
      visible,
    } = req.body || {};

    if (!name?.trim() || !title?.trim() || !description?.trim()) {
      return res.status(400).json({
        message: 'Hero name, title, and description are required.',
      });
    }

    if (profileImage && !isValidOptionalUrl(profileImage) && !profileImage.startsWith('/')) {
      return res.status(400).json({
        message: 'Profile image must be a valid URL or relative path.',
      });
    }

    const content = await getOrCreateContent();
    content.hero = {
      greeting: greeting?.trim() || "HELLO, I'M",
      name: name.trim(),
      title: title.trim(),
      description: description.trim(),
      location: location?.trim() || 'Ethiopia',
      availability: availability?.trim() || '',
      profileImage: profileImage?.trim() || null,
      profileImageAlt: profileImageAlt?.trim() || `${name.trim()} — ${title.trim()}`,
      ctaProjectsLabel: ctaProjectsLabel?.trim() || 'VIEW MY PROJECTS',
      ctaContactLabel: ctaContactLabel?.trim() || 'CONTACT ME',
      visible: visible === undefined ? true : Boolean(visible),
    };

    await content.save();
    return res.status(200).json({ message: 'Hero section updated.', hero: content.hero });
  } catch (error) {
    return next(error);
  }
}

export async function updateAbout(req, res, next) {
  try {
    const {
      eyebrow,
      heading,
      introduction,
      additionalParagraph,
      careerGoalLabel,
      careerGoal,
      cards,
      visible,
    } = req.body || {};

    if (!introduction?.trim() || !careerGoal?.trim()) {
      return res.status(400).json({
        message: 'Introduction and career goal are required.',
      });
    }

    const content = await getOrCreateContent();
    content.about = {
      eyebrow: eyebrow?.trim() || '01 // PROFILE OVERVIEW',
      heading: heading?.trim() || 'ABOUT ME',
      introduction: introduction.trim(),
      additionalParagraph: additionalParagraph?.trim() || '',
      careerGoalLabel: careerGoalLabel?.trim() || 'Career Goal',
      careerGoal: careerGoal.trim(),
      cards: Array.isArray(cards) ? cards : content.about?.cards || [],
      visible: visible === undefined ? true : Boolean(visible),
    };

    await content.save();
    return res.status(200).json({ message: 'About section updated.', about: content.about });
  } catch (error) {
    return next(error);
  }
}

export async function updateContact(req, res, next) {
  try {
    const {
      eyebrow,
      heading,
      subtitle,
      email,
      phone,
      location,
      availability,
      responseTime,
      socialLinks,
    } = req.body || {};

    if (email && !isValidEmail(email)) {
      return res.status(400).json({ message: 'Please provide a valid contact email.' });
    }

    if (Array.isArray(socialLinks)) {
      for (const link of socialLinks) {
        if (!link?.label?.trim() || !link?.url?.trim()) {
          return res.status(400).json({
            message: 'Each social link must include a label and URL.',
          });
        }
        if (!isValidOptionalUrl(link.url)) {
          return res.status(400).json({
            message: `Invalid URL for ${link.label}. Must start with http:// or https://.`,
          });
        }
      }
    }

    const content = await getOrCreateContent();
    content.contact = {
      eyebrow: eyebrow?.trim() || '05 // GET IN TOUCH',
      heading: heading?.trim() || 'CONTACT ME',
      subtitle: subtitle?.trim() || '',
      email: email?.trim() || '',
      phone: phone?.trim() || '',
      location: location?.trim() || 'Ethiopia',
      availability: availability?.trim() || '',
      responseTime: responseTime?.trim() || 'Usually responds within 24–48 hours',
      socialLinks: Array.isArray(socialLinks)
        ? socialLinks.map((link, index) => ({
            id: link.id?.trim() || `social-${index + 1}`,
            label: link.label.trim(),
            url: link.url.trim(),
            handle: link.handle?.trim() || '',
          }))
        : content.contact?.socialLinks || [],
    };

    await content.save();
    return res.status(200).json({ message: 'Contact settings updated.', contact: content.contact });
  } catch (error) {
    return next(error);
  }
}

export async function updateResume(req, res, next) {
  try {
    const { url, publicId, fileName } = req.body || {};
    if (!url?.trim()) {
      return res.status(400).json({ message: 'Resume URL is required.' });
    }

    const content = await getOrCreateContent();
    content.resume = {
      url: url.trim(),
      publicId: publicId?.trim() || null,
      fileName: fileName?.trim() || 'Eyob_Molla_Resume.pdf',
      uploadedAt: new Date(),
    };

    await content.save();
    return res.status(200).json({ message: 'Resume updated.', resume: content.resume });
  } catch (error) {
    return next(error);
  }
}

export async function downloadResume(req, res, next) {
  try {
    const content = await PortfolioContent.findOne({ key: 'main' }).lean();
    const resume = content?.resume;
    if (!resume?.url) {
      return res.status(404).json({ message: 'No resume uploaded.' });
    }

    if (resume.publicId && isCloudinaryConfigured()) {
      const isPreview = req.query.preview === '1';
      const signedUrl = cloudinary.utils.private_download_url(resume.publicId, 'pdf', {
        resource_type: 'raw',
        type: 'upload',
        attachment: !isPreview,
      });
      return res.redirect(signedUrl);
    }

    return res.redirect(resume.url);
  } catch (error) {
    return next(error);
  }
}

export async function deleteResume(req, res, next) {
  try {
    const content = await getOrCreateContent();
    content.resume = {
      url: null,
      publicId: null,
      fileName: '',
      uploadedAt: null,
    };
    await content.save();
    return res.status(200).json({ message: 'Resume deleted.', resume: content.resume });
  } catch (error) {
    return next(error);
  }
}
