import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 600 },
    technologies: { type: [String], default: [] },
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Concept', 'Planned'],
      default: 'In Progress',
    },
    demoStatus: {
      type: String,
      enum: ['Live Demo available', 'Walkthrough only', 'Coming soon'],
      default: 'Coming soon',
    },
    demoId: { type: String, default: null, trim: true },
    image: { type: String, default: null },
    githubUrl: { type: String, default: null },
    liveUrl: { type: String, default: null },
    accent: {
      type: String,
      enum: ['violet', 'cyan', 'blue'],
      default: 'violet',
    },
    tag: { type: String, default: 'PROJECT', trim: true, maxlength: 50 },
    category: { type: String, default: 'Full-Stack', trim: true, maxlength: 60 },
    featured: { type: Boolean, default: false },
    visible: { type: Boolean, default: true },
    role: { type: String, default: '', trim: true, maxlength: 160 },
    problem: { type: String, default: '', trim: true, maxlength: 1000 },
    solution: { type: String, default: '', trim: true, maxlength: 1000 },
    lessonsLearned: { type: String, default: '', trim: true, maxlength: 1000 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Project = mongoose.model('Project', projectSchema);

export default Project;
