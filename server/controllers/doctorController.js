const Doctor = require('../models/Doctor');
const bcrypt = require('bcryptjs');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
    try {
        const { department } = req.query;
        const filter = department ? { department } : {};
        const doctors = await Doctor.find(filter).select('-password').sort({ name: 1 });
        res.json({ success: true, count: doctors.length, doctors });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get single doctor
// @route   GET /api/doctors/:id
// @access  Public
const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id).select('-password');
        if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
        res.json({ success: true, doctor });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Add new doctor (admin)
// @route   POST /api/doctors
// @access  Private [admin]
const addDoctor = async (req, res) => {
    try {
        const { name, email, password, department, experience, fee, phone, qualification, bio } = req.body;

        if (!name || !department) {
            return res.status(400).json({ success: false, message: 'Name and department are required' });
        }

        const doctor = await Doctor.create({
            name, email, password,
            department, experience, fee,
            phone, qualification, bio,
        });

        const { password: _, ...doctorData } = doctor.toObject();
        res.status(201).json({ success: true, doctor: doctorData });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Update doctor (admin)
// @route   PUT /api/doctors/:id
// @access  Private [admin]
const updateDoctor = async (req, res) => {
    try {
        const allowed = ['name', 'email', 'department', 'experience', 'fee', 'phone', 'qualification', 'bio', 'isAvailable'];
        const updates = {};
        allowed.forEach((field) => { if (req.body[field] !== undefined) updates[field] = req.body[field]; });

        const doctor = await Doctor.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).select('-password');
        if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
        res.json({ success: true, doctor });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Delete doctor (admin)
// @route   DELETE /api/doctors/:id
// @access  Private [admin]
const deleteDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findByIdAndDelete(req.params.id);
        if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
        res.json({ success: true, message: 'Doctor removed' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = { getDoctors, getDoctorById, addDoctor, updateDoctor, deleteDoctor };
