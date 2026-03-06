import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Create a new payment request
 * @param {Object} paymentData - Payment request data
 * @param {number} paymentData.merchantId - Merchant identifier
 * @param {number} paymentData.amount - Payment amount
 * @param {string} paymentData.currency - Currency code (e.g., "ETB")
 * @param {string} paymentData.description - Payment description
 * @returns {Promise} Payment creation response
 */
export const createPayment = async (paymentData) => {
  const response = await api.post('/payments', paymentData);
  return response.data;
};

/**
 * Get all payments for a specific merchant
 * @param {number} merchantId - Merchant identifier
 * @returns {Promise} Merchant payments list
 */
export const getMerchantPayments = async (merchantId) => {
  const response = await api.get(`/merchants/${merchantId}/payments`);
  return response.data;
};

export default api;
