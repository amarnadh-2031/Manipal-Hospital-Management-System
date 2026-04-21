const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// @desc    Book appointment (patient)
// @route   POST /api/appointments
// @access  Private [patient]
const bookAppointment = async (req, res) => {
    try {
        const { doctorId, doctorName, department, date, time, fee, patientName } = req.body;

        if (!doctorName || !date || !time) {
            return res.status(400).json({ success: false, message: 'doctorName, date, and time are required' });
        }

        const appointment = await Appointment.create({
            patientId: req.user.id,
            patientName: patientName || req.user.name,
            patientEmail: req.user.email,
            doctorId: doctorId || undefined,
            doctorName,
            department: department || '',
            fee: fee || '',
            date,
            time,
            status: 'Pending',
        });

        res.status(201).json({ success: true, appointment });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get all appointments (receptionist / admin)
// @route   GET /api/appointments
// @access  Private [receptionist, admin]
const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({ createdAt: -1 });
        res.json({ success: true, count: appointments.length, appointments });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get patient's own appointments
// @route   GET /api/appointments/my
// @access  Private [patient]
const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ patientId: req.user.id }).sort({ createdAt: -1 });
        res.json({ success: true, count: appointments.length, appointments });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get doctor's own approved appointments
// @route   GET /api/appointments/doctor
// @access  Private [doctor]
const getDoctorAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            doctorId: req.user.id,
            status: 'Approved',
        }).sort({ date: 1 });
        res.json({ success: true, count: appointments.length, appointments });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Approve appointment
// @route   PUT /api/appointments/:id/approve
// @access  Private [receptionist, admin]
const approveAppointment = async (req, res) => {
    try {
        const appt = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status: 'Approved' },
            { new: true }
        );
        if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });
        res.json({ success: true, appointment: appt });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Cancel appointment
// @route   PUT /api/appointments/:id/cancel
// @access  Private [receptionist, admin, patient]
const cancelAppointment = async (req, res) => {
    try {
        const appt = await Appointment.findById(req.params.id);
        if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });

        // Patients can only cancel their own
        if (req.user.role === 'patient' && String(appt.patientId) !== String(req.user.id)) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        appt.status = 'Cancelled';
        await appt.save();
        res.json({ success: true, appointment: appt });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    No Vacancy – mark doctor unavailable for this appointment
// @route   PUT /api/appointments/:id/no-vacancy
// @access  Private [receptionist, admin]
const noVacancy = async (req, res) => {
    try {
        const appt = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status: 'Doctor Not Available' },
            { new: true }
        );
        if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });
        res.json({ success: true, appointment: appt });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Mark appointment completed (doctor)
// @route   PUT /api/appointments/:id/complete
// @access  Private [doctor]
const completeAppointment = async (req, res) => {
    try {
        const appt = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status: 'Completed' },
            { new: true }
        );
        if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });
        res.json({ success: true, appointment: appt });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Add prescription / notes to appointment (doctor)
// @route   PUT /api/appointments/:id/prescription
// @access  Private [doctor]
const addPrescription = async (req, res) => {
    try {
        const { prescription, notes } = req.body;
        const appt = await Appointment.findByIdAndUpdate(
            req.params.id,
            { prescription, notes },
            { new: true }
        );
        if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });
        res.json({ success: true, appointment: appt });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Delete appointment (admin)
// @route   DELETE /api/appointments/:id
// @access  Private [admin]
const deleteAppointment = async (req, res) => {
    try {
        const appt = await Appointment.findByIdAndDelete(req.params.id);
        if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });
        res.json({ success: true, message: 'Appointment deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = {
    bookAppointment,
    getAllAppointments,
    getMyAppointments,
    getDoctorAppointments,
    approveAppointment,
    cancelAppointment,
    noVacancy,
    completeAppointment,
    addPrescription,
    deleteAppointment,
};
