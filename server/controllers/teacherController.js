const Student = require('../models/Student');
const Progress = require('../models/Progress');
const Question = require('../models/Question');
const Level = require('../models/Level');

// @desc    Get students by class
// @route   GET /api/teacher/class/:classLevel/students
// @access  Private (teacher)
const getStudentsByClass = async (req, res) => {
  const classLevel = parseInt(req.params.classLevel);
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 25;
  const skip = (page - 1) * limit;

  const [students, total] = await Promise.all([
    Student.find({ classLevel }).select('-pin').sort({ name: 1 }).skip(skip).limit(limit).lean(),
    Student.countDocuments({ classLevel }),
  ]);

  res.json({
    success: true,
    students,
    pagination: { currentPage: page, totalPages: Math.ceil(total / limit), total },
  });
};

// @desc    Get detailed progress for a student
// @route   GET /api/teacher/student/:studentId/progress
// @access  Private (teacher)
const getStudentDetailedProgress = async (req, res) => {
  const { studentId } = req.params;

  const [student, progressRecords] = await Promise.all([
    Student.findById(studentId).select('-pin').lean(),
    Progress.find({ studentId })
      .populate('levelId', 'title levelNumber subject classLevel')
      .sort({ updatedAt: -1 })
      .lean(),
  ]);

  if (!student) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }

  const stats = {
    totalLevelsCompleted: progressRecords.filter((p) => p.isCompleted).length,
    totalStarsEarned: progressRecords.reduce((sum, p) => sum + (p.starsEarned || 0), 0),
    totalTimeSpent: progressRecords.reduce((sum, p) => sum + (p.timeSpent || 0), 0),
    averageScore:
      progressRecords.length > 0
        ? Math.round(progressRecords.reduce((sum, p) => sum + (p.score || 0), 0) / progressRecords.length)
        : 0,
    subjectBreakdown: {},
  };

  progressRecords.forEach((p) => {
    if (!stats.subjectBreakdown[p.subject]) {
      stats.subjectBreakdown[p.subject] = { levels: 0, stars: 0 };
    }
    stats.subjectBreakdown[p.subject].levels++;
    stats.subjectBreakdown[p.subject].stars += p.starsEarned || 0;
  });

  res.json({ success: true, student, progressRecords, stats });
};

// @desc    Add a question
// @route   POST /api/teacher/questions
// @access  Private (teacher)
const addQuestion = async (req, res) => {
  const { levelId, subject, classLevel, type, content, contentHindi, options, correctAnswer, imageUrl, difficulty } =
    req.body;

  if (!levelId || !subject || !classLevel || !type || !content || correctAnswer === undefined) {
    return res.status(400).json({ success: false, message: 'Missing required question fields' });
  }

  const level = await Level.findById(levelId);
  if (!level) {
    return res.status(404).json({ success: false, message: 'Level not found' });
  }

  const orderIndex = await Question.countDocuments({ levelId });

  const question = await Question.create({
    levelId,
    subject,
    classLevel: parseInt(classLevel),
    type,
    content,
    contentHindi: contentHindi || '',
    options: options || [],
    correctAnswer,
    imageUrl: imageUrl || null,
    difficulty: difficulty || 'easy',
    orderIndex,
  });

  // Update level question count
  await Level.findByIdAndUpdate(levelId, { $inc: { questionCount: 1 } });

  res.status(201).json({ success: true, message: 'Question added!', question });
};

// @desc    Edit a question
// @route   PUT /api/teacher/questions/:questionId
// @access  Private (teacher)
const editQuestion = async (req, res) => {
  const { questionId } = req.params;
  const updates = req.body;

  const question = await Question.findByIdAndUpdate(questionId, { $set: updates }, { new: true, runValidators: true });

  if (!question) {
    return res.status(404).json({ success: false, message: 'Question not found' });
  }

  res.json({ success: true, message: 'Question updated!', question });
};

// @desc    Delete a question
// @route   DELETE /api/teacher/questions/:questionId
// @access  Private (teacher)
const deleteQuestion = async (req, res) => {
  const { questionId } = req.params;
  const question = await Question.findByIdAndDelete(questionId);
  if (!question) {
    return res.status(404).json({ success: false, message: 'Question not found' });
  }
  await Level.findByIdAndUpdate(question.levelId, { $inc: { questionCount: -1 } });
  res.json({ success: true, message: 'Question deleted!' });
};

// @desc    Get questions for a level
// @route   GET /api/teacher/level/:levelId/questions
// @access  Private (teacher)
const getQuestionsByLevel = async (req, res) => {
  const { levelId } = req.params;
  const questions = await Question.find({ levelId }).sort({ orderIndex: 1 }).lean();
  res.json({ success: true, questions, count: questions.length });
};

module.exports = {
  getStudentsByClass,
  getStudentDetailedProgress,
  addQuestion,
  editQuestion,
  deleteQuestion,
  getQuestionsByLevel,
};
