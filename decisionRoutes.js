const express = require('express');
const router = express.Router();
const { createDecision, getMyDecisions, getAllDecisions, updateDecision } = require('../controllers/decisionController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, createDecision);
router.get('/my', protect, getMyDecisions);
router.get('/all', protect, admin, getAllDecisions);
router.put('/:id', protect, updateDecision);

module.exports = router;
