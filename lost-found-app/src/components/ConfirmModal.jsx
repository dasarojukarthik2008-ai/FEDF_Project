import React, { useState } from 'react';

const ConfirmModal = ({ open, title, message, onCancel, onConfirm, lostItem }) => {
  const [enteredPin, setEnteredPin] = useState('');

  if (!open) return null;

  const handleValidate = () => {
    // If the mock item doesn't have a pin configured yet (e.g., legacy mock data), let it slide with "0000" or direct access
    const genuinePin = lostItem?.claimPin || "1234"; 

    if (enteredPin === genuinePin) {
      setEnteredPin(''); // clean state
      onConfirm();
    } else {
      alert('⚠️ Security Access Denied: The entry PIN code does not match the passenger report file.');
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h2>{title}</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '14px', lineHeight: 1.8 }}>{message}</p>
        
        <div className="form-group" style={{ marginTop: '20px' }}>
          <label style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Enter Your 4-Digit Security Claim PIN:</label>
          <input 
            type="password" 
            maxLength="4"
            className="claim-input"
            style={{ letterSpacing: '8px', fontSize: '20px', textAlign: 'center', marginTop: '6px' }}
            value={enteredPin}
            placeholder="••••"
            onChange={(e) => setEnteredPin(e.target.value.replace(/\D/g, ''))}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
          <button className="button button-secondary" onClick={() => { setEnteredPin(''); onCancel(); }}>Cancel</button>
          <button className="button button-primary" disabled={enteredPin.length !== 4} onClick={handleValidate}>
            Verify Security PIN
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;