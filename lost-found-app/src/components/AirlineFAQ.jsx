import React, { useState } from 'react';

const faqs = [
  {
    question: 'How long can I leave my baggage report open?',
    answer: 'You can keep a baggage report active for up to 90 days. We recommend checking your ticket claim reference regularly and updating any changes to your contact details.',
  },
  {
    question: 'Can found items be couriered internationally?',
    answer: 'Yes. Once a match is confirmed, you can choose self-collection at the airport or request courier delivery, subject to customs restrictions and courier availability.',
  },
  {
    question: 'What happens after my item is matched?',
    answer: 'The airline staff reviews the match, contacts you by email, and provides a pickup pass or shipping details. If you are a passenger, use the claim portal to verify your identity.',
  },
  {
    question: 'How do I verify my identity safely?',
    answer: 'Confirm your passport number, flight details, and reference ID. Only share these details with authorised staff through the official AeroLost interface.',
  },
];

const AirlineFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div className="faq-container">
      {faqs.map((item, index) => (
        <div key={item.question} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
          <button type="button" className="faq-trigger" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
            <span>{item.question}</span>
            <span className="faq-icon">{openIndex === index ? '-' : '+'}</span>
          </button>
          <div className="faq-content">
            <p>{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AirlineFAQ;
