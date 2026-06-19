import './App.css';
import React, { useState, useEffect } from 'react';

import Dashboard from './components/Dashboard';
import LostForm from './components/LostForm';
import ShowItems from './components/ShowItems';
import FoundForm from './components/FoundForm';
import FoundItems from './components/FoundItems';
import CollectionCourierForm from './components/CollectionCourierForm';
import EmailVisualizer from './components/EmailVisualizer';
import AirlineFAQ from './components/AirlineFAQ';
import ConfirmModal from './components/ConfirmModal';

// 🚀 ADVANCED CONTEXTUAL MEANING ENGINE
export const getMatchPercentage = (lost, found) => {
  if (!lost || !found) return 0;
  if (lost.status === 'CLAIMED' || found.claimed) return 0;

  let score = 0;

  // 1. Flight Code Match (35 Points)
  const lostFlight = (lost.flightCode || '').toLowerCase().trim();
  const foundFlight = (found.flightCode || '').toLowerCase().trim();
  if (lostFlight && foundFlight && lostFlight === foundFlight) score += 35;

  // 2. Seat Number Match (25 Points)
  const lostSeat = (lost.seatNumber || '').toLowerCase().trim();
  const foundSeat = (found.seatNumber || '').toLowerCase().trim();
  if (lostSeat && foundSeat && lostSeat === foundSeat) score += 25;

  // 3. Category Match (15 Points)
  if (lost.category && found.category && lost.category.toLowerCase() === found.category.toLowerCase()) score += 15;

  // 4. SENTENCE MEANING ALGORITHM (Jaccard Context Similarity)
  const getContextWords = (text) => {
    if (!text) return [];
    // Convert to lowercase and strip out random punctuation marks
    const clean = text.toLowerCase().replace(/[^a-z0-9\s]/g, '');
    
    // Words we want to ignore because they don't add actual descriptive meaning
    const fillerWords = ['my', 'is', 'lost', 'found', 'which', 'an', 'the', 'this', 'that', 'with', 'item', 'here', 'there', 'have', 'has'];
    
    return clean.split(/\s+/)
                .filter(word => word.length > 0 && !fillerWords.includes(word));
  };

  const lostWords = getContextWords(lost.description);
  const foundWords = getContextWords(found.description);

  if (lostWords.length > 0 && foundWords.length > 0) {
    // Create unique sets of the core words
    const lostSet = new Set(lostWords);
    const foundSet = new Set(foundWords);

    // Find overlapping contextual words
    const intersection = new Set([...lostSet].filter(word => foundSet.has(word)));
    
    // Combine all unique descriptive words used across both fields
    const union = new Set([...lostSet, ...foundSet]);

    // Calculate how much meaning overlap exists out of 20 Max Points
    const meaningSimilarity = intersection.size / union.size;
    score += Math.round(meaningSimilarity * 20);
  }

  // 5. Location Proximity Check (5 Points)
  const lostLoc = (lost.location || '').toLowerCase();
  const foundLoc = (found.location || '').toLowerCase();
  if (lostLoc && foundLoc && (lostLoc.includes(foundLoc) || foundLoc.includes(lostLoc))) score += 5;

  return Math.min(100, score);
};

