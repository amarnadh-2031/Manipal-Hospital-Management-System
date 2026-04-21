const express = require('express');
const router = express.Router();
const { addRecord, getPatientRecords, getDoctorRecords, updateRecord } = require('../controllers/medicalRecordController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

// Doctor adds record
router.post('/', protect, authorize('doctor'), addRecord);

// Doctor views their own records
router.get('/doctor', protect, authorize('doctor'), getDoctorRecords);

// Patient/doctor/admin views patient records
router.get('/patient/:patientId', protect, authorize('patient', 'doctor', 'admin'), getPatientRecords);

// Doctor updates record
router.put('/:id', protect, authorize('doctor'), updateRecord);

module.exports = router;
