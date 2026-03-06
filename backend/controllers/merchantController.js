const { Merchant, Payment } = require('../models');

/**
 * Create a new merchant
 * @route POST /api/merchants
 */
exports.createMerchant = async (req, res, next) => {
  try {
    const { name, tin } = req.body;
    
    const merchant = await Merchant.create({
      name,
      tin
    });
    
    res.status(201).json(merchant);
  } catch (error) {
    next(error);
  }
};

/**
 * Get all payments for a specific merchant
 * @route GET /api/merchants/:merchantId/payments
 */
exports.getMerchantPayments = async (req, res, next) => {
  try {
    const { merchantId } = req.params;
    
    const merchant = await Merchant.findByPk(merchantId, {
      include: [{
        model: Payment,
        as: 'payments'
      }],
      order: [[{ model: Payment, as: 'payments' }, 'createdAt', 'DESC']]
    });
    
    if (!merchant) {
      return res.status(404).json({ error: 'Merchant not found' });
    }
    
    res.status(200).json({
      merchantId: merchant.id,
      payments: merchant.payments
    });
  } catch (error) {
    next(error);
  }
};
