import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bulletinsData } from '../../../data/bulletinsData';

const CompensationCessBulletins = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [dateFrom, setDateFrom] = useState('2026-01-01');
  const [dateTo, setDateTo] = useState('2026-07-17');
  const [category, setCategory] = useState('Compensation Cess');
  
  // Default to showing only Compensation Cess category on load
  const [filteredBulletins, setFilteredBulletins] = useState(
    bulletinsData.filter(item => item.category === 'Compensation Cess')
  );

  const parseDate = (dateStr) => {
    const [day, month, year] = dateStr.split('/');
    return new Date(`${year}-${month}-${day}`);
  };

  const handleSearch = () => {
    const from = new Date(dateFrom);
    const to = new Date(dateTo);

    const results = bulletinsData.filter(item => {
      // Filter by category
      if (category !== 'All' && item.category !== category) {
        return false;
      }
      // Filter by date
      const itemDate = parseDate(item.date);
      return itemDate >= from && itemDate <= to;
    });

    setFilteredBulletins(results);
    setCurrentPage(1);
  };

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#FFF', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>Notification/Circular Search</h2>

        <div style={{ backgroundColor: '#F9F9F9', padding: '20px', borderRadius: '8px', border: '1px solid #E0E0E0', marginBottom: '30px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '5px' }}>Date From</label>
              <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={{ padding: '8px', border: '1px solid #CCC', borderRadius: '4px' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '5px' }}>Date To</label>
              <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={{ padding: '8px', border: '1px solid #CCC', borderRadius: '4px' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', minWidth: '200px' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '5px' }}>Select Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '8px', border: '1px solid #CCC', borderRadius: '4px' }}>
                <option value="All">All</option>
                <option value="Income Tax">Income Tax</option>
                <option value="RBI SEBI">RBI SEBI</option>
                <option value="Service Tax">Service Tax</option>
                <option value="Central Sales Tax">Central Sales Tax</option>
                <option value="Excise Matters">Excise Matters</option>
                <option value="Customs">Customs</option>
                <option value="Labour Laws">Labour Laws</option>
                <option value="FEMA">FEMA</option>
                <option value="The LLP Act 2008">The LLP Act 2008</option>
                <option value="Accounting Standard (INDAS)">Accounting Standard (INDAS)</option>
                <option value="Compensation Cess">Compensation Cess</option>
                <option value="GST">GST</option>
                <option value="VAT">VAT</option>
              </select>
            </div>
            <div style={{ alignSelf: 'flex-end', display: 'flex', gap: '10px' }}>
              <button onClick={handleSearch} style={{ padding: '9px 20px', backgroundColor: '#1E5894', color: '#FFF', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Search</button>
              <button onClick={() => navigate(-1)} style={{ padding: '9px 20px', backgroundColor: '#666', color: '#FFF', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Back</button>
            </div>
          </div>
          <div style={{ marginTop: '15px', color: '#27AE60', fontWeight: 'bold', fontSize: '14px', textAlign: 'right' }}>
            Total Search Found: {filteredBulletins.length} | Viewing page {currentPage} of {Math.max(1, Math.ceil(filteredBulletins.length / itemsPerPage))}
          </div>
        </div>

        <div style={{ overflowX: 'auto', border: '1px solid #DEE2E6', borderRadius: '8px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr>
                <th style={{ padding: '12px', backgroundColor: '#F8F9FA', borderBottom: '2px solid #DEE2E6', borderRight: '1px solid #DEE2E6', textAlign: 'center', width: '50%' }}>Page Name</th>
                <th style={{ padding: '12px', backgroundColor: '#F8F9FA', borderBottom: '2px solid #DEE2E6', borderRight: '1px solid #DEE2E6', textAlign: 'center', width: '25%' }}>Circular/Notification Number</th>
                <th style={{ padding: '12px', backgroundColor: '#F8F9FA', borderBottom: '2px solid #DEE2E6', textAlign: 'center', width: '25%' }}>Circular/Notification Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredBulletins.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((item, index) => (
                <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#FFF' : '#F9F9F9', transition: 'background-color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#F1F1F1'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#FFF' : '#F9F9F9'}>
                  <td style={{ padding: '12px', borderBottom: '1px solid #DEE2E6', borderRight: '1px solid #DEE2E6' }}>
                    <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ color: '#1E5894', textDecoration: 'none' }} onMouseOver={(e) => e.target.style.textDecoration = 'underline'} onMouseOut={(e) => e.target.style.textDecoration = 'none'}>
                      {item.title}
                    </a>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #DEE2E6', borderRight: '1px solid #DEE2E6', color: '#444' }}>{item.no}</td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #DEE2E6', color: '#444' }}>{item.date}</td>
                </tr>
              ))}
              {filteredBulletins.length === 0 && (
                <tr>
                  <td colSpan="3" style={{ padding: '20px', textAlign: 'center', color: '#888' }}>
                    No results found matching your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredBulletins.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px', gap: '5px' }}>
            {Array.from({ length: Math.ceil(filteredBulletins.length / itemsPerPage) }, (_, i) => i + 1).map((page) => (
              <button 
                key={page} 
                onClick={() => setCurrentPage(page)}
                style={{ 
                  padding: '5px 10px', 
                  backgroundColor: page === currentPage ? '#1E5894' : '#FFF', 
                  color: page === currentPage ? '#FFF' : '#333', 
                  border: '1px solid #DDD', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {page}
              </button>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default CompensationCessBulletins;
