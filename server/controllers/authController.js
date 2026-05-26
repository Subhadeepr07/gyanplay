const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// @desc    Register a new student
// @route   POST /api/auth/student/register
// @access  Public
const studentRegister = async (req, res) => {
  const { name, pin, classLevel, avatar } = req.body;

  if (!name || !pin || !classLevel) {
    return res.status(400).json({ success: false, message: 'Name, PIN and class level are required' });
  }
  if (!/^\d{4}$/.test(pin)) {
    return res.status(400).json({ success: false, message: 'PIN must be exactly 4 digits' });
  }

  const existingStudent = await Student.findOne({
    name: { $regex: new RegExp(`^${name}$`, 'i') },
    classLevel: parseInt(classLevel),
  });
  if (existingStudent) {
    return res.status(400).json({ success: false, message: 'A student with this name already exists in this class' });
  }

  const student = await Student.create({
    name: name.trim(),
    pin,
    classLevel: parseInt(classLevel),
    avatar: avatar || 'avatar1',
  });

  const token = generateToken(student._id, 'student');
  res.status(201).json({
    success: true,
    message: 'Student registered successfully!',
    token,
    student: {
      _id: student._id,
      name: student.name,
      classLevel: student.classLevel,
      xp: student.xp,
      badges: student.badges,
      streak: student.streak,
      totalStars: student.totalStars,
      avatar: student.avatar,
    },
  });
};

// @desc    Login student with name + PIN
// @route   POST /api/auth/student/login
// @access  Public
const studentLogin = async (req, res) => {
  const { name, pin, classLevel } = req.body;

  if (!name || !pin || !classLevel) {
    return res.status(400).json({ success: false, message: 'Name, PIN and class level are required' });
  }

  const student = await Student.findOne({
    name: { $regex: new RegExp(`^${name.trim()}$`, 'i') },
    classLevel: parseInt(classLevel),
  });

  if (!student) {
    return res.status(401).json({ success: false, message: 'Student not found. Check your name and class.' });
  }

  const isMatch = await student.comparePin(pin);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Incorrect PIN. Try again!' });
  }

  // Update streak
  student.updateStreak();
  await student.save();

  const token = generateToken(student._id, 'student');
  res.json({
    success: true,
    message: `Welcome back, ${student.name}! 🎉`,
    token,
    student: {
      _id: student._id,
      name: student.name,
      classLevel: student.classLevel,
      xp: student.xp,
      badges: student.badges,
      streak: student.streak,
      totalStars: student.totalStars,
      totalQuestionsCorrect: student.totalQuestionsCorrect,
      avatar: student.avatar,
      lastActiveDate: student.lastActiveDate,
    },
  });
};

// @desc    Login teacher with email + password
// @route   POST /api/auth/teacher/login
// @access  Public
const teacherLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  const teacher = await Teacher.findOne({ email: email.toLowerCase().trim() });
  if (!teacher) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const isMatch = await teacher.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const token = generateToken(teacher._id, 'teacher');
  res.json({
    success: true,
    message: `Welcome, ${teacher.name}!`,
    token,
    teacher: {
      _id: teacher._id,
      name: teacher.name,
      email: teacher.email,
      assignedClasses: teacher.assignedClasses,
      isAdmin: teacher.isAdmin,
    },
  });
};

// @desc    Register teacher (admin only via seeder or direct)
// @route   POST /api/auth/teacher/register
// @access  Public (should be restricted in production)
const teacherRegister = async (req, res) => {
  const { name, email, password, assignedClasses } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
  }

  const existing = await Teacher.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    return res.status(400).json({ success: false, message: 'Teacher with this email already exists' });
  }

  const teacher = await Teacher.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password,
    assignedClasses: assignedClasses || [],
  });

  const token = generateToken(teacher._id, 'teacher');
  res.status(201).json({
    success: true,
    message: 'Teacher registered successfully!',
    token,
    teacher: {
      _id: teacher._id,
      name: teacher.name,
      email: teacher.email,
      assignedClasses: teacher.assignedClasses,
    },
  });
};

module.exports = { studentRegister, studentLogin, teacherLogin, teacherRegister };
