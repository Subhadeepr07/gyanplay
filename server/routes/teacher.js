const express = require('express');
const {
  getStudentsByClass,
  getStudentDetailedProgress,
  addQuestion,
  editQuestion,
  deleteQuestion,
  getQuestionsByLevel,
} = require('../controllers/teacherController');
const { protect, teacherOnly } = require('../middleware/auth');

const router = express.Router();

// All teacher routes require authentication and teacher role
router.use(protect, teacherOnly);

router.get('/class/:classLevel/students', getStudentsByClass);
router.get('/student/:studentId/progress', getStudentDetailedProgress);
router.get('/level/:levelId/questions', getQuestionsByLevel);
router.post('/questions', addQuestion);
router.put('/questions/:questionId', editQuestion);
router.delete('/questions/:questionId', deleteQuestion);

module.exports = router;
