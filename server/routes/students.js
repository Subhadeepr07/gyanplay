const express = require('express');
const { getProfile, getLeaderboard, updateXP, getStudentsByClass } = require('../controllers/studentController');
const { protect, teacherOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', protect, getProfile);
router.get('/leaderboard/:classLevel', protect, getLeaderboard);
router.patch('/xp', protect, updateXP);
router.get('/class/:classLevel', protect, teacherOnly, getStudentsByClass);

module.exports = router;
