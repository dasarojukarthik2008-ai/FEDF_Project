import React from 'react';

const ShowItems = ({ items = [], foundItems = [], urlId, role, onMarkCollected }) => {
  // Grab the active tracked item if there's an ID in the URL bar
  const trackedItem = urlId ? items.find((item) => item.id === urlId) : null;

  return (
    <div className="directory-container">
      {/* 1. If a specific tracking ID is active, show its detailed journey */}
      {trackedItem ? (
        <div className="page-card" style={{ border: '1px solid var(--border)', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <span className="badge badge-new" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
                Tracking ID: {trackedItem.id}
              </span>
              <h3 style={{ marginTop: '8px' }}>{trackedItem.name}</h3>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className={`badge ${trackedItem.status === 'CLAIMED' ? 'badge-success' : 'badge-new'}`}>
                Status: {trackedItem.status}
              </span>
            </div>
          </div>

          <div className="info-block" style={{ marginBottom: '24px' }}>
            <p><strong>Passenger:</strong> {trackedItem.passengerName} ({trackedItem.passportNumber})</p>
            <p><strong>Flight Details:</strong> {trackedItem.flightCode || 'N/A'} • Seat {trackedItem.seatNumber || 'N/A'}</p>
            <p><strong>Reported Lost On:</strong> {trackedItem.date}</p>
          </div>

          {/* 🚚 LIVE DELIVERY TRACKING MILESTONES (Show when delivery is scheduled) */}
          {trackedItem.deliveryDetails ? (
            <div style={{ marginTop: '30px', padding: '20px', background: 'var(--bg-card)', borderRadius: '8px', borderLeft: '4px solid var(--success)' }}>
              <h4 style={{ marginBottom: '15px' }}>📦 Live Delivery Tracking Matrix</h4>
              
              {trackedItem.deliveryDetails.type === 'Courier' ? (
                <>
                  <div className="timeline" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <div style={{ color: 'var(--success)' }}>●</div>
                      <div><strong>[Milestone 3] Handed to Courier (In Transit)</strong><p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>The item left Terminal Baggage Hub via {trackedItem.deliveryDetails.carrier}.</p></div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', opacity: 0.6 }}>
                      <div>●</div>
                      <div><strong>[Milestone 4] Out for Local Delivery</strong><p style={{ fontSize: '12px' }}>Arrived at destination dispatch facility.</p></div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', opacity: 0.4 }}>
                      <div>○</div>
                      <div><strong>Destination Delivery Address:</strong><p style={{ fontSize: '12px' }}>{trackedItem.deliveryDetails.address}</p></div>
                    </div>
                  </div>
                  <div style={{ marginTop: '15px', background: 'var(--border)', padding: '10px', borderRadius: '4px', fontSize: '13px' }}>
                    <strong>Tracking Code:</strong> <code style={{ color: 'var(--primary)' }}>{trackedItem.deliveryDetails.trackingCode}</code>
                  </div>
                </>
              ) : (
                <>
                  <div className="timeline" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <div style={{ color: 'var(--success)' }}>●</div>
                      <div><strong>Ready for Counter Pickup</strong><p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Item is secured inside locker vault at {trackedItem.deliveryDetails.location}.</p></div>
                    </div>
                    <p style={{ fontSize: '13px' }}><strong>Scheduled Appointment:</strong> {trackedItem.deliveryDetails.date} @ {trackedItem.deliveryDetails.time}</p>
                  </div>
                  
                  <div style={{ marginTop: '15px', padding: '15px', border: '2px dashed var(--success)', textAlign: 'center', background: 'rgba(46, 204, 113, 0.05)' }}>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block' }}>Digital Gate Gate Passcode</span>
                    <strong style={{ fontSize: '22px', letterSpacing: '4px', color: 'var(--success)' }}>{trackedItem.deliveryDetails.passCode}</strong>
                  </div>

                  {/* Staff Counter Action Trigger */}
                  {role === 'staff' && trackedItem.status !== 'CLAIMED_HANDED_OVER' && (
                    <button 
                      className="button button-success" 
                      style={{ marginTop: '15px', width: '100%' }}
                      onClick={() => onMarkCollected(trackedItem.id)}
                    >
                      Verify Gatepass & Mark Handed Over
                    </button>
                  )}
                </>
              )}
            </div>
          ) : (
            <div className="info-block" style={{ background: 'var(--warning-bg)', color: 'var(--warning-text)' }}>
              <p>⏳ <strong>Current Status Note:</strong> This report is awaiting physical item matching or administrative signature clearance before a delivery link can be active.</p>
            </div>
          )}

          <a href="#/track-status" className="button button-secondary" style={{ marginTop: '20px', display: 'inline-block' }}>← Back to All Reports</a>
        </div>
      ) : (
        /* 2. Show the complete dashboard tracking grid if no specific item is focused */
        <div className="claims-grid">
          {items.length === 0 ? (
            <div className="result-placeholder">No baggage tracking files recorded in this session.</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="claim-result">
                <div className="claim-result-content">
                  <h4>{item.name} <span className="claim-meta">({item.id})</span></h4>
                  <p><strong>Status:</strong> <span style={{ fontWeight: 'bold', color: item.status === 'CLAIMED' ? 'var(--success)' : 'var(--primary)' }}>{item.status}</span></p>
                  <p><strong>Date Filed:</strong> {item.date}</p>
                  <p className="section-gap">{item.description}</p>
                </div>
                <div className="claim-actions">
                  <a href={`#/track-status?id=${item.id}`} className="button button-primary">Open Live Tracker</a>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ShowItems;