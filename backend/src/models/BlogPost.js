import mongoose from 'mongoose';

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: { type: String, required: true, unique: true, trim: true, maxlength: 200 },
    excerpt: { type: String, default: '', trim: true, maxlength: 500 },
    content: { type: String, required: true, trim: true, maxlength: 20000 },
    coverImage: { type: String, default: null },
    category: { type: String, default: 'Engineering', trim: true, maxlength: 60 },
    tags: { type: [String], default: [] },
    publishedAt: { type: Date, default: null },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
  },
  { timestamps: true }
);

const BlogPost = mongoose.model('BlogPost', blogPostSchema);

export default BlogPost;