function App() {
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash;
    return hash ? hash.replace('#', '') : '/dashboard';
  });
  const [role, setRole] = useState(() => localStorage.getItem('aeroRole') || 'passenger');
  const [theme, setTheme] = useState(() => localStorage.getItem('aeroTheme') || 'dark');
  
  const [lostReports, setLostReports] = useState(() => {
    return JSON.parse(localStorage.getItem('aeroLost')) || [];
  });
  const [foundItems, setFoundItems] = useState(() => {
    return JSON.parse(localStorage.getItem('aeroFound')) || [];
  });
  const [emails, setEmails] = useState(() => {
    return JSON.parse(localStorage.getItem('aeroEmails')) || [];
  });

  const [matches, setMatches] = useState([]);
  const [claimSearchMode, setClaimSearchMode] = useState('reference');
  const [claimQuery, setClaimQuery] = useState({ id: '', passengerName: '', passportNumber: '', flightCode: '' });
  const [claimResults, setClaimResults] = useState([]);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [pendingClaim, setPendingClaim] = useState({ lostId: null, foundMatch: null });
  const [newMailCount, setNewMailCount] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      setRoute(hash ? hash.replace('#', '') : '/dashboard');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aeroTheme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('aeroLost', JSON.stringify(lostReports));
  }, [lostReports]);

  useEffect(() => {
    localStorage.setItem('aeroFound', JSON.stringify(foundItems));
  }, [foundItems]);

  useEffect(() => {
    localStorage.setItem('aeroEmails', JSON.stringify(emails));
  }, [emails]);

  useEffect(() => {
    const autoMatches = [];
    if (lostReports.length && foundItems.length) {
      lostReports.forEach((lost) => {
        if (lost.status === 'CLAIMED') return;
        foundItems.forEach((found) => {
          if (found.claimed) return;
          const score = getMatchPercentage(lost, found);
          if (score >= 50) {
            autoMatches.push({ id: `${lost.id}-${found.id}`, lost, found, score });
          }
        });
      });
    }
    autoMatches.sort((a, b) => b.score - a.score);
    setMatches(autoMatches);
  }, [lostReports, foundItems]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  const toggleRole = () => {
    const newRole = role === 'passenger' ? 'staff' : 'passenger';
    setRole(newRole);
    localStorage.setItem('aeroRole', newRole);
  };

  const queueEmail = (to, subject, body) => {
    const newEmail = { id: `mail-${Date.now()}`, to, subject, date: new Date().toLocaleString(), body };
    setEmails((prevEmails) => [newEmail, ...prevEmails]);
    setNewMailCount((prev) => prev + 1);
  };

  const handleAddLostReport = (report) => {
    const refCode = `REF-BAG-${Math.floor(10000 + Math.random() * 90000)}`;
    const newReport = { 
      ...report, 
      id: refCode, 
      status: 'REPORTED', 
      deliveryDetails: null,
      date: new Date().toISOString().slice(0, 10)
    };
    setLostReports((prev) => [newReport, ...prev]);
    
    queueEmail(report.contact, `Baggage Lost Report Filed: ${refCode}`, `Dear ${report.passengerName},\n\nYour lost report has been registered.\n\nTracking ID: ${refCode}\n\nRegards,\nAeroLost Command Desk`);
    window.location.hash = `#/track-status?id=${refCode}`;
  };

  const handleAddFoundItem = (item) => {
    const newFound = { 
      ...item, 
      id: `FND-ITEM-${Math.floor(100 + Math.random() * 900)}`, 
      claimed: false,
      date: new Date().toISOString().slice(0, 10)
    };
    setFoundItems((prev) => [newFound, ...prev]);
    
    lostReports.forEach((lost) => {
      if (lost.status === 'CLAIMED') return;
      const score = getMatchPercentage(lost, newFound);
      if (score >= 60) {
        queueEmail(lost.contact, `Alert: Potential Match Found for ${lost.id}`, `Dear ${lost.passengerName},\n\nOur structural match engine identified a recovered item that shares the core descriptive attributes of your file.\n\nRegards,\nAeroLost Support Service`);
      }
    });
  };

  const handleApproveMatch = (lostId, foundId) => {
    const lostItem = lostReports.find((l) => l.id === lostId);
    const foundItem = foundItems.find((f) => f.id === foundId);

    if (!lostItem || !foundItem) return;

    setLostReports((prevLost) => prevLost.map((lost) => lost.id === lostId ? { ...lost, status: 'MATCHED', matchedFoundId: foundId } : lost));
    setFoundItems((prevFound) => prevFound.map((found) => found.id === foundId ? { ...found, claimed: true } : found));

    queueEmail(lostItem.contact, `Match Verified: Approved for ${lostId}`, `Dear ${lostItem.passengerName},\n\nAirport staff has confirmed your item context match.\n\nPlease navigate to the "Claim Item" section, input your 4-digit Security PIN, and choose delivery parameters.\n\nRegards,\nAeroLost Ground Crew`);
    alert('Match verified successfully! Item locked for secure passenger claim processing.');
  };

  const handleArrangeDelivery = (lostId, deliveryDetails) => {
    let emailSubject = '';
    let emailBody = '';
    const lostItem = lostReports.find((l) => l.id === lostId);
    
    if (!lostItem) return;

    setLostReports((prevLost) => prevLost.map((lost) => {
      if (lost.id === lostId) {
        if (deliveryDetails.type === 'Courier') {
          emailSubject = `Baggage Delivery Dispatched: ${lostId}`;
          emailBody = `Dear ${lost.passengerName},\n\nYour item "${lost.name}" is scheduled for delivery.\n\nCarrier: ${deliveryDetails.carrier}\nTracking Code: ${deliveryDetails.trackingCode}\n\nRegards,\nAeroLost Logistics Services`;
        } else {
          emailSubject = `Pickup Confirmed: ${lostId}`;
          emailBody = `Dear ${lost.passengerName},\n\nYour pickup check-in pass has been built.\n\nLocation: ${deliveryDetails.location}\nPasscode: ${deliveryDetails.passCode}\n\nRegards,\nAeroLost Operations`;
        }
        return { ...lost, status: 'CLAIMED', deliveryDetails };
      }
      return lost;
    }));

    queueEmail(lostItem.contact, emailSubject, emailBody);
    window.location.hash = `#/track-status?id=${lostId}`;
  };

  const handleMarkCollected = (lostId) => {
    setLostReports((prevLost) => prevLost.map((lost) => lost.id === lostId ? { ...lost, status: 'CLAIMED_HANDED_OVER' } : lost));
    alert('Security pass validated! Item has been officially handed over to the traveler.');
  };

  const getQueryParam = (param) => {
    const hash = window.location.hash;
    if (!hash.includes('?')) return null;
    return new URLSearchParams(hash.split('?')[1]).get(param);
  };

  const handleClaimSearch = () => {
    let results = [];
    if (claimSearchMode === 'reference' && claimQuery.id) {
      results = lostReports.filter((l) => l.id.toLowerCase() === claimQuery.id.trim().toLowerCase());
    } else {
      results = lostReports.filter((l) => {
        let ok = true;
        if (claimQuery.passengerName) ok = ok && l.passengerName.toLowerCase().includes(claimQuery.passengerName.toLowerCase());
        if (claimQuery.flightCode) ok = ok && l.flightCode.toLowerCase().includes(claimQuery.flightCode.toLowerCase());
        return ok;
      });
    }
    setClaimResults(results);
  };

  const handlePassengerConfirmClaim = (lostId) => {
    setClaimModalOpen(false);
    setPendingClaim({ lostId: null, foundMatch: null });
    window.location.hash = `#/arrange-delivery?id=${lostId}`;
  };

  const openClaimModal = (lostId, foundMatch) => {
    setPendingClaim({ lostId, foundMatch });
    setClaimModalOpen(true);
  };

  const cancelClaimModal = () => {
    setClaimModalOpen(false);
    setPendingClaim({ lostId: null, foundMatch: null });
  };

  const resetDatabase = () => {
    localStorage.removeItem('aeroLost');
    localStorage.removeItem('aeroFound');
    localStorage.removeItem('aeroEmails');
    setLostReports([]);
    setFoundItems([]);
    setEmails([]);
    setNewMailCount(0);
    alert('System database reset to 0 entries successfully!');
    window.location.hash = '#/dashboard';
  };

  const activePage = route.split('?')[0];

  return (
    <div className="app">
      <aside className="sidebar">
        <div>
          <div className="brand">
            <div className="brand-icon">AL</div>
            <div>
              <h2>AeroLost</h2>
              <p>Baggage Recovery</p>
            </div>
          </div>
          <div className="menu-title">Baggage Portal</div>
          <div className="sidebar-menu">
            <a href="#/dashboard" className={`menu-btn ${activePage === '/dashboard' ? 'active' : ''}`}><span className="btn-label">Dashboard</span></a>
            <a href="#/report-lost" className={`menu-btn ${activePage === '/report-lost' ? 'active' : ''}`}><span className="btn-label">File Lost Report</span></a>
            <a href="#/report-found" className={`menu-btn ${activePage === '/report-found' ? 'active' : ''}`}><span className="btn-label">Report Found Item</span></a>
            <a href="#/directory-found" className={`menu-btn ${activePage === '/directory-found' ? 'active' : ''}`}><span className="btn-label">Found Inventory</span></a>
            <a href="#/claim-item" className={`menu-btn ${activePage === '/claim-item' ? 'active' : ''}`}><span className="btn-label">Claim Item</span></a>
            <a href="#/track-status" className={`menu-btn ${activePage === '/track-status' ? 'active' : ''}`}><span className="btn-label">Status Tracker</span></a>
            <a href="#/emails" className={`menu-btn ${activePage === '/emails' ? 'active' : ''}`}>
              <span className="btn-label">Mail Visualizer</span>
              {newMailCount > 0 && <span className="badge badge-new">New</span>}
            </a>
            <a href="#/faq" className={`menu-btn ${activePage === '/faq' ? 'active' : ''}`}><span className="btn-label">Traveler FAQ</span></a>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div className="topbar">
          <div>
            <h1>AeroLost Management Desk</h1>
            <p>Sentence-meaning analyzer and live logistics tracking matrix.</p>
          </div>
          <div className="topbar-actions">
            <button onClick={resetDatabase} className="button button-danger">Reset DB (Wipe to 0)</button>
            <button className="button button-secondary" onClick={toggleRole}>View: {role === 'passenger' ? 'Passenger' : 'Airline Admin'}</button>
            <button className="button button-secondary" onClick={toggleTheme}>Theme: {theme === 'dark' ? 'Light' : 'Dark'}</button>
          </div>
        </div>

        {activePage === '/dashboard' && <Dashboard lostReports={lostReports} foundItems={foundItems} matchesCount={matches.length} role={role} />}
        {activePage === '/report-lost' && (
          <div className="page-card">
            <h2>Baggage Lost Report Registration</h2>
            <p className="page-copy">File a missing claim file. Dynamic meaning vectors will instantly search terminal catalogs.</p>
            <LostForm onAdd={handleAddLostReport} />
          </div>
        )}
        {activePage === '/report-found' && (
          <div className="page-card">
            <h2>Found Item Recovery Report</h2>
            {role === 'staff' ? <FoundForm onAdd={handleAddFoundItem} /> : <div className="info-block"><h3>Access Restrained</h3><p>Switch view to Airline Admin to update records.</p></div>}
          </div>
        )}
        {activePage === '/directory-found' && (
          <div className="page-card">
            <h2>Recovered Items Inventory Directory</h2>
            <FoundItems foundItems={foundItems} lostItems={lostReports} onApprove={handleApproveMatch} role={role} />
          </div>
        )}
        {activePage === '/track-status' && (
          <div className="page-card">
            <h2>Real-Time Baggage Tracking & Recovery</h2>
            <ShowItems items={lostReports} foundItems={foundItems} urlId={getQueryParam('id')} role={role} onMarkCollected={handleMarkCollected} />
          </div>
        )}
        {activePage === '/arrange-delivery' && (
          <div className="page-card">
            <h2>Arrange Collection or Courier Logistics</h2>
            <CollectionCourierForm lostId={getQueryParam('id')} lostReports={lostReports} onArrange={handleArrangeDelivery} />
          </div>
        )}
        {activePage === '/claim-item' && (
          <div className="page-card">
            <h2>Claim Your Item</h2>
            {role !== 'passenger' ? <div className="info-block"><h3>Passenger Portal Access Only</h3></div> : (
              <>
                <div className="action-row"><label><input type="radio" checked={claimSearchMode === 'reference'} onChange={() => setClaimSearchMode('reference')} /> Reference ID</label><label><input type="radio" checked={claimSearchMode === 'details'} onChange={() => setClaimSearchMode('details')} /> Details</label></div>
                {claimSearchMode === 'reference' ? (<div className="action-row"><input value={claimQuery.id} onChange={(e) => setClaimQuery((q) => ({ ...q, id: e.target.value }))} placeholder="Enter Ref Code" className="claim-input" /><button onClick={handleClaimSearch} className="button button-primary">Search</button></div>) : (<div className="split-grid"><input value={claimQuery.passengerName} onChange={(e) => setClaimQuery((q) => ({ ...q, passengerName: e.target.value }))} placeholder="Passenger Name" className="claim-input" /><input value={claimQuery.flightCode} onChange={(e) => setClaimQuery((q) => ({ ...q, flightCode: e.target.value }))} placeholder="Flight Code" className="claim-input" /><button onClick={handleClaimSearch} className="button button-primary">Search Files</button></div>)}
                <div className="section-gap">{claimResults.map((lost) => { const foundMatch = (lost.matchedFoundId && foundItems.find((f) => f.id === lost.matchedFoundId)) || foundItems.find((f) => !f.claimed && getMatchPercentage(lost, f) >= 50); const score = foundMatch ? getMatchPercentage(lost, foundMatch) : 0; return (<div key={lost.id} className="claim-result"><div className="claim-result-content"><h4>{lost.id} — {lost.name} ({lost.status})</h4><p>{lost.description}</p>{foundMatch && <p>💡 <strong>Semantic Smart Match:</strong> <span className="claim-score">{score}% Structural Meaning Overlap</span></p>}</div><div className="claim-actions"><a href={`#/track-status?id=${lost.id}`} className="button button-secondary">View History</a>{lost.status === 'MATCHED' ? <button onClick={() => openClaimModal(lost.id, foundMatch)} className="button button-primary">Unlock & Clear</button> : <button className="button button-secondary" disabled>{lost.status.startsWith('CLAIMED') ? 'Dispatched' : 'Awaiting Match Approval'}</button>}</div></div>); })}</div>
              </>
            )}
          </div>
        )}
        <ConfirmModal open={claimModalOpen} title={`Identity Authorization Verification`} lostItem={lostReports.find(l => l.id === pendingClaim.lostId)} onCancel={cancelClaimModal} onConfirm={() => handlePassengerConfirmClaim(pendingClaim.lostId)} />
        {activePage === '/emails' && <div className="page-card"><h2>System Dispatched Communication Logs</h2><EmailVisualizer emails={emails} /></div>}
        {activePage === '/faq' && <div className="page-card"><h2>Airport Custody Baggage FAQs</h2><AirlineFAQ /></div>}
      </main>
    </div>
  );
}

export default App;