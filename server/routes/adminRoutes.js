const express = require('express');
const router = express.Router();
const {
    getStats,
    getAllPatients,
    updatePatient,
    deletePatient,
    getDepartments,
    addDepartment,
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

// GET /api/admin/stats
router.get('/stats', protect, authorize('admin'), getStats);

// Patient management
router.get('/patients', protect, authorize('admin'), getAllPatients);
router.put('/patients/:id', protect, authorize('admin'), updatePatient);
router.delete('/patients/:id', protect, authorize('admin'), deletePatient);

// Departments – GET is public, POST is admin-only
router.get('/departments', getDepartments);
router.post('/departments', protect, authorize('admin'), addDepartment);

module.exports = router;
