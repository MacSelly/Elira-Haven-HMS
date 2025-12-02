const express = require('express');
const router = express.Router();
const { processMomoPayment } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/momo', protect, processMomoPayment);

module.exports = router;
