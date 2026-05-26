const Progress = require('../models/Progress');
const Student = require('../models/Student');
const Level = require('../models/Level');

// @desc    Save or update progress for a level
// @route   POST /api/progress
// @access  Private (student)
const saveProgress = async (req, res) => {
  const {
    levelId,
    subject,
    classLevel,
    starsEarned,
    xpEarned,
    score,
    totalQuestions,
    correctAnswers,
    timeSpent,
    isCompleted,
  } = req.body;

  const studentId = req.user._id;

  if (!levelId || !subject || !classLevel) {
    return res.status(400).json({ success: false, message: 'levelId, subject, and classLevel are required' });
  }

  // Verify level exists
  const level = await Level.findById(levelId);
  if (!level) {
    return res.status(404).json({ success: false, message: 'Level not found' });
  }

  // Upsert progress
  const progress = await Progress.findOneAndUpdate(
    { studentId, levelId },
    {
      $set: {
        subject,
        classLevel: parseInt(classLevel),
        starsEarned: Math.min(3, Math.max(0, parseInt(starsEarned) || 0)),
        xpEarned: parseInt(xpEarned) || 0,
        score: parseInt(score) || 0,
        totalQuestions: parseInt(totalQuestions) || 0,
        correctAnswers: parseInt(correctAnswers) || 0,
        timeSpent: parseInt(timeSpent) || 0,
        isCompleted: Boolean(isCompleted),
        completedAt: isCompleted ? new Date() : null,
      },
      $inc: { attempts: 1 },
      $setOnInsert: { studentId, levelId },
    },
    { upsert: true, new: true }
  );

  // Update student XP and stats
  if (isCompleted && xpEarned > 0) {
    await Student.findByIdAndUpdate(studentId, {
      $inc: {
        xp: parseInt(xpEarned) || 0,
        totalStars: parseInt(starsEarned) || 0,
        totalQuestionsCorrect: parseInt(correctAnswers) || 0,
      },
    });
  }

  res.json({ success: true, message: 'Progress saved!', progress });
};

// @desc    Get all progress for a student
// @route   GET /api/progress/student/:studentId
// @access  Private
const getStudentProgress = async (req, res) => {
  const { studentId } = req.params;
  const { subject } = req.query;

  // Students can only see their own progress
  if (req.userRole === 'student' && req.user._id.toString() !== studentId) {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  const filter = { studentId };
  if (subject) filter.subject = subject;

  const progress = await Progress.find(filter)
    .populate('levelId', 'title levelNumber classLevel subject')
    .sort({ createdAt: -1 })
    .lean();

  // Group by subject
  const grouped = progress.reduce((acc, p) => {
    if (!acc[p.subject]) acc[p.subject] = [];
    acc[p.subject].push(p);
    return acc;
  }, {});

  res.json({ success: true, progress, grouped, total: progress.length });
};

// @desc    Get progress for a specific level (all students)
// @route   GET /api/progress/level/:levelId
// @access  Private (teacher)
const getProgressByLevel = async (req, res) => {
  const { levelId } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [records, total] = await Promise.all([
    Progress.find({ levelId })
      .populate('studentId', 'name classLevel avatar')
      .sort({ starsEarned: -1, score: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Progress.countDocuments({ levelId }),
  ]);

  res.json({
    success: true,
    records,
    pagination: { currentPage: page, totalPages: Math.ceil(total / limit), total },
  });
};

module.exports = { saveProgress, getStudentProgress, getProgressByLevel };
