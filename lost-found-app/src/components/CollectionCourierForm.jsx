import React, { useState } from 'react';

const CollectionCourierForm = ({ lostId, lostReports = [], onArrange }) => {
  const lostItem = lostReports.find((item) => item.id === lostId);
  
  const [deliveryType, setDeliveryType] = useState('Courier');
  const [address, setAddress] = useState('');
  const [carrier, setCarrier] = useState('DHL Express');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');

  if (!lostId || !lostItem) {
    return (
      <div className="info-block">
        <h3>Missing Tracking ID Parameters</h3>
        <p>Please initiate your claim workflow from the "Claim Item" search screen layout grid panel.</p>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    let details = { type: deliveryType };

    if (deliveryType === 'Courier') {
      details = {
        ...details,
        address,
        carrier,
        // Generate a mock international shipping tracking ID string dynamically
        trackingCode: `TRK-${carrier.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      };
    } else {
      details = {
        ...details,
        date: pickupDate,
        time: pickupTime,
        location: 'Terminal 1 Arrivals Baggage Service Desk Office',
        passCode: `PASS-QR-${Math.floor(1000 + Math.random() * 9000)}`,
      };
    }

    onArrange(lostId, details);
  };

  return (
    <div className="page-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px', paddingBottom: '15px', borderBottom: '1px solid var(--border)' }}>
        <h3>Logistics Setup for: <span style={{ color: 'var(--primary)' }}>{lostItem.name}</span></h3>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Tracking Code: {lostId}</p>
      </div>

      <form className="form-layout" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Preferred Dispatch Framework</label>
          <select value={deliveryType} onChange={(e) => setDeliveryType(e.target.value)}>
            <option value="Courier">International Courier Cargo Forwarding (Home Delivery)</option>
            <option value="Self-Collection">Physical Airport Counter Terminal Handover</option>
          </select>
        </div>

        {deliveryType === 'Courier' ? (
          <>
            <div className="form-group">
              <label>Courier Service Provider Partner</label>
              <select value={carrier} onChange={(e) => setCarrier(e.target.value)}>
                <option>DHL Express</option>
                <option>FedEx Priority</option>
                <option>Emirates Cargo Logistics</option>
              </select>
            </div>
            <div className="form-group">
              <label>Full Residential / Delivery Destination Address</label>
              <textarea required rows="3" placeholder="Enter complete street name, building number, state/zipcode code parameters..." value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
          </>
        ) : (
          <div className="split-grid">
            <div className="form-group">
              <label>Target Pickup Date</label>
              <input type="date" required value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Target Desk Office Time</label>
              <input type="time" required value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} />
            </div>
          </div>
        )}

        <button type="submit" className="button button-primary" style={{ width: '100%', marginTop: '10px' }}>
          Finalize and Launch Transport Routing
        </button>
      </form>
    </div>
  );
};

export default CollectionCourierForm;