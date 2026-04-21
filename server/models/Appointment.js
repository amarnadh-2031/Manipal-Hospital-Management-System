const mongoose = require('mongoose');

const APPOINTMENT_STATUSES = ['Pending', 'Approved', 'Cancelled', 'Doctor Not Available', 'Completed'];

const appointmentSchema = new mongoose.Schema(
    {
        patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        patientName: { type: String, required: true },
        patientEmail: { type: String, required: true },

        doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
        doctorName: { type: String, required: true },
        department: { type: String, default: '' },
        fee: { type: String, default: '' },

        date: { type: String, required: true }, // 'YYYY-MM-DD'
        time: { type: String, required: true }, // e.g. '10:30 AM'

        status: {
            type: String,
            enum: APPOINTMENT_STATUSES,
            default: 'Pending',
        },

        notes: { type: String, default: '' },
        prescription: { type: String, default: '' },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
