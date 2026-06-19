import React, { useState } from 'react';

const LostForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [flightCode, setFlightCode] = useState('');
  const [seatNumber, setSeatNumber] = useState('');
  const [location, setLocation] = useState('');
  const [passengerName, setPassengerName] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [contact, setContact] = useState('');
  const [claimPin, setClaimPin] = useState(''); // New Security State

  const handleSubmit = (e) => {
    e.preventDefault();
    if (claimPin.length !== 4 || isNaN(claimPin)) {
      alert('Please enter a secure 4-digit numeric Claim PIN.');
      return;
    }

    onAdd({
      name,
      description,
      category,
      flightCode,
      seatNumber,
      location,
      passengerName,
      passportNumber,
      contact,
      claimPin, // Attached to data record
      date: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <form className="form-layout" onSubmit={handleSubmit}>
      <div className="split-grid">
        <div className="form-group">
          <label>Item Name</label>
          <input required placeholder="e.g. iPhone 15 Pro Max" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Electronics</option>
            <option>Documents</option>
            <option>Bags & Backpacks</option>
            <option>Keys & Wallets</option>
            <option>Others</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Item Description</label>
        <textarea required rows="3" placeholder="Describe distinct scratches, stickers, logos, or case colors..." value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="split-grid">
        <div className="form-group">
          <label>Flight Code</label>
          <input placeholder="e.g. LH-430" value={flightCode} onChange={(e) => setFlightCode(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Seat Number</label>
          <input placeholder="e.g. 12C" value={seatNumber} onChange={(e) => setSeatNumber(e.target.value)} />
        </div>
      </div>

      <div className="form-group">
        <label>Last Known Location Inside Airport</label>
        <input placeholder="e.g. Lounge T3 gate 14 or Overhead bin" value={location} onChange={(e) => setLocation(e.target.value)} />
      </div>

      <hr style={{ borderColor: 'var(--border)', margin: '20px 0' }} />
      <h3 style={{ marginBottom: '10px' }}>Passenger Verification Details</h3>

      <div className="split-grid">
        <div className="form-group">
          <label>Passenger Full Name</label>
          <input required placeholder="John Doe" value={passengerName} onChange={(e) => setPassengerName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Passport Number</label>
          <input required placeholder="P-USA-XXXX" value={passportNumber} onChange={(e) => setPassportNumber(e.target.value)} />
        </div>
      </div>

      <div className="split-grid">
        <div className="form-group">
          <label>Contact Email</label>
          <input type="email" required placeholder="passenger@example.com" value={contact} onChange={(e) => setContact(e.target.value)} />
        </div>
        <div className="form-group">
          <label style={{ color: 'var(--primary)' }}>Create 4-Digit Claim PIN (Security)</label>
          <input 
            type="password" 
            maxLength="4" 
            required 
            placeholder="e.g. 1234" 
            value={claimPin} 
            onChange={(e) => setClaimPin(e.target.value.replace(/\D/g, ''))} 
          />
        </div>
      </div>

      <button type="submit" className="button button-primary" style={{ marginTop: '10px' }}>
        Register Baggage Lost Report
      </button>
    </form>
  );
};

export default LostForm;