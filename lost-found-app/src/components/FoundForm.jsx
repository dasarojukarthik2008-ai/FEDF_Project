import React, { useState } from 'react';

const FoundForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [flightCode, setFlightCode] = useState('');
  const [seatNumber, setSeatNumber] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      name,
      description,
      category,
      flightCode,
      seatNumber,
      location,
      // Automatically stamps the local system date flawlessly (YYYY-MM-DD format)
      date: new Date().toISOString().slice(0, 10),
      claimed: false
    });

    // Reset fields
    setName('');
    setDescription('');
    setFlightCode('');
    setSeatNumber('');
    setLocation('');
    alert('🎉 Recovered item logged into terminal inventory successfully.');
  };

  return (
    <form className="form-layout" onSubmit={handleSubmit}>
      <div className="split-grid">
        <div className="form-group">
          <label>Recovered Item Title</label>
          <input required placeholder="e.g. Leather Wallet" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Item Category Mapping</label>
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
        <label>Visual Description / Distinct Markings</label>
        <textarea required rows="3" placeholder="Specify colors, branding, phone case parameters..." value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="split-grid">
        <div className="form-group">
          <label>Associated Flight Number (Optional)</label>
          <input placeholder="e.g. EK-502" value={flightCode} onChange={(e) => setFlightCode(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Seat / Row Number</label>
          <input placeholder="e.g. 14A" value={seatNumber} onChange={(e) => setSeatNumber(e.target.value)} />
        </div>
      </div>

      <div className="form-group">
        <label>Specific Pickup Location inside Airport Hub</label>
        <input required placeholder="e.g. Under seat cushion or Terminal 2 Waiting Sofa" value={location} onChange={(e) => setLocation(e.target.value)} />
      </div>

      <button type="submit" className="button button-primary" style={{ marginTop: '10px' }}>
        Log Into Airport Inventory
      </button>
    </form>
  );
};

export default FoundForm;