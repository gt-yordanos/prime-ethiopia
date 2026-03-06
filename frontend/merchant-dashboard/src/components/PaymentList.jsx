import { useState, useEffect } from 'react';
import { getMerchantPayments } from '../services/api';

const PaymentList = ({ merchantId, refreshTrigger }) => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPayments = async () => {
    if (!merchantId) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await getMerchantPayments(merchantId);
      setPayments(data.payments || []);
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Failed to fetch payments';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [merchantId, refreshTrigger]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'SUCCESS':
        return 'status-success';
      case 'FAILED':
        return 'status-failed';
      case 'PENDING':
        return 'status-pending';
      default:
        return '';
    }
  };

  if (!merchantId) {
    return (
      <div className="payment-list">
        <h2>Payment Requests</h2>
        <p>Please enter a Merchant ID to view payments.</p>
      </div>
    );
  }

  return (
    <div className="payment-list">
      <h2>Payment Requests</h2>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {loading ? (
        <p>Loading payments...</p>
      ) : payments.length === 0 ? (
        <p>No payment requests found for this merchant.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Amount</th>
                <th>Currency</th>
                <th>Description</th>
                <th>Status</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.id}</td>
                  <td>{parseFloat(payment.amount).toFixed(2)}</td>
                  <td>{payment.currency}</td>
                  <td>{payment.description}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(payment.status)}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td>{formatDate(payment.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PaymentList;
