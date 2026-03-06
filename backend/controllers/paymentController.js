const { Payment, Merchant } = require('../models');

/**
 * Create a new payment request
 * @route POST /api/payments
 */
exports.createPayment = async (req, res, next) => {
  try {
    const { merchantId, amount, currency, description } = req.body;
    
    // Verify merchant exists
    const merchant = await Merchant.findByPk(merchantId);
    if (!merchant) {
      return res.status(404).json({ error: 'Merchant not found' });
    }
    
    // Create payment with PENDING status
    const payment = await Payment.create({
      merchantId,
      amount,
      currency,
      status: 'PENDING',
      description
    });
    
    res.status(201).json(payment);
  } catch (error) {
    next(error);
  }
};
