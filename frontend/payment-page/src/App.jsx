import { useState, useEffect } from 'react';
import PaymentDetails from './components/PaymentDetails/PaymentDetails';
import PaymentForm from './components/PaymentForm/PaymentForm';
import './App.css';

function App() {
  const [paymentId, setPaymentId] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);

  useEffect(() => {
    // Extract payment ID from URL query parameters
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    if (id) {
      setPaymentId(parseInt(id, 10));
    }
  }, []);

  const handlePaymentProcessed = (result) => {
    setPaymentStatus(result.status);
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
          <div className="no-payment">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <path d="M32 20V32M32 44H32.02M58 32C58 46.3594 46.3594 58 32 58C17.6406 58 6 46.3594 6 32C6 17.6406 17.6406 6 32 6C46.3594 6 58 17.6406 58 32Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h2>No Payment ID Provided</h2>
            <p>Please access this page with a valid payment ID in the URL.</p>
            <p className="example">Example: ?id=1</p>
          </div>
        ) : (
          <div className="payment-container">
            <PaymentDetails paymentId={paymentId} />
            <PaymentForm 
              paymentId={paymentId} 
              paymentStatus={paymentStatus}
              onPaymentProcessed={handlePaymentProcessed}
            />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Ethiopian Payment System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
