import { useState } from 'react';
import PaymentForm from './components/PaymentForm';
import PaymentList from './components/PaymentList';
import './App.css';

function App() {
  const [merchantId, setMerchantId] = useState('');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handlePaymentCreated = () => {
    // Trigger refresh of payment list
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Merchant Dashboard</h1>
        <p>Mini Payment Request System</p>
      </header>

      <main className="app-main">
        <div className="merchant-id-section">
          <label htmlFor="merchantIdInput">
            <strong>Merchant ID:</strong>
          </label>
          <input
            type="number"
            id="merchantIdInput"
            value={merchantId}
            onChange={(e) => setMerchantId(e.target.value)}
            placeholder="Enter your merchant ID"
            min="1"
          />
        </div>

        <div className="dashboard-container">
          <div className="dashboard-section">
            <PaymentForm onPaymentCreated={handlePaymentCreated} />
          </div>

          <div className="dashboard-section">
            <PaymentList 
              merchantId={merchantId} 
              refreshTrigger={refreshTrigger}
            />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Ethiopian Payment System Demo</p>
      </footer>
    </div>
  );
}

export default App;
