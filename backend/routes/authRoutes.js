const express = require('express');
const router = express.Router();
const { login, getStaff, addStaff, deleteStaff, updateStaff } = require('../controllers/authController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.post('/login', login);
router.route('/staff').get(protect, admin, getStaff).post(protect, admin, addStaff);
router.route('/staff/:id').put(protect, admin, updateStaff).delete(protect, admin, deleteStaff);

module.exports = router;
