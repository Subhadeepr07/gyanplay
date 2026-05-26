const express = require('express');
const { saveProgress, getStudentProgress, getProgressByLevel } = require('../controllers/progressController');
const { protect, teacherOnly } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, saveProgress);
router.get('/student/:studentId', protect, getStudentProgress);
router.get('/level/:levelId', protect, teacherOnly, getProgressByLevel);

module.exports = router;
