import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    authorName: { type: String, required: true, trim: true, maxlength: 120 },
    authorRole: { type: String, default: '', trim: true, maxlength: 120 },
    organization: { type: String, default: '', trim: true, maxlength: 140 },
    avatarUrl: { type: String, default: null },
    content: { type: String, required: true, trim: true, maxlength: 1200 },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Testimonial = mongoose.model('Testimonial', testimonialSchema);

export default Testimonial;
