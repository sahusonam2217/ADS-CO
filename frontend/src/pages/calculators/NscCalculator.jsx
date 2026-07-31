import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const getPeriods = () => {
  const list = [
    "01-03-2001 to 28-02-2002",
    "01-03-2002 to 28-02-2003",
    "01-03-2003 to 30-11-2011",
    "01-12-2011 to 31-03-2012"
  ];
  
  const today = new Date();
  const currentYear = today.getFullYear();
  
  for (let year = 2012; year <= currentYear; year++) {
    const startDate = `01-04-${year}`;
    let endDate = `31-03-${year + 1}`;
    
    const blockEnd = new Date(year + 1, 2, 31); // March 31 of next year
    if (blockEnd > today) {
      const dd = String(today.getDate()).padStart(2, '0');
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const yyyy = today.getFullYear();
      endDate = `${dd}-${mm}-${yyyy}`;
      list.push(`${startDate} to ${endDate}`);
      break;
    } else {
      list.push(`${startDate} to ${endDate}`);
    }
  }
  return list;
};

const NscCalculator = () => {
  const periodsList = React.useMemo(() => getPeriods(), []);
  const [issueType, setIssueType] = useState('National Saving Certificates (VIII Issue)');
  const [investmentAmount, setInvestmentAmount] = useState(0);
  const [period, setPeriod] = useState(periodsList[periodsList.length - 1]);
  const [showGraph, setShowGraph] = useState(true);

  const [interests, setInterests] = useState([0, 0, 0, 0, 0, 0]);
  const [totalInterest, setTotalInterest] = useState(0);
  const [maturityAmount, setMaturityAmount] = useState(0);

  // Simplified interest calculation logic just for visual representation
  useEffect(() => {
    const principal = parseFloat(investmentAmount) || 0;
    const rate = 0.08; // Mock 8% rate for visualization
    const newInterests = [];
    let currentPrincipal = principal;
    
    for (let i = 0; i < 6; i++) {
      const interestForYear = currentPrincipal * rate;
      newInterests.push(interestForYear);
      currentPrincipal += interestForYear;
    }

    setInterests(newInterests);
    
    const totalInt = newInterests.reduce((a, b) => a + b, 0);
    setTotalInterest(totalInt);
    setMaturityAmount(principal + totalInt);
  }, [investmentAmount, issueType, period]);

  const chartData = interests.map((int, index) => ({
    name: `${index + 1}${index === 0 ? 'st' : index === 1 ? 'nd' : index === 2 ? 'rd' : 'th'} Year Interest`,
    value: int
  }));

  const CustomXAxisTick = ({ x, y, payload }) => {
    const words = payload.value.split(' ');
    return (
      <g transform={`translate(${x},${y})`}>
        {words.map((word, i) => (
          <text key={i} x={0} y={10 + i * 12} dy={16} textAnchor="middle" fill="#666" fontSize="11px">
            {word}
          </text>
        ))}
      </g>
    );
  };

  const formRowStyle = {
    display: 'flex',
    justifyContent: 'flex-start',
    marginBottom: '15px',
    alignItems: 'center',
    width: '100%'
  };

  const labelStyle = {
    width: '180px',
    fontSize: '13px',
    color: '#555',
    paddingRight: '10px',
    textAlign: 'left'
  };

  const inputStyle = {
    width: '300px',
    padding: '6px',
    border: '1px solid #CCC',
    fontSize: '13px',
    boxSizing: 'border-box'
  };
  
  const readOnlyStyle = {
    ...inputStyle,
    backgroundColor: '#FFF' // Make it look like the screenshot (white background but readonly behavior)
  };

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
          Calculate
        </div>

        {/* Main Box */}
        <div style={{ 
          backgroundColor: '#EFEFEF', 
          border: '1px solid #CCC', 
          borderRadius: '4px', 
          padding: '30px', 
          paddingTop: '40px'
        }}>
          
          <div style={formRowStyle}>
            <span style={{ fontSize: '14px', color: '#555', marginRight: '10px' }}>Please Select:</span>
            <select value={issueType} onChange={e => setIssueType(e.target.value)} style={{ padding: '4px', border: '1px solid #CCC', width: '280px' }}>
              <option value="National Saving Certificates (VIII Issue)">National Saving Certificates (VIII Issue)</option>
              <option value="National Saving Certificates (IX Issue)">National Saving Certificates (IX Issue)</option>
            </select>
          </div>
          
          <div style={formRowStyle}>
            <div style={labelStyle}>Investment Amount:</div>
            <input type="number" value={investmentAmount || ''} onChange={e => setInvestmentAmount(e.target.value)} style={{ width: '150px', padding: '4px', border: '1px solid #CCC', textAlign: 'center' }} />
          </div>

          <div style={formRowStyle}>
            <div style={labelStyle}>Period of Purchase</div>
            <select value={period} onChange={e => setPeriod(e.target.value)} style={{ padding: '4px', border: '1px solid #CCC', width: '220px' }}>
              {periodsList.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '20px' }}>
            <div>
              {interests.map((int, index) => (
                <div key={index} style={formRowStyle}>
                  <div style={labelStyle}>{index + 1}{index === 0 ? 'st' : index === 1 ? 'nd' : index === 2 ? 'rd' : 'th'} Year Interest:</div>
                  <input type="text" value={int.toFixed(2)} readOnly style={readOnlyStyle} />
                </div>
              ))}
              
              <div style={formRowStyle}>
                <div style={labelStyle}>TOTAL INTEREST:</div>
                <input type="text" value={totalInterest.toFixed(2)} readOnly style={readOnlyStyle} />
              </div>
              
              <div style={formRowStyle}>
                <div style={labelStyle}>MATURITY AMOUNT:</div>
                <input type="text" value={maturityAmount.toFixed(2)} readOnly style={readOnlyStyle} />
              </div>
            </div>
            
            {/* The right column inputs from screenshot (empty visual placeholders for cumulative) */}
            <div>
              {interests.map((int, index) => (
                <div key={`cumulative-${index}`} style={{ marginBottom: '15px' }}>
                  <input type="text" readOnly style={readOnlyStyle} value={(interests.slice(0, index + 1).reduce((a, b) => a + b, 0)).toFixed(2)} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Graph Section */}
        <div style={{ marginTop: '20px' }}>
          <div 
            style={{ 
              backgroundColor: '#FDFDFD', 
              border: '1px solid #CCC', 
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
                    tick={<CustomXAxisTick />} 
                    interval={0}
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
  );
};

export default NscCalculator;
