import React from 'react';
import { Link } from 'react-router-dom';

const QuickLinks = () => {
  const links = [
    { name: "Income Tax", url: "/knowledge-bank/links/quick-links/income-tax" },
    { name: "Service Tax/ Excise", url: "/knowledge-bank/links/quick-links/service-tax" },
    { name: "Ministry of Corporate Affairs", url: "/knowledge-bank/links/quick-links/mca" },
    { name: "The Employees' State Insurance", url: "/knowledge-bank/links/quick-links/esi" },
    { name: "Provident Fund", url: "/knowledge-bank/links/quick-links/pf" },
    { name: "Delhi VAT", url: "/knowledge-bank/links/quick-links/delhi-vat" },
    { name: "Maharashtra VAT", url: "/knowledge-bank/links/quick-links/maharashtra-vat" },
    { name: "ICSI", url: "/knowledge-bank/links/quick-links/icsi" },
    { name: "ICAI", url: "/knowledge-bank/links/quick-links/icai" },
    { name: "ICAI (ICWAI)", url: "/knowledge-bank/links/quick-links/icwai" },
    { name: "Property Registration", url: "/knowledge-bank/links/quick-links/property-registration" },
    { name: "Others", url: "/knowledge-bank/links/quick-links/others" }
  ];

  // SVG for the pointing hand icon
  const HandIcon = () => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      width="16" 
      height="16" 
      fill="none" 
      stroke="#333" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      style={{ marginRight: '10px', flexShrink: 0 }}
    >
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path>
      <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path>
      <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"></path>
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path>
    </svg>
  );

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#FFF', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ 
          backgroundColor: '#F2F2F2', 
          border: '1px solid #E0E0E0', 
          padding: '15px', 
          textAlign: 'center',
          marginBottom: '20px'
        }}>
          <h2 style={{ 
            margin: 0, 
            color: '#1E5894', 
            fontSize: '18px', 
            fontWeight: 'normal',
            textTransform: 'uppercase'
          }}>
            QUICK LINKS
          </h2>
        </div>

        {/* Links List */}
        <ul style={{ 
          listStyle: 'none', 
          padding: 0, 
          margin: 0 
        }}>
          {links.map((link, index) => (
            <li key={index} style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
              <HandIcon />
              <Link 
                to={link.url}
                style={{ 
                  color: '#444', 
                  textDecoration: 'none', 
                  fontSize: '14px',
                  lineHeight: '1.5'
                }}
                onMouseOver={(e) => e.target.style.color = '#1E5894'}
                onMouseOut={(e) => e.target.style.color = '#444'}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default QuickLinks;
