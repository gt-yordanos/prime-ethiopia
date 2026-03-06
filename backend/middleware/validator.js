const { body, param, validationResult } = require('express-validator');

/**
 * Middleware to check validation results and return errors
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors.array().map(err => ({
        field: err.path || err.param,
        message: err.msg
      }))
    });
  }
  next();
};

/**
 * Validation rules for merchant registration
 * Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 1.2, 1.3
 */
const merchantValidation = [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .trim(),
  body('tin')
    .notEmpty()
    .withMessage('TIN is required')
    .trim(),
  validate
];

/**
 * Validation rules for payment request creation
 * Requirements: 10.2, 10.3, 10.4, 10.5, 2.3, 2.4, 2.5
 */
const paymentValidation = [
  body('merchantId')
    .isInt({ min: 1 })
    .withMessage('Valid merchant ID is required'),
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number')
    .custom((value) => {
      // Validate at most two decimal places
      const decimalPlaces = (value.toString().split('.')[1] || '').length;
      if (decimalPlaces > 2) {
        throw new Error('Amount must have at most two decimal places');
      }
      return true;
    }),
  body('currency')
    .notEmpty()
    .withMessage('Currency is required')
    .isLength({ min: 3, max: 3 })
    .withMessage('Currency must be a valid 3-letter ISO code')
    .isAlpha()
    .withMessage('Currency must contain only letters')
    .toUpperCase(),
  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .trim(),
  validate
];

/**
 * Validation rules for payment processing
 * Requirements: 10.1, 10.4, 10.5, 4.3, 4.4
 */
const processPaymentValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Valid payment ID is required'),
  body('paymentMethod')
    .isIn(['telebirr', 'bank'])
    .withMessage('Payment method must be either "telebirr" or "bank"'),
  body('phoneNumber')
    .notEmpty()
    .withMessage('Phone number is required')
    .trim()
    .matches(/^(\+251|0)[79]\d{8}$/)
    .withMessage('Phone number must be a valid Ethiopian phone number format'),
  validate
];

module.exports = {
  merchantValidation,
  paymentValidation,
  processPaymentValidation
};
