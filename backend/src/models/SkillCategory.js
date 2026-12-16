import mongoose from 'mongoose';

const skillItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 60 },
    iconKey: { type: String, default: 'code', trim: true, maxlength: 40 },
    iconUrl: { type: String, default: null, trim: true, maxlength: 500 },
    proficiency: { type: String, default: '', trim: true, maxlength: 40 },
  },
  { _id: false }
);

const skillCategorySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 80 },
    icon: { type: String, default: 'frontend', trim: true },
    accent: {
      type: String,
      enum: ['cyan', 'violet', 'indigo', 'blue'],
      default: 'cyan',
    },
    order: { type: Number, default: 0 },
    skills: { type: [skillItemSchema], default: [] },
  },
  { timestamps: true }
);

const SkillCategory = mongoose.model('SkillCategory', skillCategorySchema);

export default SkillCategory;
