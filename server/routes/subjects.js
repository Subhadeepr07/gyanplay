const express = require('express');
const { getAllSubjects, getLevelsBySubject, getLevelDetail, getAllLevelsBySubject } = require('../controllers/subjectController');
const { protect, teacherOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllSubjects);
router.get('/:subjectId/levels', protect, getLevelsBySubject);
router.get('/:subjectId/all-levels', protect, teacherOnly, getAllLevelsBySubject);

// Level detail (nested route for convenience)
router.get('/levels/:levelId', protect, getLevelDetail);

module.exports = router;
