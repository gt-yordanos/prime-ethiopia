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

/**
 * Get payment status and details
 * @route GET /api/payments/:id
 */
exports.getPaymentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const payment = await Payment.findByPk(id, {
      include: [{
        model: Merchant,
        as: 'merchant',
        attributes: ['id', 'name']
      }]
    });
    
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }
    
    res.status(200).json(payment);
  } catch (error) {
    next(error);
  }
};

/**
 * Process a payment with simulated payment provider
 * @route POST /api/payments/:id/process
 */
exports.processPayment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { paymentMethod, phoneNumber } = req.body;
    
    const payment = await Payment.findByPk(id);
    
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }
    
    if (payment.status !== 'PENDING') {
      return res.status(400).json({ 
        error: 'Payment cannot be processed',
        message: `Payment is already ${payment.status}`
      });
    }
    
    // Validate payment method
    if (!['telebirr', 'bank'].includes(paymentMethod)) {
      return res.status(400).json({ 
        error: 'Invalid payment method',
        message: 'Payment method must be either "telebirr" or "bank"'
      });
    }
    
    // Simulate payment processing (50% success rate)
    const isSuccess = Math.random() > 0.5;
    const newStatus = isSuccess ? 'SUCCESS' : 'FAILED';
    
    await payment.update({ status: newStatus });
    
    res.status(200).json({
      id: payment.id,
      status: newStatus,
      message: isSuccess 
        ? 'Payment processed successfully' 
        : 'Payment processing failed'
    });
  } catch (error) {
    next(error);
  }
};
