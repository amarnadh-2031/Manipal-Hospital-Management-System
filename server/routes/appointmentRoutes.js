const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/appointmentController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

// Patient books appointment
router.post('/', protect, authorize('patient'), bookAppointment);

// Patient views own appointments
router.get('/my', protect, authorize('patient'), getMyAppointments);

// Doctor views own approved appointments
router.get('/doctor', protect, authorize('doctor'), getDoctorAppointments);

// Receptionist / Admin views all appointments
router.get('/', protect, authorize('receptionist', 'admin'), getAllAppointments);

// Status updates – Receptionist / Admin
router.put('/:id/approve', protect, authorize('receptionist', 'admin'), approveAppointment);
router.put('/:id/cancel', protect, authorize('receptionist', 'admin', 'patient'), cancelAppointment);
router.put('/:id/no-vacancy', protect, authorize('receptionist', 'admin'), noVacancy);

// Doctor actions
router.put('/:id/complete', protect, authorize('doctor'), completeAppointment);
router.put('/:id/prescription', protect, authorize('doctor'), addPrescription);

// Admin delete
router.delete('/:id', protect, authorize('admin'), deleteAppointment);

module.exports = router;
