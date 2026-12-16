import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, required: true, trim: true, maxlength: 160 },
    degree: { type: String, required: true, trim: true, maxlength: 140 },
    fieldOfStudy: { type: String, default: '', trim: true, maxlength: 140 },
    startDate: { type: String, required: true, trim: true, maxlength: 40 },
    graduationDate: { type: String, default: '', trim: true, maxlength: 40 },
    current: { type: Boolean, default: false },
    achievements: { type: [String], default: [] },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Education = mongoose.model('Education', educationSchema);

export default Education;
