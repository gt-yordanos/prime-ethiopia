import { useState } from 'react';
import { processPayment } from '../../services/api';
import './PaymentForm.css';

function PaymentForm({ paymentId, paymentStatus, onPaymentProcessed }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('telebirr');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!phoneNumber.trim()) {
      setError('Phone number is required');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResult(null);

      const response = await processPayment(paymentId, {
        phoneNumber: phoneNumber.trim(),
        paymentMethod,
      });

      setResult(response);
      
      if (onPaymentProcessed) {
        onPaymentProcessed(response);
      }
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Payment not found');
      } else if (err.response?.status === 400) {
        setError(err.response?.data?.error || err.response?.data?.message || 'Payment cannot be processed');
      } else {
        setError(err.response?.data?.error || 'Failed to process payment');
      }
    } finally {
      setLoading(false);
    }
  };

  // Don't show form if payment is already processed
  if (paymentStatus && paymentStatus !== 'PENDING') {
    return (
      <div className="payment-form">
        <div className="info-message">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p>This payment has already been {paymentStatus.toLowerCase()}.</p>
        </div>
      </div>
    );
  }

  // Show result if payment was processed
  if (result) {
    return (
      <div className="payment-form">
        <div className={`result-message ${result.status.toLowerCase()}`}>
          {result.status === 'SUCCESS' ? (
            <>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M20 24L22 26L28 20M42 24C42 33.9411 33.9411 42 24 42C14.0589 42 6 33.9411 6 24C6 14.0589 14.0589 6 24 6C33.9411 6 42 14.0589 42 24Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3>Payment Successful!</h3>
              <p>{result.message}</p>
            </>
          ) : (
            <>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M24 16V24M24 32H24.02M42 24C42 33.9411 33.9411 42 24 42C14.0589 42 6 33.9411 6 24C6 14.0589 14.0589 6 24 6C33.9411 6 42 14.0589 42 24Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3>Payment Failed</h3>
              <p>{result.message}</p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="payment-form">
      <form onSubmit={handleSubmit}>
        <h2>Complete Payment</h2>

        {error && (
          <div className="error-message">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 6V10M10 14H10.01M19 10C19 14.9706 14.9706 19 10 19C5.02944 19 1 14.9706 1 10C1 5.02944 5.02944 1 10 1C14.9706 1 19 5.02944 19 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="phoneNumber">Phone Number</label>
          <input
            type="tel"
            id="phoneNumber"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+251911234567"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Payment Method</label>
          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                name="paymentMethod"
                value="telebirr"
                checked={paymentMethod === 'telebirr'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                disabled={loading}
              />
              <span className="radio-label">
                <span className="radio-title">Telebirr</span>
                <span className="radio-description">Pay with Telebirr mobile wallet</span>
              </span>
            </label>

            <label className="radio-option">
              <input
                type="radio"
                name="paymentMethod"
                value="bank"
                checked={paymentMethod === 'bank'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                disabled={loading}
              />
              <span className="radio-label">
                <span className="radio-title">Bank Transfer</span>
                <span className="radio-description">Pay via bank transfer</span>
              </span>
            </label>
          </div>
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Processing...' : 'Pay Now'}
        </button>
      </form>
    </div>
  );
}

export default PaymentForm;
