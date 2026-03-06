const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { paymentValidation, processPaymentValidation } = require('../middleware/validator');

/**
 * @route POST /api/payments
 * @desc Create a new payment request
 * @access Public
 */
router.post('/', paymentValidation, paymentController.createPayment);

/**
 * @route GET /api/payments/:id
 * @desc Get payment status and details
 * @access Public
 */
router.get('/:id', paymentController.getPaymentStatus);

/**
 * @route POST /api/payments/:id/process
 * @desc Process a payment with simulated payment provider
 * @access Public
 */
router.post('/:id/process', processPaymentValidation, paymentController.processPayment);

module.exports = router;
