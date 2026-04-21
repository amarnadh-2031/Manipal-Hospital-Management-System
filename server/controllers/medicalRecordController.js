const MedicalRecord = require('../models/MedicalRecord');

// @desc    Add medical record (doctor)
// @route   POST /api/records
// @access  Private [doctor]
const addRecord = async (req, res) => {
    try {
        const { patientId, patientName, appointmentId, diagnosis, prescription, labResults, notes, followUpDate } = req.body;

        if (!patientId || !patientName || !diagnosis) {
            return res.status(400).json({ success: false, message: 'patientId, patientName and diagnosis are required' });
        }

        const record = await MedicalRecord.create({
            patientId,
            patientName,
            doctorId: req.user.id,
            doctorName: req.user.name || '',
            appointmentId,
            diagnosis,
            prescription,
            labResults,
            notes,
            followUpDate,
        });

        res.status(201).json({ success: true, record });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get patient's medical records (patient or doctor)
// @route   GET /api/records/patient/:patientId
// @access  Private [patient, doctor, admin]
const getPatientRecords = async (req, res) => {
    try {
        // Patients can only view their own records
        if (req.user.role === 'patient' && String(req.user.id) !== String(req.params.patientId)) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }
        const records = await MedicalRecord.find({ patientId: req.params.patientId }).sort({ createdAt: -1 });
        res.json({ success: true, count: records.length, records });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get doctor's own records
// @route   GET /api/records/doctor
// @access  Private [doctor]
const getDoctorRecords = async (req, res) => {
    try {
        const records = await MedicalRecord.find({ doctorId: req.user.id }).sort({ createdAt: -1 });
        res.json({ success: true, count: records.length, records });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Update medical record (doctor)
// @route   PUT /api/records/:id
// @access  Private [doctor]
const updateRecord = async (req, res) => {
    try {
        const allowed = ['diagnosis', 'prescription', 'labResults', 'notes', 'followUpDate'];
        const updates = {};
        allowed.forEach((f) => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

        const record = await MedicalRecord.findOneAndUpdate(
            { _id: req.params.id, doctorId: req.user.id },
            updates,
            { new: true }
        );
        if (!record) return res.status(404).json({ success: false, message: 'Record not found' });
        res.json({ success: true, record });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = { addRecord, getPatientRecords, getDoctorRecords, updateRecord };
