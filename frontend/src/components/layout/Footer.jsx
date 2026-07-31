import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const columnStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-3)',
  };

  const headerStyle = {
    fontWeight: 'bold',
    fontSize: 'var(--text-lg)',
    marginBottom: 'var(--space-2)',
    position: 'relative',
    paddingBottom: 'var(--space-2)',
    textTransform: 'uppercase',
  };

  // Orange underline effect for headers
  const underlineStyle = {
    content: '""',
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: '30px',
    height: '2px',
    backgroundColor: 'var(--color-accent)',
  };

  const linkStyle = {
    color: 'var(--text-light)',
    textDecoration: 'none',
    fontSize: 'var(--text-sm)',
    transition: 'color 0.2s',
  };

  const iconStyle = {
    color: 'var(--color-accent)',
    marginRight: 'var(--space-2)',
    width: '16px',
    display: 'inline-block',
    textAlign: 'center'
  };

  return (
    <footer style={{
      backgroundColor: 'var(--brand-footer)', // Updated to new Footer color
      color: 'var(--text-light)',
      paddingTop: 'var(--space-12)',
      marginTop: 'auto',
      fontFamily: 'Inter, sans-serif'
    }}>
      
      {/* Top Section: 4 Columns */}
      <div className="footer-grid" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 var(--space-8)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 'var(--space-8)',
        marginBottom: 'var(--space-12)'
      }}>
        
        {/* Column 1: Quick Links */}
        <div style={columnStyle}>
          <div style={headerStyle}>
            Quick Links
            <div style={underlineStyle}></div>
          </div>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/#about" style={linkStyle}>About Us</Link>
          <Link to="/#team" style={linkStyle}>Team</Link>
          <Link to="/career" style={linkStyle}>Careers</Link>
          <Link to="/#contact" style={linkStyle}>Contact Us</Link>
          <Link to="/login" style={linkStyle}>Login</Link>
        </div>

        {/* Column 2: Services */}
        <div style={columnStyle}>
          <div style={headerStyle}>
            Services
            <div style={underlineStyle}></div>
          </div>
          <Link to="/#services" style={linkStyle}>Audit Services</Link>
          <Link to="/#services" style={linkStyle}>Corporate Finance</Link>
          <Link to="/#services" style={linkStyle}>Services for Non-Residents</Link>
          <Link to="/#services" style={linkStyle}>Accounting Services</Link>
          <Link to="/#services" style={linkStyle}>Payroll</Link>
          <Link to="/#services" style={linkStyle}>Benefits of Outsourcing</Link>
        </div>

        {/* Column 3: More Services (Header has line but no text in screenshot) */}
        <div style={{...columnStyle, marginTop: 'var(--space-8)'}}>
          {/* Empty header with just the orange line to match screenshot */}
          <div style={{...headerStyle, color: 'transparent', height: '0px', marginBottom: 'var(--space-4)'}}>
            -
            <div style={{...underlineStyle, bottom: '-20px'}}></div>
          </div>
          <Link to="/#services" style={linkStyle}>Tax Deducted at Source (TDS)</Link>
          <Link to="/#services" style={linkStyle}>Corporate Governance Services</Link>
          <Link to="/#services" style={linkStyle}>Income Tax</Link>
          <Link to="/#services" style={linkStyle}>GST</Link>
          <Link to="/#services" style={linkStyle}>Corporate Services</Link>
        </div>

        {/* Column 4: Get In Touch */}
        <div style={columnStyle}>
          <div style={headerStyle}>
            Get In Touch
            <div style={underlineStyle}></div>
          </div>
          <div style={{...linkStyle, display: 'flex', alignItems: 'flex-start'}}>
            <span style={iconStyle}>📍</span>
            <a href="https://www.google.com/maps/search/?api=1&query=1st+Floor,+Yasin+Heritage,+Fraser+Road,+Bandar+Bagicha,+Patna-800013." target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
              1st Floor, Yasin Heritage, Fraser Road,<br/>Bandar Bagicha, Patna-800013.
            </a>
          </div>
          <div style={{...linkStyle, display: 'flex', alignItems: 'center'}}>
            <span style={iconStyle}>📞</span>
            <a href="tel:+919386061445" style={{ color: 'inherit', textDecoration: 'none' }}>+91-9386061445</a>
          </div>
          <div style={{...linkStyle, display: 'flex', alignItems: 'center'}}>
            <span style={iconStyle}>✉️</span>
            <a href="mailto:adsandcompany@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>adsandcompany@gmail.com</a>
          </div>
        </div>

      </div>



    </footer>
  );
};

export default Footer;
