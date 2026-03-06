import { useState, useEffect } from 'react';
import { getPaymentStatus } from '../../services/api';
import './PaymentDetails.css';

function PaymentDetails({ paymentId, onStatusUpdate }) {
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPaymentDetails = async () => {
      if (!paymentId) {
        setError('No payment ID provided');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await getPaymentStatus(paymentId);
        setPayment(data);
        
        // Notify parent of the payment status
        if (onStatusUpdate) {
          onStatusUpdate(data.status);
        }
      } catch (err) {
        if (err.response?.status === 404) {
          setError('Payment not found');
        } else {
          setError(err.response?.data?.error || 'Failed to load payment details');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentDetails();
  }, [paymentId, onStatusUpdate]);

  if (loading) {
    return (
      <div className="payment-details">
        <div className="loading">Loading payment details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="payment-details">
        <div className="error-message">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!payment) {
    return null;
  }

  return (
    <div className="payment-details">
      <div className="details-card">
        <h2>Payment Request Details</h2>
        
        <div className="detail-row">
          <span className="detail-label">Payment ID:</span>
          <span className="detail-value">#{payment.id}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">Amount:</span>
          <span className="detail-value amount">
            {parseFloat(payment.amount).toFixed(2)} {payment.currency}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label">Description:</span>
          <span className="detail-value">{payment.description}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">Status:</span>
          <span className={`detail-value status status-${payment.status.toLowerCase()}`}>
            {payment.status}
          </span>
        </div>

        {payment.merchant && (
          <div className="detail-row">
            <span className="detail-label">Merchant:</span>
            <span className="detail-value">{payment.merchant.name}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default PaymentDetails;
