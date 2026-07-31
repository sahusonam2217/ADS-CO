import React, { useState } from 'react';

const initialRowState = {
  typeOfSale: 'Inter State Sale',
  rateOfTax: '',
  taxableAmount: '',
  rateOfCess: ''
};

const GstCalculator = () => {
  // 6 rows of independent calculations
  const [rows, setRows] = useState(Array(6).fill().map(() => ({ ...initialRowState })));

  const handleRowChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index] = { ...newRows[index], [field]: value };
    setRows(newRows);
  };

  const calculateRow = (row) => {
    const A = parseFloat(row.taxableAmount) || 0;
    const R = parseFloat(row.rateOfTax) || 0;
    const C = parseFloat(row.rateOfCess) || 0;

    const cess = A * (C / 100);
    const taxBase = A * (R / 100);
    const totalTax = taxBase + cess;

    let igst = 0, cgst = 0, sgst = 0;

    if (row.typeOfSale === 'Inter State Sale') {
      igst = taxBase;
    } else if (row.typeOfSale === 'Intra State Sale') {
      cgst = taxBase / 2;
      sgst = taxBase / 2;
    }

    return {
      taxableAmount: A,
      cess,
      totalTax,
      igst,
      cgst,
      sgst
    };
  };

  const handleReset = () => {
    setRows(rows.map(row => ({
      ...row,
      taxableAmount: '',
      rateOfCess: ''
    })));
  };

  // Compute calculated values for all rows
  const calculatedRows = rows.map(calculateRow);

  // Compute summary totals
  const summary = calculatedRows.reduce((acc, curr) => {
    acc.taxableAmount += curr.taxableAmount;
    acc.cess += curr.cess;
    acc.totalTax += curr.totalTax;
    acc.igst += curr.igst;
    acc.cgst += curr.cgst;
    acc.sgst += curr.sgst;
    return acc;
  }, { taxableAmount: 0, cess: 0, totalTax: 0, igst: 0, cgst: 0, sgst: 0 });

  const formatCurrency = (val) => val === 0 ? '' : val.toFixed(2);

  const rates = ['', '0.25', '3', '5', '12', '18', '28'];

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px', fontFamily: 'Inter, sans-serif' }}>
      
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid #E4E6EF',
        borderRadius: '8px',
        boxShadow: 'var(--shadow-sm)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          backgroundColor: 'var(--brand-navy)',
          color: 'white',
          padding: '16px 20px',
          fontWeight: 'bold',
          fontSize: '18px',
          textAlign: 'center'
        }}>
          GST Calculator
        </div>

        <div style={{ padding: '20px', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#F8F9FA', color: 'var(--neutral-gray-dark)' }}>
                <th style={{ padding: '10px', border: '1px solid #DEE2E6' }}>Type Of Sale</th>
                <th style={{ padding: '10px', border: '1px solid #DEE2E6' }}>Rate OF Tax (%)</th>
                <th style={{ padding: '10px', border: '1px solid #DEE2E6' }}>Taxable Amount</th>
                <th style={{ padding: '10px', border: '1px solid #DEE2E6' }}>Total Tax Amount</th>
                <th style={{ padding: '10px', border: '1px solid #DEE2E6' }}>IGST</th>
                <th style={{ padding: '10px', border: '1px solid #DEE2E6' }}>CGST</th>
                <th style={{ padding: '10px', border: '1px solid #DEE2E6' }}>SGST</th>
                <th style={{ padding: '10px', border: '1px solid #DEE2E6' }}>Rate of Cess (%)</th>
                <th style={{ padding: '10px', border: '1px solid #DEE2E6' }}>CESS</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => {
                const calc = calculatedRows[idx];
                return (
                  <tr key={idx}>
                    <td style={{ padding: '8px', border: '1px solid #DEE2E6' }}>
                      <select 
                        value={row.typeOfSale} 
                        onChange={(e) => handleRowChange(idx, 'typeOfSale', e.target.value)}
                        style={{ width: '100%', padding: '6px', border: '1px solid #CCC', borderRadius: '4px' }}
                      >
                        <option value="Inter State Sale">Inter State Sale</option>
                        <option value="Intra State Sale">Intra State Sale</option>
                      </select>
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #DEE2E6' }}>
                      <select 
                        value={row.rateOfTax} 
                        onChange={(e) => handleRowChange(idx, 'rateOfTax', e.target.value)}
                        style={{ width: '100%', padding: '6px', border: '1px solid #CCC', borderRadius: '4px' }}
                      >
                        <option value="">select....</option>
                        {rates.filter(r => r).map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #DEE2E6' }}>
                      <input 
                        type="number" 
                        value={row.taxableAmount} 
                        onChange={(e) => handleRowChange(idx, 'taxableAmount', e.target.value)}
                        style={{ width: '100%', padding: '6px', border: '1px solid #CCC', borderRadius: '4px', textAlign: 'right' }}
                      />
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #DEE2E6', backgroundColor: '#F8F9FA' }}>{formatCurrency(calc.totalTax)}</td>
                    <td style={{ padding: '8px', border: '1px solid #DEE2E6', backgroundColor: '#F8F9FA' }}>{formatCurrency(calc.igst)}</td>
                    <td style={{ padding: '8px', border: '1px solid #DEE2E6', backgroundColor: '#F8F9FA' }}>{formatCurrency(calc.cgst)}</td>
                    <td style={{ padding: '8px', border: '1px solid #DEE2E6', backgroundColor: '#F8F9FA' }}>{formatCurrency(calc.sgst)}</td>
                    <td style={{ padding: '8px', border: '1px solid #DEE2E6' }}>
                      <input 
                        type="number" 
                        value={row.rateOfCess} 
                        onChange={(e) => handleRowChange(idx, 'rateOfCess', e.target.value)}
                        style={{ width: '100%', padding: '6px', border: '1px solid #CCC', borderRadius: '4px', textAlign: 'right' }}
                      />
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #DEE2E6', backgroundColor: '#F8F9FA' }}>{formatCurrency(calc.cess)}</td>
                  </tr>
                );
              })}
              
              {/* Summary Row */}
              <tr style={{ backgroundColor: 'var(--brand-navy)', color: 'white', fontWeight: 'bold' }}>
                <td colSpan="2" style={{ padding: '12px', border: '1px solid #DEE2E6', textAlign: 'right' }}>Total</td>
                <td style={{ padding: '12px', border: '1px solid #DEE2E6', textAlign: 'right' }}>{formatCurrency(summary.taxableAmount)}</td>
                <td style={{ padding: '12px', border: '1px solid #DEE2E6' }}>{formatCurrency(summary.totalTax)}</td>
                <td style={{ padding: '12px', border: '1px solid #DEE2E6' }}>{formatCurrency(summary.igst)}</td>
                <td style={{ padding: '12px', border: '1px solid #DEE2E6' }}>{formatCurrency(summary.cgst)}</td>
                <td style={{ padding: '12px', border: '1px solid #DEE2E6' }}>{formatCurrency(summary.sgst)}</td>
                <td style={{ padding: '12px', border: '1px solid #DEE2E6' }}></td>
                <td style={{ padding: '12px', border: '1px solid #DEE2E6' }}>{formatCurrency(summary.cess)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Reset Button */}
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #DEE2E6' }}>
          <button 
            onClick={handleReset}
            style={{
              backgroundColor: '#0F4C81',
              color: 'white',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default GstCalculator;
