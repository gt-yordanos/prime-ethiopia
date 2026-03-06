import { useState } from 'react';
import PaymentForm from './components/PaymentForm';
import PaymentList from './components/PaymentList';
import './App.css';

function App() {
  const [merchantId, setMerchantId] = useState('');
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePaymentCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
    setIsModalOpen(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div>
            <h1>Payment Dashboard</h1>
            <p>Manage your payment requests</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="toolbar">
          <div className="search-section">
            <label htmlFor="merchantIdInput">Merchant ID</label>
            <input
              type="number"
              id="merchantIdInput"
              value={merchantId}
              onChange={(e) => setMerchantId(e.target.value)}
              placeholder="Enter merchant ID to view payments"
              min="1"
            />
          </div>
          <button 
            className="btn-create"
            onClick={() => setIsModalOpen(true)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3.5V12.5M3.5 8H12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Create Payment
          </button>
        </div>

        <div className="content-section">
          <PaymentList 
            merchantId={merchantId} 
            refreshTrigger={refreshTrigger}
          />
        </div>
      </main>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create Payment Request</h2>
              <button 
                className="modal-close"
                onClick={() => setIsModalOpen(false)}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <PaymentForm onPaymentCreated={handlePaymentCreated} />
            </div>
          </div>
        </div>
      )}

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Ethiopian Payment System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
