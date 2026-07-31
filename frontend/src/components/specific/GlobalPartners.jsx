import React from 'react';

const partners = [
  "Global Finance Group", "Tech Innovations Ltd", "Enterprise Solutions", 
  "Legal Associates", "Corporate Hub", "Strategic Partners",
  "Global Finance Group", "Tech Innovations Ltd", "Enterprise Solutions", 
  "Legal Associates", "Corporate Hub", "Strategic Partners"
];

const GlobalPartners = () => {
  return (
    <div style={{ backgroundColor: 'white', padding: '60px 0', overflow: 'hidden', borderTop: '1px solid var(--neutral-border-light)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '32px', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-primary)' }}>
          GLOBAL <span style={{ color: 'var(--brand-orange)' }}>PARTNERS</span>
        </h2>
      </div>
      
      {/* Marquee Wrapper */}
      <div style={{ width: '100%', overflow: 'hidden', whiteSpace: 'nowrap', position: 'relative' }}>
        <div style={{ 
          display: 'inline-block', 
          animation: 'marquee 25s linear infinite',
          paddingLeft: '100%'
        }}>
          {partners.map((partner, idx) => (
            <span key={idx} style={{ 
              display: 'inline-block', 
              padding: '0 60px', 
              fontSize: '24px', 
              fontWeight: '700', 
              color: 'var(--neutral-gray-light)',
              textTransform: 'uppercase'
            }}>
              {partner}
            </span>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
};

export default GlobalPartners;
