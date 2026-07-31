import React, { useState } from 'react';

const GstRateCalculator = () => {
  const [invoiceDate, setInvoiceDate] = useState('');
  const [supplyDate, setSupplyDate] = useState('');
  const [paymentDate, setPaymentDate] = useState('');
  
  const [oldRate, setOldRate] = useState('12');
  const [newRate, setNewRate] = useState('18');
  
  const [applicableRate, setApplicableRate] = useState(null);

  const handleCalculate = () => {
    if (!invoiceDate || !supplyDate || !paymentDate) {
      alert("Please select the Invoice Date, Supply Date, and Payment Date to calculate.");
      return;
    }
    
    // The rate change date is fixed at 22 Sep, 2025 according to the UI
    const rateChangeDate = new Date('2025-09-22');
    
    const dInv = new Date(invoiceDate);
    const dSup = new Date(supplyDate);
    const dPay = new Date(paymentDate);
    
    let eventsBefore = 0;
    if (dInv < rateChangeDate) eventsBefore++;
    if (dSup < rateChangeDate) eventsBefore++;
    if (dPay < rateChangeDate) eventsBefore++;
    
    // Rule: If 2 out of 3 events are before the rate change, the old rate applies. Otherwise, the new rate applies.
    if (eventsBefore >= 2) {
      setApplicableRate(oldRate);
    } else {
      setApplicableRate(newRate);
    }
  };

  const rates = ['0', '0.25', '3', '5', '12', '18', '28'];

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px', fontFamily: 'Inter, sans-serif' }}>
      
      <div style={{
        position: 'relative',
        backgroundColor: '#EBEBEB',
        border: '1px solid #CCC',
        borderRadius: '4px',
        padding: '40px',
        marginTop: '30px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        
        {/* Floating Header */}
        <div style={{
          position: 'absolute',
          top: '-25px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'var(--brand-navy)',
          color: 'white',
          padding: '10px 24px',
          borderRadius: '4px',
          textAlign: 'center',
          boxShadow: 'var(--shadow-sm)',
          width: '80%'
        }}>
          <div style={{ fontWeight: 'bold', fontSize: '18px' }}>GST Rate Calculator</div>
          <div style={{ fontSize: '14px', marginTop: '4px', fontWeight: 'normal' }}>
            In case of Rate Change wef 22 Sep, 2025, find out applicable rate in different scenarios.
          </div>
        </div>

        {/* Left Column: Dates */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '30px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '4px' }}>Invoice Date</label>
            <input type="date" value={invoiceDate} onChange={e => setInvoiceDate(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid #CCC', borderRadius: '4px' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '4px' }}>Supply Date</label>
            <input type="date" value={supplyDate} onChange={e => setSupplyDate(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid #CCC', borderRadius: '4px' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '4px' }}>Payment Date</label>
            <input type="date" value={paymentDate} onChange={e => setPaymentDate(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid #CCC', borderRadius: '4px' }} />
          </div>
        </div>

        {/* Middle Column: Rates */}
        <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '30px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '4px' }}>Old Rate (Upto 21.09.2025)</label>
            <select value={oldRate} onChange={e => setOldRate(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid #CCC', borderRadius: '4px', backgroundColor: 'white' }}>
              {rates.map(r => <option key={r} value={r}>{r}%</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '4px' }}>New Rate (wef 22.09.2025)</label>
            <select value={newRate} onChange={e => setNewRate(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid #CCC', borderRadius: '4px', backgroundColor: 'white' }}>
              {rates.map(r => <option key={r} value={r}>{r}%</option>)}
            </select>
          </div>
        </div>

        {/* Right Column: Result Box */}
        <div style={{ flex: '1 1 200px', marginTop: '30px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ 
            backgroundColor: 'white', 
            width: '100%', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '20px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid #E4E6EF'
          }}>
            <div style={{ color: '#666', fontSize: '14px', marginBottom: '10px' }}>Applicable GST</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--neutral-gray-dark)' }}>
              {applicableRate !== null ? `${applicableRate}%` : '--%'}
            </div>
          </div>
        </div>

        {/* Calculate Button */}
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
          <button 
            onClick={handleCalculate}
            style={{
              backgroundColor: 'var(--brand-navy)',
              color: 'white',
              border: 'none',
              padding: '10px 30px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}
          >
            Calculate Rate
          </button>
        </div>
      </div>

      {/* Notes Section */}
      <div style={{
        backgroundColor: '#EBEBEB',
        padding: '20px',
        marginTop: '20px',
        border: '1px solid #CCC',
        borderRadius: '4px'
      }}>
        <h3 style={{ color: 'var(--neutral-gray-dark)', fontSize: '16px', marginBottom: '10px', marginTop: 0 }}>Important Notes:</h3>
        <ul style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', margin: 0, paddingLeft: '20px' }}>
          <li>If date of any two of invoice, supply or payment occur before the rate change, old rate applies; otherwise, the new rate applies.</li>
          <li>Date of Receipt of Payment: Date of credit in books of account or date of payment in bank, whichever is earlier.</li>
          <li>Date of Supply for Services: Date of Invoice or Date of Payment, whichever is earlier.</li>
        </ul>
      </div>

    </div>
  );
};

export default GstRateCalculator;
