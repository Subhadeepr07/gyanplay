const express = require('express');
const { studentRegister, studentLogin, teacherLogin, teacherRegister } = require('../controllers/authController');

const router = express.Router();

// Student auth
router.post('/student/register', studentRegister);
router.post('/student/login', studentLogin);

// Teacher auth
router.post('/teacher/login', teacherLogin);
router.post('/teacher/register', teacherRegister);

module.exports = router;
