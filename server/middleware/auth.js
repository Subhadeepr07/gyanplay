const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role === 'student') {
      req.user = await Student.findById(decoded.id).select('-pin');
      req.userRole = 'student';
    } else if (decoded.role === 'teacher') {
      req.user = await Teacher.findById(decoded.id).select('-password');
      req.userRole = 'teacher';
    }
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};

const teacherOnly = (req, res, next) => {
  if (req.userRole !== 'teacher') {
    return res.status(403).json({ success: false, message: 'Teacher access required' });
  }
  next();
};

const studentOnly = (req, res, next) => {
  if (req.userRole !== 'student') {
    return res.status(403).json({ success: false, message: 'Student access required' });
  }
  next();
};

module.exports = { protect, teacherOnly, studentOnly };
