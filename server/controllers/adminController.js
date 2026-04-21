const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const Department = require('../models/Department');

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/stats
// @access  Private [admin]
const getStats = async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];

        const [totalDoctors, totalPatients, totalAppointments, todayAppointments, availableDoctors, totalDepartments] =
            await Promise.all([
                Doctor.countDocuments(),
                User.countDocuments({ role: 'patient' }),
                Appointment.countDocuments(),
                Appointment.countDocuments({ date: today, status: { $nin: ['Cancelled', 'Doctor Not Available'] } }),
                Doctor.countDocuments({ isAvailable: true }),
                Department.countDocuments(),
            ]);

        const revenueAgg = await Appointment.aggregate([
            { $match: { status: { $in: ['Approved', 'Completed'] } } },
            { $project: { numericFee: { $toInt: { $replaceAll: { input: '$fee', find: '₹', replacement: '' } } } } },
            { $group: { _id: null, total: { $sum: '$numericFee' } } },
        ]);

        const revenue = revenueAgg.length > 0 ? revenueAgg[0].total : 0;

        res.json({
            success: true,
            stats: { totalDoctors, totalPatients, totalAppointments, todayAppointments, availableDoctors, totalDepartments, revenue },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get all patients (admin)
// @route   GET /api/admin/patients
// @access  Private [admin]
const getAllPatients = async (req, res) => {
    try {
        const patients = await User.find({ role: 'patient' }).select('-password').sort({ createdAt: -1 });
        res.json({ success: true, count: patients.length, patients });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Update patient (admin)
// @route   PUT /api/admin/patients/:id
// @access  Private [admin]
const updatePatient = async (req, res) => {
    try {
        const allowed = ['name', 'phone', 'address', 'bloodGroup', 'dateOfBirth', 'gender', 'isActive'];
        const updates = {};
        allowed.forEach((field) => { if (req.body[field] !== undefined) updates[field] = req.body[field]; });

        const patient = await User.findOneAndUpdate(
            { _id: req.params.id, role: 'patient' },
            updates,
            { new: true }
        ).select('-password');
        if (!patient) return res.status(404).json({ success: false, message: 'Patient not found' });
        res.json({ success: true, patient });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Delete patient (admin)
// @route   DELETE /api/admin/patients/:id
// @access  Private [admin]
const deletePatient = async (req, res) => {
    try {
        const patient = await User.findOneAndDelete({ _id: req.params.id, role: 'patient' });
        if (!patient) return res.status(404).json({ success: false, message: 'Patient not found' });
        res.json({ success: true, message: 'Patient removed' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get all departments
// @route   GET /api/admin/departments
// @access  Public
const getDepartments = async (req, res) => {
    try {
        const departments = await Department.find({ isActive: true }).sort({ name: 1 });
        res.json({ success: true, count: departments.length, departments });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Add department (admin)
// @route   POST /api/admin/departments
// @access  Private [admin]
const addDepartment = async (req, res) => {
    try {
        const { name, description, head, icon } = req.body;
        if (!name) return res.status(400).json({ success: false, message: 'Department name is required' });
        const dept = await Department.create({ name, description, head, icon });
        res.status(201).json({ success: true, department: dept });
    } catch (err) {
        if (err.code === 11000) return res.status(400).json({ success: false, message: 'Department already exists' });
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = { getStats, getAllPatients, updatePatient, deletePatient, getDepartments, addDepartment };
