const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      enum: ['Maths', 'Science', 'English', 'Social Science'],
      unique: true,
    },
    nameHindi: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: String,
    descriptionHindi: String,
    icon: {
      type: String,
      default: '📚',
    },
    color: {
      type: String,
      default: '#6366f1',
    },
    colorLight: {
      type: String,
      default: '#e0e7ff',
    },
    totalLevels: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

subjectSchema.index({ slug: 1 });

module.exports = mongoose.model('Subject', subjectSchema);
