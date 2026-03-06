import { useState, useEffect } from 'react';
import PaymentDetails from './components/PaymentDetails/PaymentDetails';
import PaymentForm from './components/PaymentForm/PaymentForm';
import './App.css';

function App() {
  const [paymentId, setPaymentId] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [inputId, setInputId] = useState('');
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  useEffect(() => {
    // Extract payment ID from URL query parameters (optional)
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    if (id) {
      setPaymentId(parseInt(id, 10));
    }
  }, []);

  const handlePaymentProcessed = (result) => {
    setPaymentStatus(result.status);
    setShowPaymentForm(false);
    // Don't reset paymentId - keep it so user stays on the same payment
  };

  const handleSubmitPaymentId = (e) => {
    e.preventDefault();
    const id = parseInt(inputId, 10);
    if (id && id > 0) {
      setPaymentId(id);
      setShowPaymentForm(false);
      setPaymentStatus(null);
    }
  };

  const handlePaymentStatusUpdate = (status) => {
    setPaymentStatus(status);
  };

  const handleCheckAnotherPayment = () => {
    setPaymentId(null);
    setInputId('');
    setPaymentStatus(null);
    setShowPaymentForm(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Complete Your Payment</h1>
          <p>Ethiopian Payment System</p>
        </div>
      </header>

      <main className="app-main">
        {!paymentId ? (
          <div className="payment-id-form">
            <div className="form-card">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="form-icon">
                <path d="M32 8V24M32 40V56M8 32H24M40 32H56M32 56C45.2548 56 56 45.2548 56 32C56 18.7452 45.2548 8 32 8C18.7452 8 8 18.7452 8 32C8 45.2548 18.7452 56 32 56Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h2>Enter Payment ID</h2>
              <p>Please enter your payment request ID to continue</p>
              
              <form onSubmit={handleSubmitPaymentId}>
                <div className="input-group">
                  <label htmlFor="paymentId">Payment ID</label>
                  <input
                    type="number"
                    id="paymentId"
                    value={inputId}
                    onChange={(e) => setInputId(e.target.value)}
                    placeholder="Enter payment ID (e.g., 1)"
                    min="1"
                    required
                  />
                </div>
                <button type="submit" className="btn-submit">
                  Continue to Payment
                </button>
              </form>
            </div>
          </div>
        ) : (
          <>
            <div className="back-button-container">
              <button 
                className="btn-back" 
                onClick={handleCheckAnotherPayment}
              >
                ← Check Another Payment
              </button>
            </div>
            
            <div className="payment-container">
              <PaymentDetails 
                paymentId={paymentId} 
                onStatusUpdate={handlePaymentStatusUpdate}
              />
              
              {!showPaymentForm && paymentStatus === 'PENDING' && (
                <div className="payment-action">
                  <button 
                    className="btn-pay-now" 
                    onClick={() => setShowPaymentForm(true)}
                  >
                    Proceed to Payment
                  </button>
                </div>
              )}

              {showPaymentForm && (
                <PaymentForm 
                  paymentId={paymentId} 
                  paymentStatus={paymentStatus}
                  onPaymentProcessed={handlePaymentProcessed}
                />
              )}
            </div>
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Ethiopian Payment System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
