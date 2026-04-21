const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Doctor = require('../models/Doctor');

// Helper to generate JWT
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
};

// @desc    Register patient
// @route   POST /api/auth/signup
// @access  Public
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide name, email and password' });
        }

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }

        const user = await User.create({ name, email, password, role: 'patient' });

        const token = generateToken(user._id, user.role);

        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Login (patient / receptionist / admin)
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        if (role && user.role !== role) {
            return res.status(403).json({ success: false, message: `Account role is '${user.role}', not '${role}'` });
        }

        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const token = generateToken(user._id, user.role);

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Doctor login
// @route   POST /api/auth/doctor-login
// @access  Public
const doctorLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password' });
        }

        const doctor = await Doctor.findOne({ email });
        if (!doctor) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const isMatch = await doctor.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const token = generateToken(doctor._id, 'doctor');

        res.json({
            success: true,
            token,
            user: {
                id: doctor._id,
                name: doctor.name,
                email: doctor.email,
                role: 'doctor',
                doctorId: doctor._id,
                doctorName: doctor.name,
                department: doctor.department,
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get current logged-in user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    try {
        let profile;
        if (req.user.role === 'doctor') {
            profile = await Doctor.findById(req.user.id).select('-password');
            if (!profile) return res.status(404).json({ success: false, message: 'Doctor not found' });
            return res.json({ success: true, user: { ...profile.toObject(), role: 'doctor' } });
        }
        profile = await User.findById(req.user.id).select('-password');
        if (!profile) return res.status(404).json({ success: false, message: 'User not found' });
        res.json({ success: true, user: profile });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = { signup, login, doctorLogin, getMe };
