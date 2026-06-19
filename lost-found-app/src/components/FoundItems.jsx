import React, { useState } from 'react';

const FoundItems = ({ foundItems = [], lostItems = [], onApprove, role }) => {
  // Track selected lost ID for each found item separately
  const [selectedLostIds, setSelectedLostIds] = useState({});

  return (
    <div className="directory-container">
      <div className="claims-grid">
        {foundItems.length === 0 ? (
          <div className="result-placeholder">No recovered items registered in the inventory.</div>
        ) : (
          foundItems.map((found) => {
            // Filter lost reports that are actually waiting for a match on this flight
            const potentialMatches = lostItems.filter(
              (lost) =>
                lost.status === 'REPORTED' &&
                (lost.flightCode || '').toLowerCase().trim() === (found.flightCode || '').toLowerCase().trim()
            );

            return (
              <div key={found.id} className="claim-result">
                <div className="claim-result-content">
                  <h4>
                    {found.name} <span className="claim-meta">({found.id})</span>
                  </h4>
                  <p><strong>Category:</strong> {found.category}</p>
                  <p><strong>Found Location:</strong> {found.location}</p>
                  <p><strong>Date Recovered:</strong> {found.date}</p>
                  {found.flightCode && (
                    <p>
                      <strong>Flight:</strong> {found.flightCode} {found.seatNumber ? `• Seat ${found.seatNumber}` : ''}
                    </p>
                  )}
                  <p className="section-gap">{found.description}</p>
                  
                  {found.claimed ? (
                    <span className="badge badge-new section-gap" style={{ background: 'var(--success-bg)', color: 'var(--success)', display: 'inline-block' }}>
                      Reserved / Claimed
                    </span>
                  ) : (
                    <span className="badge badge-new section-gap" style={{ display: 'inline-block' }}>
                      Available for Matching
                    </span>
                  )}
                </div>

                {role === 'staff' && !found.claimed && (
                  <div className="claim-actions" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {potentialMatches.length > 0 ? (
                      <>
                        <label style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Assign to Passenger Report:</label>
                        <select 
                          value={selectedLostIds[found.id] || ''} 
                          onChange={(e) => setSelectedLostIds({ ...selectedLostIds, [found.id]: e.target.value })}
                          className="claim-input"
                          style={{ padding: '6px', fontSize: '13px' }}
                        >
                          <option value="">-- Select Matching Report --</option>
                          {potentialMatches.map(lost => (
                            <option key={lost.id} value={lost.id}>
                              {lost.id} ({lost.passengerName} - Seat {lost.seatNumber || 'N/A'})
                            </option>
                          ))}
                        </select>
                        <button 
                          className="button button-primary"
                          disabled={!selectedLostIds[found.id]}
                          onClick={() => {
                            onApprove(selectedLostIds[found.id], found.id);
                          }}
                        >
                          Approve Selected Match
                        </button>
                      </>
                    ) : (
                      <button className="button button-secondary" disabled>
                        No Matching Flight Reports
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default FoundItems;