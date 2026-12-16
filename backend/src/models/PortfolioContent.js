import mongoose from 'mongoose';

const aboutCardSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, trim: true, maxlength: 300 },
    icon: { type: String, default: 'frontend', trim: true },
    accent: { type: String, default: 'cyan', trim: true },
  },
  { _id: false }
);

const socialLinkSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true, maxlength: 60 },
    url: { type: String, required: true, trim: true, maxlength: 500 },
    handle: { type: String, default: '', trim: true, maxlength: 120 },
  },
  { _id: false }
);

const portfolioContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: 'main',
    },
    hero: {
      greeting: { type: String, default: "HELLO, I'M", trim: true },
      name: { type: String, default: 'EYOB MOLLA', trim: true },
      title: { type: String, default: 'FULL-STACK DEVELOPER', trim: true },
      description: { type: String, default: '', trim: true },
      location: { type: String, default: 'Ethiopia', trim: true },
      availability: { type: String, default: '', trim: true },
      profileImage: { type: String, default: null },
      profileImageAlt: { type: String, default: 'Eyob Molla — Full-Stack Developer', trim: true },
      ctaProjectsLabel: { type: String, default: 'VIEW MY PROJECTS', trim: true },
      ctaContactLabel: { type: String, default: 'CONTACT ME', trim: true },
      visible: { type: Boolean, default: true },
    },
    about: {
      eyebrow: { type: String, default: '01 // PROFILE OVERVIEW', trim: true },
      heading: { type: String, default: 'ABOUT ME', trim: true },
      introduction: { type: String, default: '', trim: true },
      additionalParagraph: { type: String, default: '', trim: true },
      careerGoalLabel: { type: String, default: 'Career Goal', trim: true },
      careerGoal: { type: String, default: '', trim: true },
      cards: { type: [aboutCardSchema], default: [] },
      visible: { type: Boolean, default: true },
    },
    contact: {
      eyebrow: { type: String, default: '05 // GET IN TOUCH', trim: true },
      heading: { type: String, default: 'CONTACT ME', trim: true },
      subtitle: { type: String, default: '', trim: true },
      email: { type: String, default: '', trim: true },
      phone: { type: String, default: '', trim: true },
      location: { type: String, default: 'Ethiopia', trim: true },
      availability: { type: String, default: '', trim: true },
      responseTime: { type: String, default: 'Usually responds within 24–48 hours', trim: true },
      socialLinks: { type: [socialLinkSchema], default: [] },
    },
    resume: {
      url: { type: String, default: null },
      publicId: { type: String, default: null },
      fileName: { type: String, default: '' },
      uploadedAt: { type: Date, default: null },
    },
  },
  { timestamps: true }
);

const PortfolioContent = mongoose.model('PortfolioContent', portfolioContentSchema);

export default PortfolioContent;
