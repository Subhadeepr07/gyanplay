const mongoose = require('mongoose');

const levelSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: true,
      enum: ['Maths', 'Science', 'English', 'Social Science'],
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
    },
    classLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 8,
    },
    levelNumber: {
      type: Number,
      required: true,
      min: 1,
    },
    title: {
      type: String,
      required: true,
    },
    titleHindi: {
      type: String,
      required: true,
    },
    description: String,
    descriptionHindi: String,
    unlockCondition: {
      minStarsRequired: {
        type: Number,
        default: 0,
      },
      previousLevelId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Level',
        default: null,
      },
    },
    xpReward: {
      type: Number,
      default: 50,
    },
    questionCount: {
      type: Number,
      default: 5,
    },
    gameType: {
      type: String,
      enum: ['mcq', 'drag-drop', 'fill-blank', 'match', 'map-tap', 'true-false', 'mixed'],
      default: 'mcq',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

levelSchema.index({ subject: 1, classLevel: 1, levelNumber: 1 });
levelSchema.index({ subjectId: 1, classLevel: 1 });
levelSchema.index({ classLevel: 1 });

module.exports = mongoose.model('Level', levelSchema);
