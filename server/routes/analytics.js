const express = require('express');
const { getSummary, getFunnel, getVelocity } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/summary', protect, getSummary);
router.get('/funnel', protect, getFunnel);
router.get('/velocity', protect, getVelocity);

module.exports = router;
