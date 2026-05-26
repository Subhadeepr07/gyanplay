const Subject = require('../models/Subject');
const Level = require('../models/Level');
const Question = require('../models/Question');

// @desc    Get all subjects
// @route   GET /api/subjects
// @access  Public
const getAllSubjects = async (req, res) => {
  const subjects = await Subject.find({ isActive: true }).lean();
  res.json({ success: true, subjects });
};

// @desc    Get levels for a subject and class
// @route   GET /api/subjects/:subjectId/levels?class=3
// @access  Private
const getLevelsBySubject = async (req, res) => {
  const { subjectId } = req.params;
  const classLevel = parseInt(req.query.class) || 1;

  const levels = await Level.find({ subjectId, classLevel, isActive: true })
    .sort({ levelNumber: 1 })
    .select('-__v')
    .lean();

  res.json({ success: true, levels, count: levels.length });
};

// @desc    Get single level with questions
// @route   GET /api/levels/:levelId
// @access  Private
const getLevelDetail = async (req, res) => {
  const { levelId } = req.params;

  const level = await Level.findById(levelId).lean();
  if (!level) {
    return res.status(404).json({ success: false, message: 'Level not found' });
  }

  const questions = await Question.find({ levelId, isActive: true })
    .sort({ orderIndex: 1 })
    .select('-__v')
    .lean();

  res.json({ success: true, level, questions });
};

// @desc    Get all levels for a subject (all classes, teacher view)
// @route   GET /api/subjects/:subjectId/all-levels
// @access  Private (teacher)
const getAllLevelsBySubject = async (req, res) => {
  const { subjectId } = req.params;
  const levels = await Level.find({ subjectId, isActive: true })
    .sort({ classLevel: 1, levelNumber: 1 })
    .lean();
  res.json({ success: true, levels });
};

module.exports = { getAllSubjects, getLevelsBySubject, getLevelDetail, getAllLevelsBySubject };
