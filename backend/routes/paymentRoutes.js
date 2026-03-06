const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { paymentValidation } = require('../middleware/validator');

// POST /api/payments - Create a new payment request
router.post('/', paymentValidation, paymentController.createPayment);

module.exports = router;
