import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Get payment status and details
 * @param {number} paymentId - Payment identifier
 * @returns {Promise} Payment details
 */
export const getPaymentStatus = async (paymentId) => {
  const response = await api.get(`/payments/${paymentId}`);
  return response.data;
};

/**
 * Process a payment
 * @param {number} paymentId - Payment identifier
 * @param {Object} paymentData - Payment processing data
 * @param {string} paymentData.paymentMethod - Payment method ("telebirr" or "bank")
 * @param {string} paymentData.phoneNumber - Customer phone number
 * @returns {Promise} Payment processing result
 */
export const processPayment = async (paymentId, paymentData) => {
  const response = await api.post(`/payments/${paymentId}/process`, paymentData);
  return response.data;
};

export default api;
