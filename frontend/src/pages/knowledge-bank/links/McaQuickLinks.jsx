import React from 'react';
import { useNavigate } from 'react-router-dom';

const McaQuickLinks = () => {
  const navigate = useNavigate();

  const quickLinks = [
    { name: "Verify Co. Master Data", url: "https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html" },
    { name: "Find CIN", url: "https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html" },
    { name: "Check Co./LLP Name", url: "https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html" },
    { name: "View Public Documents", url: "http://www.mca.gov.in/mcafoportal/viewPublicDocumentsFilter.do" },
    { name: "Calculate Fee", url: "http://www.mca.gov.in/mcafoportal/enquireFeePreLogin.do" },
    { name: "Verify DIN-PAN Details of Directors", url: "https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/verify-din-pan-details-of-director.html" }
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
          marginBottom: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ width: '80px' }} /> {/* Spacer to align title */}
          <h2 style={{ 
            margin: 0, 
            color: '#1E5894', 
            fontSize: '18px', 
            fontWeight: 'normal',
            textTransform: 'uppercase'
          }}>
            MINISTRY OF CORPORATE AFFAIRS QUICK LINKS
          </h2>
          <button 
            onClick={() => navigate(-1)} 
            style={{ 
              padding: '6px 15px', 
              backgroundColor: '#666', 
              color: '#FFF', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Back
          </button>
        </div>

        {/* Links List */}
        <ul style={{ 
          listStyle: 'none', 
          padding: 0, 
          margin: 0 
        }}>
          {quickLinks.map((link, index) => (
            <li key={index} style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
              <HandIcon />
              <a 
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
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
              </a>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default McaQuickLinks;
