const express = require('express');
const router = express.Router();
const { signup, login, doctorLogin, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// POST /api/auth/signup
router.post('/signup', signup);

// POST /api/auth/login   (patient / receptionist / admin)
router.post('/login', login);

// POST /api/auth/doctor-login
router.post('/doctor-login', doctorLogin);

// GET /api/auth/me
router.get('/me', protect, getMe);

module.exports = router;
