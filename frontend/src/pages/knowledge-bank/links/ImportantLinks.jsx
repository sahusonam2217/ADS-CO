import React from 'react';
import { Link } from 'react-router-dom';

const ImportantLinks = () => {
  const sections = [
    {
      title: "Professional Institutions/Bodies",
      links: [
        { name: "Institute of Chartered Accountants of India (ICAI)", url: "http://www.icai.org" },
        { name: "Northern India Regional Council of ICAI (NIRC)", url: "https://nirc.icai.org/" },
        { name: "Central India Regional Council of ICAI (CIRC)", url: "https://circ.icai.org/" },
        { name: "Eastern India Regional Council of ICAI (EIRC)", url: "http://eirc-icai.org/" },
        { name: "Southern India Regional Council of ICAI (SIRC)", url: "http://www.sircoficai.org/" },
        { name: "Western India Regional Council of ICAI (WIRC)", url: "https://www.icai.org/category/wirc-branches" },
        { name: "Institute of Company Secretaries of India", url: "http://www.icsi.edu/" },
        { name: "Northern India Regional Council of ICSI (NIRC)", url: "http://www.icsi.edu/niro/Home.aspx" },
        { name: "Western India Regional Council of ICSI (WIRC)", url: "http://www.icsi.edu/wiro/Home.aspx" },
        { name: "Institute of Cost Accountants of India", url: "http://icmai.in/" },
        { name: "Bombay Chartered Accountants Society", url: "http://www.bcasonline.org/" },
        { name: "Federation of Indian Chambers of Commerce and Industry", url: "http://www.ficci.com/" },
        { name: "The Information System Audit and Control Association & Foundation (ISACA)", url: "http://www.isaca.org/" }
      ]
    },
    {
      title: "Public Financial Institutions",
      links: [
        { name: "Industrial Development Bank of India (IDBI)", url: "http://www.idbi.com/" },
        { name: "Industrial Finance Corporation of India (IFCI)", url: "http://www.ifciltd.com/" },
        { name: "Industrial Investment Bank of India (IIBI)", url: "http://www.iibiltd.com/" },
        { name: "Life Insurance Corporation of India (LIC)", url: "https://licindia.in/" },
        { name: "Unit Trust of India (UTI)", url: "http://www.utimf.com" },
        { name: "Export Import Bank of India (Exim Bank)", url: "http://www.eximbankindia.in/" },
        { name: "Housing Development Finance Corporation Ltd. (HDFC)", url: "https://www.hdfc.com/" },
        { name: "National Bank for Agricultural & Rural Development (NABARD)", url: "http://www.nabard.org/" },
        { name: "Housing & Urban Development Corporation (HUDCO)", url: "https://www.hudco.org.in/index_h.aspx" },
        { name: "Small Industries Development Bank of India (SIDBI)", url: "https://www.sidbi.in/en/" }
      ]
    },
    {
      title: "Indian Ministries, Government Departments & Other Statutory Bodies",
      links: [
        { name: "Ministry of Finance", url: "https://financialservices.gov.in/beta/en" },
        { name: "Ministry of Information Technology", url: "https://meity.gov.in/" },
        { name: "Ministry of Law & Justice", url: "http://lawmin.gov.in/" },
        { name: "Ministry of Home Affairs", url: "https://mha.gov.in/" },
        { name: "Central Board of Direct Taxes", url: "http://incometaxindia.gov.in" },
        { name: "Department of Company Affairs(MCA21)", url: "http://www.mca.gov.in/MCA21/" },
        { name: "Central Board of Excise & Custom", url: "https://www.cbic.gov.in/" },
        { name: "Customs, Excise and Service Tax Appellate Tribunal", url: "https://cestat.gov.in/" },
        { name: "Reserve Bank of India (RBI)", url: "http://www.rbi.org.in/" },
        { name: "Securities & Exchange Board of India (SEBI)", url: "http://www.sebi.gov.in/" },
        { name: "National Stock Exchange (NSE)", url: "http://www.nseindia.com/" },
        { name: "Bombay Stock Exchange (BSE)", url: "http://www.bseindia.com/" },
        { name: "National Securities Depositories Ltd. (NSDL)", url: "http://www.nsdl.co.in/" },
        { name: "Central Depository Services (India) Ltd. (CDSL)", url: "http://www.cdslindia.com/" },
        { name: "Comptroller & Auditor General of India", url: "https://cag.gov.in/en" },
        { name: "Controller General of Accounts", url: "https://cga.nic.in/" },
        { name: "Supreme Court of India", url: "https://sci.gov.in/" },
        { name: "High Court, Delhi", url: "http://delhihighcourt.nic.in" },
        { name: "High Court,Mumbai", url: "http://bombayhighcourt.nic.in/" },
        { name: "Credit Rating Information Services of India Ltd. (CRISIL)", url: "http://www.crisil.com/" },
        { name: "ICRA Ltd. (ICRA)", url: "http://www.icra.in/" },
        { name: "Credit Analysis & Research Ltd. (CARE)", url: "http://www.careratings.com/" },
        { name: "Employees State Insurance Corporation", url: "https://www.esic.gov.in/" },
        { name: "Employee Provident Fund", url: "http://epfindia.gov.in/" },
        { name: "Labour Department", url: "https://labour.gov.in/" },
        { name: "Tax E-Filing", url: "https://www.incometax.gov.in/iec/foportal/" },
        { name: "Automation of Central Excise and Service Tax", url: "https://cbic-gst.gov.in/aces/aces.html" },
        { name: "Service Tax E-Payment", url: "https://www.cbic.gov.in/" }
      ]
    }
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
            IMPORTANT LINKS
          </h2>
        </div>

        {/* Sections */}
        {sections.map((section, idx) => (
          <div key={idx} style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              color: '#1E5894', 
              fontSize: '16px', 
              borderBottom: '1px solid #CCC', 
              paddingBottom: '5px',
              marginBottom: '15px',
              fontWeight: 'bold'
            }}>
              {section.title}
            </h3>
            
            <ul style={{ 
              listStyle: 'none', 
              padding: 0, 
              margin: 0 
            }}>
              {section.links.map((link, index) => (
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
        ))}

      </div>
    </div>
  );
};

export default ImportantLinks;
