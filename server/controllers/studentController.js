const Student = require('../models/Student');
const Progress = require('../models/Progress');

const BADGE_DEFINITIONS = {
  first_star: { condition: (s) => s.totalStars >= 1 },
  ten_correct: { condition: (s) => s.totalQuestionsCorrect >= 10 },
  week_streak: { condition: (s) => s.streak >= 7 },
  first_level: { condition: (_, progressCount) => progressCount >= 1 },
  perfect_score: { condition: (_, __, hasPerfect) => hasPerfect },
};

// @desc    Get student profile
// @route   GET /api/students/profile
// @access  Private (student)
const getProfile = async (req, res) => {
  const student = await Student.findById(req.user._id).select('-pin');
  if (!student) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }
  res.json({ success: true, student });
};

// @desc    Get class leaderboard
// @route   GET /api/students/leaderboard/:classLevel
// @access  Private (student or teacher)
const getLeaderboard = async (req, res) => {
  const classLevel = parseInt(req.params.classLevel);
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  if (classLevel < 1 || classLevel > 8) {
    return res.status(400).json({ success: false, message: 'Invalid class level' });
  }

  const [students, total] = await Promise.all([
    Student.find({ classLevel })
      .select('name xp badges streak totalStars avatar')
      .sort({ xp: -1, totalStars: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Student.countDocuments({ classLevel }),
  ]);

  const studentsWithRank = students.map((s, index) => ({
    ...s,
    rank: skip + index + 1,
  }));

  res.json({
    success: true,
    leaderboard: studentsWithRank,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalStudents: total,
      hasMore: skip + limit < total,
    },
  });
};

// @desc    Update student XP
// @route   PATCH /api/students/xp
// @access  Private (student)
const updateXP = async (req, res) => {
  const { xpToAdd, correctAnswers, starsEarned } = req.body;

  const student = await Student.findById(req.user._id);
  if (!student) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }

  student.xp += Math.max(0, parseInt(xpToAdd) || 0);
  if (correctAnswers) student.totalQuestionsCorrect += parseInt(correctAnswers);
  if (starsEarned) student.totalStars += parseInt(starsEarned);

  // Check for new badges
  const newBadges = [];
  const progressCount = await Progress.countDocuments({ studentId: student._id, isCompleted: true });
  const hasPerfect = await Progress.findOne({ studentId: student._id, starsEarned: 3 });

  for (const [badgeName, def] of Object.entries(BADGE_DEFINITIONS)) {
    if (!student.badges.includes(badgeName) && def.condition(student, progressCount, !!hasPerfect)) {
      student.badges.push(badgeName);
      newBadges.push(badgeName);
    }
  }

  await student.save();

  res.json({
    success: true,
    message: 'XP updated!',
    xp: student.xp,
    totalStars: student.totalStars,
    totalQuestionsCorrect: student.totalQuestionsCorrect,
    badges: student.badges,
    newBadges,
  });
};

// @desc    Get all students (teacher view - by class)
// @route   GET /api/students/class/:classLevel
// @access  Private (teacher)
const getStudentsByClass = async (req, res) => {
  const classLevel = parseInt(req.params.classLevel);
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 25;
  const skip = (page - 1) * limit;

  const [students, total] = await Promise.all([
    Student.find({ classLevel })
      .select('-pin')
      .sort({ name: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Student.countDocuments({ classLevel }),
  ]);

  res.json({
    success: true,
    students,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      total,
      hasMore: skip + limit < total,
    },
  });
};

module.exports = { getProfile, getLeaderboard, updateXP, getStudentsByClass };
