import React from 'react';

const Dashboard = ({ lostReports, foundItems, matchesCount, role }) => {
  const reported = lostReports.filter((item) => item.status === 'REPORTED').length;
  const matched = lostReports.filter((item) => item.status === 'MATCHED').length;
  const claimed = lostReports.filter((item) => item.status === 'CLAIMED').length;

  return (
    <div className="page-card">
      <div className="analytics-row">
        <div className="dashboard-card lost-card">
          <h3>Total Lost Reports</h3>
          <p>{lostReports.length}</p>
          <small>{reported} active notifications pending match</small>
        </div>
        <div className="dashboard-card found-card">
          <h3>Recovered Items</h3>
          <p>{foundItems.length}</p>
          <small>{foundItems.filter((item) => !item.claimed).length} ready for review</small>
        </div>
        <div className="dashboard-card match-card">
          <h3>Smart Matches</h3>
          <p>{matchesCount}</p>
          <small>{matched} matches identified across active reports</small>
        </div>
        <div className="dashboard-card claimed-card">
          <h3>Claims Completed</h3>
          <p>{claimed}</p>
          <small>Items safely returned</small>
        </div>
      </div>
      <div style={{ marginTop: 24, display: 'grid', gap: 16 }}>
        <div className="info-block">
          <h3>Operational summary</h3>
          <p>
            AeroLost uses ticket, seat and description matching to reduce manual baggage handling. Keep passenger
            notifications up to date and use collection instructions for faster handovers.
          </p>
        </div>
        <div className="info-block">
          <h3>Mode: {role === 'staff' ? 'Airline Staff' : 'Passenger'}</h3>
          <p>
            {role === 'staff'
              ? 'View matches, verify identify claims, and mark recovered baggage as collected.'
              : 'Track your lost report, review match status, and confirm pickup once identity is verified.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
