const express = require('express');
const router = express.Router();
const { register, login, getProfile, updateProfile, getAllUsers, verifyUser, deleteUser } = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/users', protect, admin, getAllUsers);
router.put('/users/:id/verify', protect, admin, verifyUser);
router.delete('/users/:id', protect, admin, deleteUser);

module.exports = router;
