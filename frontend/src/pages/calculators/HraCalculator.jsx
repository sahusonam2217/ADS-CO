import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const HraCalculator = () => {
  const months = ['April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March'];
  
  const [rows, setRows] = useState(months.map(m => ({
    month: m,
    salary: '',
    hra: '',
    rent: '',
    exempted: 0,
    taxable: 0,
    metro: false
  })));

  const [totals, setTotals] = useState({ salary: 0, hra: 0, rent: 0, exempted: 0, taxable: 0 });
  const [showGraph, setShowGraph] = useState(true);

  const calculateRow = (row) => {
    const salary = parseFloat(row.salary) || 0;
    const hra = parseFloat(row.hra) || 0;
    const rent = parseFloat(row.rent) || 0;
    
    if (salary === 0 || hra === 0) {
      return { ...row, exempted: 0, taxable: hra };
    }

    const c1 = hra;
    const c2 = Math.max(0, rent - (0.1 * salary));
    const c3 = row.metro ? 0.5 * salary : 0.4 * salary;

    const exempted = Math.min(c1, c2, c3);
    const taxable = hra - exempted;

    return { ...row, exempted, taxable };
  };

  const handleChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index] = { ...newRows[index], [field]: value };
    
    // Auto-fill logic (similar to copyRow in the original)
    // If we edit a row, we auto-fill the subsequent rows if they are empty
    if (field === 'salary' || field === 'hra' || field === 'rent' || field === 'metro') {
      const valToCopy = value;
      for (let i = index + 1; i < newRows.length; i++) {
        if (newRows[i][field] === '' || newRows[i][field] === false || field === 'metro') {
           newRows[i][field] = valToCopy;
        }
      }
    }

    // Recalculate all rows
    const calculatedRows = newRows.map(calculateRow);
    setRows(calculatedRows);
  };

  useEffect(() => {
    // Calculate totals
    const t = rows.reduce((acc, row) => ({
      salary: acc.salary + (parseFloat(row.salary) || 0),
      hra: acc.hra + (parseFloat(row.hra) || 0),
      rent: acc.rent + (parseFloat(row.rent) || 0),
      exempted: acc.exempted + row.exempted,
      taxable: acc.taxable + row.taxable
    }), { salary: 0, hra: 0, rent: 0, exempted: 0, taxable: 0 });
    
    setTotals(t);
  }, [rows]);


  const chartData = [
    { name: 'Salary', value: totals.salary },
    { name: 'HRA Received', value: totals.hra },
    { name: 'Rent Paid', value: totals.rent },
    { name: 'Exempted', value: totals.exempted },
    { name: 'Taxable', value: totals.taxable }
  ];

  const tableHeaderStyle = { padding: '10px 5px', textAlign: 'center', backgroundColor: '#F0F0F0', borderBottom: '2px solid #CCC', fontSize: '13px', fontWeight: 'bold' };
  const cellStyle = { padding: '5px', textAlign: 'center', borderBottom: '1px solid #EEE' };
  const inputStyle = { width: '90%', padding: '4px', border: '1px solid #CCC', textAlign: 'right', fontSize: '13px' };
  const readOnlyStyle = { ...inputStyle, backgroundColor: '#F9F9F9', color: '#555' };

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#FDFDFD', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>
        
        {/* Header Tab */}
        <div style={{ 
          position: 'absolute', 
          top: '-16px', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          backgroundColor: '#1E3A6C', 
          color: 'white', 
          padding: '8px 20px', 
          borderRadius: '4px', 
          fontWeight: 'bold', 
          fontSize: '14px',
          zIndex: 1
        }}>
          HRA Calculator
        </div>

        {/* Main Box */}
        <div style={{ 
          backgroundColor: '#EFEFEF', 
          border: '1px solid #CCC', 
          borderRadius: '4px', 
          paddingTop: '30px'
        }}>
          
          <div style={{ padding: '20px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{...tableHeaderStyle, width: '10%'}}>Month</th>
                  <th style={{...tableHeaderStyle, width: '15%'}}>Salary</th>
                  <th style={{...tableHeaderStyle, width: '15%'}}>HRA Received</th>
                  <th style={{...tableHeaderStyle, width: '15%'}}>Rent Paid</th>
                  <th style={{...tableHeaderStyle, width: '15%'}}>Exempted</th>
                  <th style={{...tableHeaderStyle, width: '15%'}}>Taxable</th>
                  <th style={{...tableHeaderStyle, width: '15%'}}>Metro City</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={row.month}>
                    <td style={{...cellStyle, textAlign: 'left', fontSize: '13px'}}>{row.month}:</td>
                    <td style={cellStyle}>
                      <input type="number" value={row.salary} onChange={(e) => handleChange(index, 'salary', e.target.value)} style={inputStyle} />
                    </td>
                    <td style={cellStyle}>
                      <input type="number" value={row.hra} onChange={(e) => handleChange(index, 'hra', e.target.value)} style={inputStyle} />
                    </td>
                    <td style={cellStyle}>
                      <input type="number" value={row.rent} onChange={(e) => handleChange(index, 'rent', e.target.value)} style={inputStyle} />
                    </td>
                    <td style={cellStyle}>
                      <input type="text" value={row.exempted.toFixed(2)} readOnly style={readOnlyStyle} />
                    </td>
                    <td style={cellStyle}>
                      <input type="text" value={row.taxable.toFixed(2)} readOnly style={readOnlyStyle} />
                    </td>
                    <td style={cellStyle}>
                      <input type="checkbox" checked={row.metro} onChange={(e) => handleChange(index, 'metro', e.target.checked)} />
                    </td>
                  </tr>
                ))}
                
                {/* Total Row */}
                <tr>
                  <td style={{...cellStyle, textAlign: 'left', fontWeight: 'bold', fontSize: '15px'}}>Total:</td>
                  <td style={cellStyle}><input type="text" value={totals.salary.toFixed(2)} readOnly style={{...readOnlyStyle, fontWeight: 'bold'}} /></td>
                  <td style={cellStyle}><input type="text" value={totals.hra.toFixed(2)} readOnly style={{...readOnlyStyle, fontWeight: 'bold'}} /></td>
                  <td style={cellStyle}><input type="text" value={totals.rent.toFixed(2)} readOnly style={{...readOnlyStyle, fontWeight: 'bold'}} /></td>
                  <td style={cellStyle}><input type="text" value={totals.exempted.toFixed(2)} readOnly style={{...readOnlyStyle, fontWeight: 'bold'}} /></td>
                  <td style={cellStyle}><input type="text" value={totals.taxable.toFixed(2)} readOnly style={{...readOnlyStyle, fontWeight: 'bold'}} /></td>
                  <td style={cellStyle}></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Graph Section */}
          <div style={{ marginTop: '20px' }}>
            <div 
              style={{ 
                backgroundColor: '#F7F7F7', 
                borderTop: '1px solid #CCC', 
                borderBottom: '1px solid #CCC', 
                padding: '10px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer'
              }}
              onClick={() => setShowGraph(!showGraph)}
            >
              <div style={{ flex: 1, textAlign: 'center', fontWeight: 'bold', fontSize: '15px' }}>Graph</div>
              <div style={{ 
                backgroundColor: '#1E3A6C', 
                color: 'white', 
                width: '24px', 
                height: '24px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                borderRadius: '4px',
                fontWeight: 'bold'
              }}>
                {showGraph ? '−' : '+'}
              </div>
            </div>

            {showGraph && (
              <div style={{ backgroundColor: 'white', padding: '40px 20px', height: '400px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: '#666', fontSize: 12 }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false}
                      tick={{ fill: '#666', fontSize: 12 }}
                    />
                    <Bar dataKey="value" fill="#7CB5EC" radius={[0, 0, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default HraCalculator;
