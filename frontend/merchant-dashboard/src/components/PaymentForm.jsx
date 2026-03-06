import { useState } from 'react';
import { createPayment } from '../services/api';

const PaymentForm = ({ onPaymentCreated }) => {
  const [formData, setFormData] = useState({
    merchantId: '',
    amount: '',
    currency: 'ETB',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const paymentData = {
        merchantId: parseInt(formData.merchantId, 10),
        amount: parseFloat(formData.amount),
        currency: formData.currency,
        description: formData.description,
      };

      const result = await createPayment(paymentData);
      setSuccess(`Payment request created successfully! Payment ID: ${result.id}`);
      
      // Reset form
      setFormData({
        merchantId: formData.merchantId, // Keep merchantId
        amount: '',
        currency: 'ETB',
        description: '',
      });

      // Notify parent component
      if (onPaymentCreated) {
        onPaymentCreated(result);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Failed to create payment request';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-form">
      <h2>Create Payment Request</h2>
      
      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}
      
      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="merchantId">Merchant ID:</label>
          <input
            type="number"
            id="merchantId"
            name="merchantId"
            value={formData.merchantId}
            onChange={handleChange}
            required
            min="1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount:</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            min="0.01"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="currency">Currency:</label>
          <input
            type="text"
            id="currency"
            name="currency"
            value={formData.currency}
            onChange={handleChange}
            required
            maxLength="3"
            placeholder="ETB"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="3"
            placeholder="Enter payment description"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Payment Request'}
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
