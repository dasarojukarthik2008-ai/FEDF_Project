import React, { useState, useEffect } from 'react';

const EmailVisualizer = ({ emails }) => {
  const [activeId, setActiveId] = useState(emails[0]?.id || null);
  const activeEmail = emails.find((mail) => mail.id === activeId) || emails[0] || null;

  useEffect(() => {
    if (!activeId && emails.length > 0) {
      setActiveId(emails[0].id);
    }
  }, [emails, activeId]);

  return (
    <div className="mail-container">
      <aside className="mail-sidebar">
        <div className="mail-sidebar-header">Sent Mail Queue</div>
        <div className="mail-list">
          {emails.map((mail) => (
            <div key={mail.id} className={`mail-list-item ${mail.id === activeId ? 'active' : ''}`} onClick={() => setActiveId(mail.id)}>
              <div className="mail-item-header">{mail.to}</div>
              <div className="mail-item-subject">{mail.subject}</div>
              <div className="mail-item-date">{mail.date}</div>
            </div>
          ))}
        </div>
      </aside>
      <section className="mail-viewer">
        {activeEmail ? (
          <>
            <div className="mail-view-header">
              <div className="mail-view-subject">{activeEmail.subject}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{activeEmail.to} • {activeEmail.date}</div>
            </div>
            <div className="mail-body-content">
              {activeEmail.body.split('\n').map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </>
        ) : (
          <div className="info-block">
            <h3>No outgoing emails yet</h3>
            <p>When baggage reports are filed or matches are approved, the notification stream appears here.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default EmailVisualizer;
