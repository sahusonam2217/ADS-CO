import React, { useState, useEffect } from 'react';

const NewsTicker = () => {
  const [news] = useState([
    'Income Tax Department announces new E-Filing guidelines & statutory return dates for FY 2026-27.',
    'RBI issues updated Master Direction on Foreign Exchange Management Act (FEMA) compliance.',
    'MCA extends Companies Compliance Facilitation Scheme (CCFS-2026) filing timeline.',
    'GST Council updates central tax & union territory tax notifications for corporate assessee filing.',
    'Welcome to ADS & CO. Chartered Accountants official portal.'
  ]);

  return (
    <div style={{
      backgroundColor: 'var(--color-primary)',
      borderBottom: '1px solid var(--neutral-gray-border)',
      borderTop: '1px solid var(--neutral-gray-border)',
      padding: '10px 20px',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        fontWeight: 'bold',
        color: 'var(--brand-orange)',
        whiteSpace: 'nowrap',
        marginRight: '20px',
        borderRight: '2px solid rgba(255, 255, 255, 0.2)',
        paddingRight: '20px'
      }}>
        What's New
      </div>
      
      {/* Ticker / Marquee effect */}
      <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', width: '100%' }}>
        <marquee behavior="scroll" direction="left" scrollamount="5">
          {news.map((item, index) => (
            <span key={index} style={{ marginRight: '40px', color: 'white', fontWeight: '500' }}>
              • {item}
            </span>
          ))}
        </marquee>
      </div>
    </div>
  );
};

export default NewsTicker;
