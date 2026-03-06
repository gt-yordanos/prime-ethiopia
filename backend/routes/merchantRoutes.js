const express = require('express');
const router = express.Router();
const merchantController = require('../controllers/merchantController');
const { merchantValidation } = require('../middleware/validator');

/**
 * @route POST /api/merchants
 * @desc Create a new merchant
 * @access Public
 */
router.post('/', merchantValidation, merchantController.createMerchant);

/**
 * @route GET /api/merchants/:merchantId/payments
 * @desc Get all payments for a specific merchant
 * @access Public
 */
router.get('/:merchantId/payments', merchantController.getMerchantPayments);

module.exports = router;
