const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    levelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Level',
      required: true,
    },
    subject: {
      type: String,
      required: true,
      enum: ['Maths', 'Science', 'English', 'Social Science'],
    },
    classLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 8,
    },
    type: {
      type: String,
      required: true,
      enum: ['mcq', 'drag-drop', 'fill-blank', 'match', 'map-tap', 'true-false'],
    },
    content: {
      type: String,
      required: true,
    },
    contentHindi: {
      type: String,
      default: '',
    },
    options: [
      {
        id: String,
        text: String,
        textHindi: String,
        imageUrl: String,
      },
    ],
    correctAnswer: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    explanation: String,
    explanationHindi: String,
    imageUrl: {
      type: String,
      default: null,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'easy',
    },
    points: {
      type: Number,
      default: 10,
    },
    orderIndex: {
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

questionSchema.index({ levelId: 1, orderIndex: 1 });
questionSchema.index({ subject: 1, classLevel: 1 });
questionSchema.index({ levelId: 1 });

module.exports = mongoose.model('Question', questionSchema);
