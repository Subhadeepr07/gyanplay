const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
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
    },
    starsEarned: {
      type: Number,
      default: 0,
      min: 0,
      max: 3,
    },
    xpEarned: {
      type: Number,
      default: 0,
    },
    score: {
      type: Number,
      default: 0,
    },
    totalQuestions: {
      type: Number,
      default: 0,
    },
    correctAnswers: {
      type: Number,
      default: 0,
    },
    timeSpent: {
      type: Number, // seconds
      default: 0,
    },
    attempts: {
      type: Number,
      default: 1,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

progressSchema.index({ studentId: 1 });
progressSchema.index({ levelId: 1 });
progressSchema.index({ studentId: 1, levelId: 1 }, { unique: true });
progressSchema.index({ studentId: 1, subject: 1 });

module.exports = mongoose.model('Progress', progressSchema);
