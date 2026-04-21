const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema(
    {
        patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        patientName: { type: String, required: true },
        doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
        doctorName: { type: String, required: true },
        appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },

        diagnosis: { type: String, required: true },
        prescription: { type: String, default: '' },
        labResults: { type: String, default: '' },
        notes: { type: String, default: '' },
        followUpDate: { type: String, default: '' },
    },
    { timestamps: true }
);

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);
