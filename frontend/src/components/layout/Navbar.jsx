import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../../../public_assets/ADSNCO_logo.png';

const Navbar = () => {
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null); // null = top level menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeAllMenus();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const closeAllMenus = () => {
    setIsDropdownOpen(false);
    setActiveCategory(null);
  };

  const itemStyle = {
    color: '#222222',
    padding: '10px 18px',
    fontSize: '14px',
    borderBottom: '1px solid #F0F0F0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    textDecoration: 'none',
    cursor: 'pointer',
    userSelect: 'none',
    transition: 'background-color 0.15s, color 0.15s'
  };

  const categoryHeaders = {
    calculators: { title: 'Calculators', backTo: null },
    rera: { title: 'RERA Calculator', backTo: 'calculators' },
    bulletins: { title: 'Bulletins', backTo: null },
    vat: { title: 'VAT', backTo: 'bulletins' },
    links: { title: 'Links', backTo: null }
  };

  return (
    <nav style={{
      backgroundColor: 'white',
      padding: 'var(--space-4) var(--space-8)',
      display: 'flex',
      alignItems: 'center',
      borderBottom: '1px solid var(--color-border)',
      position: 'relative',
      zIndex: 1000
    }}>
      {/* Logo */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }} onClick={closeAllMenus}>
          <img src={logoImg} alt="ADS & CO Logo" style={{ height: '50px' }} />
        </Link>
      </div>

      {/* Hamburger Menu Button */}
      <div 
        className="mobile-menu-btn" 
        style={{ marginLeft: 'auto', cursor: 'pointer', display: 'none' }} 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <svg viewBox="0 0 24 24" width="30" height="30" fill="var(--text-primary)">
          <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
        </svg>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links-container ${isMobileMenuOpen ? 'mobile-open' : ''}`} style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        gap: 'var(--space-6)',
        listStyle: 'none',
        margin: 0,
        padding: 0,
        alignItems: 'center'
      }}>
        
        {/* Home Button */}
        <li>
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={closeAllMenus}>Home</Link>
        </li>

        {/* Knowledge Bank Dropdown */}
        <li style={{ position: 'relative' }} ref={dropdownRef}>
          <div 
            className={`nav-link ${(location.pathname.startsWith('/knowledge-bank') || isDropdownOpen) ? 'active' : ''}`} 
            onClick={() => {
              if (isDropdownOpen) {
                closeAllMenus();
              } else {
                setIsDropdownOpen(true);
                setActiveCategory(null);
              }
            }}
            style={{ cursor: 'pointer', userSelect: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            Knowledge Bank {isDropdownOpen ? 'ˆ' : '▾'}
          </div>

          {/* Vertical Dropdown Panel */}
          {isDropdownOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              backgroundColor: '#FFFFFF',
              boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
              borderRadius: '12px',
              minWidth: '260px',
              maxWidth: '300px',
              marginTop: '8px',
              overflow: 'hidden',
              zIndex: 1001,
              border: '1px solid #EAEAEA'
            }}>
              
              {/* Back Header when inside a sub-category */}
              {activeCategory && categoryHeaders[activeCategory] && (
                <div 
                  onClick={() => setActiveCategory(categoryHeaders[activeCategory].backTo)}
                  style={{
                    padding: '12px 16px',
                    backgroundColor: '#F7F9FC',
                    borderBottom: '1px solid #EAEAEA',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    color: '#0F4C81',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    userSelect: 'none'
                  }}
                >
                  <span style={{ fontSize: '14px', fontWeight: 'bold' }}>‹</span>
                  <span>{categoryHeaders[activeCategory].title}</span>
                </div>
              )}

              {/* Scrollable Items Body */}
              <div style={{ maxHeight: '380px', overflowY: 'auto' }}>
                
                {/* Level 1: Top Main Categories */}
                {activeCategory === null && (
                  <>
                    <div style={itemStyle} onClick={() => setActiveCategory('calculators')}>
                      <span>Calculators</span>
                      <span style={{ color: '#888', fontSize: '12px' }}>›</span>
                    </div>

                    <div style={itemStyle} onClick={() => setActiveCategory('bulletins')}>
                      <span>Bulletins</span>
                      <span style={{ color: '#888', fontSize: '12px' }}>›</span>
                    </div>

                    <Link to="/knowledge-bank/utilities" style={itemStyle} onClick={closeAllMenus}>
                      <span>Utilities</span>
                    </Link>

                    <div style={itemStyle} onClick={() => setActiveCategory('links')}>
                      <span>Links</span>
                      <span style={{ color: '#888', fontSize: '12px' }}>›</span>
                    </div>

                    <Link to="/knowledge-bank/acts" style={itemStyle} onClick={closeAllMenus}>
                      <span>Acts</span>
                    </Link>

                    <Link to="/knowledge-bank/rules" style={itemStyle} onClick={closeAllMenus}>
                      <span>Rules</span>
                    </Link>

                    <Link to="/knowledge-bank/forms" style={{ ...itemStyle, borderBottom: 'none' }} onClick={closeAllMenus}>
                      <span>Forms</span>
                    </Link>
                  </>
                )}

                {/* Level 2: Calculators */}
                {activeCategory === 'calculators' && (
                  <>
                    {[
                      { name: 'GST MRP Calculator', path: '/knowledge-bank/calculators/gst-mrp' },
                      { name: 'GST Rate Calculator', path: '/knowledge-bank/calculators/gst-rate' },
                      { name: 'GST Calculator', path: '/knowledge-bank/calculators/gst' },
                      { name: 'Tax Calculator', path: '/knowledge-bank/calculators/tax' },
                      { name: 'TDS Calculator', path: '/knowledge-bank/calculators/tds' },
                      { name: 'Calculate Net Profit', path: '/knowledge-bank/calculators/net-profit' },
                      { name: 'Calculate Net Worth', path: '/knowledge-bank/calculators/net-worth' },
                      { name: 'Effective Capital', path: '/knowledge-bank/calculators/effective-capital' },
                      { name: 'HRA', path: '/knowledge-bank/calculators/hra' },
                      { name: 'NSC', path: '/knowledge-bank/calculators/nsc' },
                      { name: 'EMI', path: '/knowledge-bank/calculators/emi' },
                      { name: 'Auto Loan Calculator', path: '/knowledge-bank/calculators/auto-loan' },
                      { name: 'Home Loan Calculator', path: '/knowledge-bank/calculators/home-loan' },
                      { name: 'Get No. Of Installment', path: '/knowledge-bank/calculators/installments' },
                    ].map((calc, idx) => (
                      <Link key={idx} to={calc.path} style={itemStyle} onClick={closeAllMenus}>
                        <span>{calc.name}</span>
                      </Link>
                    ))}
                    <div style={{ ...itemStyle, borderBottom: 'none' }} onClick={() => setActiveCategory('rera')}>
                      <span>RERA Calculator</span>
                      <span style={{ color: '#888', fontSize: '12px' }}>›</span>
                    </div>
                  </>
                )}

                {/* Level 3: RERA Sub-Category */}
                {activeCategory === 'rera' && (
                  <>
                    {[
                      { name: "Developer's Calculator", path: '/knowledge-bank/calculators/rera/developers' },
                      { name: 'Home Buyer Delay Interest', path: '/knowledge-bank/calculators/rera/delay-interest' },
                      { name: 'Home Buyer Refund', path: '/knowledge-bank/calculators/rera/refund' }
                    ].map((reraItem, idx, arr) => (
                      <Link 
                        key={idx} 
                        to={reraItem.path} 
                        style={{ ...itemStyle, borderBottom: idx === arr.length - 1 ? 'none' : '1px solid #F0F0F0' }} 
                        onClick={closeAllMenus}
                      >
                        <span>{reraItem.name}</span>
                      </Link>
                    ))}
                  </>
                )}

                {/* Level 2: Bulletins */}
                {activeCategory === 'bulletins' && (
                  <>
                    {[
                      { name: 'RBI SEBI', path: '/knowledge-bank/bulletins/rbi-sebi' },
                      { name: 'Notification', path: '/knowledge-bank/bulletins/notification' },
                      { name: 'Circular', path: '/knowledge-bank/bulletins/circular' },
                      { name: 'Income Tax', path: '/knowledge-bank/bulletins/income-tax' },
                      { name: 'Service Tax', path: '/knowledge-bank/bulletins/service-tax' },
                      { name: 'Central Sales Tax', path: '/knowledge-bank/bulletins/central-sales-tax' },
                      { name: 'Excise Matters', path: '/knowledge-bank/bulletins/excise-matters' },
                      { name: 'Customs', path: '/knowledge-bank/bulletins/customs' },
                      { name: 'Company Law', path: '/knowledge-bank/bulletins/company-law' },
                      { name: 'Labour Laws', path: '/knowledge-bank/bulletins/labour-laws' },
                      { name: 'FEMA', path: '/knowledge-bank/bulletins/fema' },
                      { name: 'The LLP Act 2008', path: '/knowledge-bank/bulletins/llp-act-2008' },
                      { name: 'Accounting Standard (INDAS)', path: '/knowledge-bank/bulletins/accounting-standard' },
                      { name: 'Others', path: '/knowledge-bank/bulletins/others' },
                      { name: 'GST', path: '/knowledge-bank/bulletins/gst' },
                    ].map((bulletin, idx) => (
                      <Link key={idx} to={bulletin.path} style={itemStyle} onClick={closeAllMenus}>
                        <span>{bulletin.name}</span>
                      </Link>
                    ))}

                    <div style={itemStyle} onClick={() => setActiveCategory('vat')}>
                      <span>VAT</span>
                      <span style={{ color: '#888', fontSize: '12px' }}>›</span>
                    </div>

                    {[
                      { name: 'IGST', path: '/knowledge-bank/bulletins/igst' },
                      { name: 'UTGST', path: '/knowledge-bank/bulletins/utgst' },
                      { name: 'Compensation Cess', path: '/knowledge-bank/bulletins/compensation-cess' },
                      { name: 'IBC Regulation', path: '/knowledge-bank/bulletins/ibc-regulation' }
                    ].map((bulletin, idx, arr) => (
                      <Link 
                        key={idx} 
                        to={bulletin.path} 
                        style={{ ...itemStyle, borderBottom: idx === arr.length - 1 ? 'none' : '1px solid #F0F0F0' }} 
                        onClick={closeAllMenus}
                      >
                        <span>{bulletin.name}</span>
                      </Link>
                    ))}
                  </>
                )}

                {/* Level 3: VAT Sub-Category */}
                {activeCategory === 'vat' && (
                  <>
                    {[
                      { name: 'Delhi VAT', path: '/knowledge-bank/bulletins/vat/delhi' },
                      { name: 'Mumbai VAT', path: '/knowledge-bank/bulletins/vat/mumbai' },
                      { name: 'Gujarat VAT', path: '/knowledge-bank/bulletins/vat/gujarat' },
                      { name: 'Telangana VAT', path: '/knowledge-bank/bulletins/vat/telangana' },
                      { name: 'TamilNadu VAT', path: '/knowledge-bank/bulletins/vat/tamilnadu' }
                    ].map((vatItem, idx, arr) => (
                      <Link 
                        key={idx} 
                        to={vatItem.path} 
                        style={{ ...itemStyle, borderBottom: idx === arr.length - 1 ? 'none' : '1px solid #F0F0F0' }} 
                        onClick={closeAllMenus}
                      >
                        <span>{vatItem.name}</span>
                      </Link>
                    ))}
                  </>
                )}

                {/* Level 2: Links */}
                {activeCategory === 'links' && (
                  <>
                    {[
                      { name: 'Quick Links', path: '/knowledge-bank/links/quick-links' },
                      { name: 'Important Links', path: '/knowledge-bank/links/important-links' },
                      { name: 'GST/VAT Links', path: '/knowledge-bank/links/gst-vat-links' },
                      { name: 'Ease Of Doing Business', path: '/knowledge-bank/links/ease-of-doing-business' }
                    ].map((linkItem, idx, arr) => (
                      <Link 
                        key={idx} 
                        to={linkItem.path} 
                        style={{ ...itemStyle, borderBottom: idx === arr.length - 1 ? 'none' : '1px solid #F0F0F0' }} 
                        onClick={closeAllMenus}
                      >
                        <span>{linkItem.name}</span>
                      </Link>
                    ))}
                  </>
                )}

              </div>
            </div>
          )}
        </li>

        {/* Career Button */}
        <li>
          <Link to="/career" className={`nav-link ${location.pathname.startsWith('/career') ? 'active' : ''}`} onClick={closeAllMenus}>Careers</Link>
        </li>

      </ul>

      {/* Empty block to balance flex layout */}
      <div style={{ flex: 1 }}></div>
    </nav>
  );
};

export default Navbar;
