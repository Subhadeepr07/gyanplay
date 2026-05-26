const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const BADGE_NAMES = [
  'first_star',
  'ten_correct',
  'week_streak',
  'subject_master_science',
  'subject_master_maths',
  'subject_master_english',
  'subject_master_social',
  'first_level',
  'speed_demon',
  'perfect_score',
];

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    pin: {
      type: String,
      required: [true, 'PIN is required'],
      minlength: [4, 'PIN must be 4 digits'],
    },
    classLevel: {
      type: Number,
      required: [true, 'Class level is required'],
      min: [1, 'Class must be between 1 and 8'],
      max: [8, 'Class must be between 1 and 8'],
    },
    xp: {
      type: Number,
      default: 0,
      min: 0,
    },
    badges: [
      {
        type: String,
        enum: BADGE_NAMES,
      },
    ],
    streak: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastActiveDate: {
      type: Date,
      default: null,
    },
    totalStars: {
      type: Number,
      default: 0,
    },
    totalQuestionsCorrect: {
      type: Number,
      default: 0,
    },
    avatar: {
      type: String,
      default: 'avatar1',
      enum: ['avatar1', 'avatar2', 'avatar3', 'avatar4', 'avatar5', 'avatar6'],
    },
  },
  {
    timestamps: true,
  }
);

// ─── Indexes ─────────────────────────────────────────────────────────────────
studentSchema.index({ name: 1, classLevel: 1 });
studentSchema.index({ classLevel: 1, xp: -1 });
studentSchema.index({ classLevel: 1 });

// ─── Hash PIN before save ─────────────────────────────────────────────────────
studentSchema.pre('save', async function (next) {
  if (!this.isModified('pin')) return next();
  const rounds = parseInt(process.env.BCRYPT_ROUNDS) || 10;
  this.pin = await bcrypt.hash(this.pin, rounds);
  next();
});

// ─── Compare PIN ──────────────────────────────────────────────────────────────
studentSchema.methods.comparePin = async function (enteredPin) {
  return bcrypt.compare(enteredPin, this.pin);
};

// ─── Update streak ────────────────────────────────────────────────────────────
studentSchema.methods.updateStreak = function () {
  const today = new Date();
  const last = this.lastActiveDate;
  if (!last) {
    this.streak = 1;
  } else {
    const diffDays = Math.floor((today - last) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      this.streak += 1;
    } else if (diffDays > 1) {
      this.streak = 1;
    }
    // diffDays === 0 means same day, no change
  }
  this.lastActiveDate = today;
};

module.exports = mongoose.model('Student', studentSchema);
