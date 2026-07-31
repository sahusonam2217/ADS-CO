import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const GetNoOfInstallmentsCalculator = () => {
  const [instalmentType, setInstalmentType] = useState('Monthly Interest');
  const [loanAmount, setLoanAmount] = useState(0);
  const [instalmentAmount, setInstalmentAmount] = useState(0);
  const [interestRate, setInterestRate] = useState(0);

  const [noOfInstalments, setNoOfInstalments] = useState(0);
  const [totalRepayment, setTotalRepayment] = useState(0);
  
  const [showGraph, setShowGraph] = useState(true);

  useEffect(() => {
    const P = parseFloat(loanAmount) || 0;
    const EMI = parseFloat(instalmentAmount) || 0;
    const R = parseFloat(interestRate) || 0;

    let f = 12; // default Monthly
    if (instalmentType === 'Monthly Interest') f = 12;
    else if (instalmentType === 'Quarterly Interest') f = 4;
    else if (instalmentType === 'Yearly Interest') f = 1;

    const r = (R / 100) / f; // Interest per period

    if (P > 0 && EMI > 0) {
      if (r > 0) {
        if (EMI <= P * r) {
          // EMI is too low to cover even the interest, infinite installments
          setNoOfInstalments(0);
          setTotalRepayment(0);
        } else {
          // n = log(EMI / (EMI - P*r)) / log(1+r)
          const n = Math.log(EMI / (EMI - P * r)) / Math.log(1 + r);
          const roundedN = Math.ceil(n); // Usually rounds up to nearest integer month
          setNoOfInstalments(roundedN);
          setTotalRepayment(roundedN * EMI);
        }
      } else {
        // Zero interest
        const n = Math.ceil(P / EMI);
        setNoOfInstalments(n);
        setTotalRepayment(P);
      }
    } else {
      setNoOfInstalments(0);
      setTotalRepayment(0);
    }
  }, [loanAmount, instalmentAmount, interestRate, instalmentType]);

  const chartData = [
    { name: 'Instalment Amount', value: parseFloat(instalmentAmount) || 0 },
    { name: 'Principal', value: parseFloat(loanAmount) || 0 },
    { name: 'Total Repayment', value: totalRepayment },
  ];

  const formRowStyle = {
    display: 'flex',
    justifyContent: 'flex-start',
    marginBottom: '15px',
    alignItems: 'center',
    width: '100%'
  };

  const labelStyle = {
    width: '200px',
    fontSize: '13px',
    color: '#000',
    paddingRight: '10px',
    textAlign: 'right',
    fontWeight: 'normal'
  };

  const inputStyle = {
    width: '120px',
    padding: '4px',
    border: '1px solid #CCC',
    fontSize: '13px',
    textAlign: 'center',
    boxSizing: 'border-box'
  };

  const sliderStyle = {
    flex: 1,
    marginLeft: '30px'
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
          Get Number of Installments
        </div>

        {/* Main Box */}
        <div style={{ 
          backgroundColor: '#EFEFEF', 
          border: '1px solid #CCC', 
          borderRadius: '4px', 
          paddingTop: '50px'
        }}>
          
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '40px', color: '#000', textAlign: 'center' }}>
            No. Of Installment: {noOfInstalments > 0 ? noOfInstalments : (noOfInstalments === 0 ? 0 : 'Invalid EMI')}
          </h3>

          <div style={{ padding: '0 30px' }}>
            
            <div style={formRowStyle}>
              <div style={labelStyle}>Select Installment Type:</div>
              <select value={instalmentType} onChange={e => setInstalmentType(e.target.value)} style={{ padding: '4px', border: '1px solid #CCC', width: '150px' }}>
                <option value="Monthly Interest">Monthly Interest</option>
                <option value="Quarterly Interest">Quarterly Interest</option>
                <option value="Yearly Interest">Yearly Interest</option>
              </select>
            </div>

            <div style={{ borderTop: '1px solid #CCC', margin: '20px 0' }}></div>
            
            <div style={formRowStyle}>
              <div style={labelStyle}>Loan Amount:</div>
              <input type="number" value={loanAmount || ''} onChange={e => setLoanAmount(e.target.value)} style={inputStyle} />
              <input type="range" value={loanAmount} onChange={e => setLoanAmount(e.target.value)} max="10000000" style={sliderStyle} />
            </div>

            <div style={{ borderTop: '1px solid #CCC', margin: '20px 0' }}></div>
            
            <div style={formRowStyle}>
              <div style={labelStyle}>Installment Amount(Rs.):</div>
              <input type="number" value={instalmentAmount || ''} onChange={e => setInstalmentAmount(e.target.value)} style={inputStyle} />
              <input type="range" value={instalmentAmount} onChange={e => setInstalmentAmount(e.target.value)} max="1000000" style={sliderStyle} />
            </div>

            <div style={{ borderTop: '1px solid #CCC', margin: '20px 0' }}></div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Interest Rate (P.A.):</div>
              <div style={{ position: 'relative', width: '120px' }}>
                <input type="number" value={interestRate || ''} onChange={e => setInterestRate(e.target.value)} style={{...inputStyle, width: '100%', paddingRight: '20px'}} />
                <span style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', fontSize: '13px' }}>%</span>
              </div>
              <input type="range" value={interestRate} onChange={e => setInterestRate(e.target.value)} max="30" step="0.1" style={sliderStyle} />
            </div>
            
            <div style={{ borderTop: '1px solid #CCC', margin: '20px 0' }}></div>

          </div>

          {/* Graph Section */}
          <div style={{ marginTop: '20px' }}>
            <div 
              style={{ 
                backgroundColor: '#F7F7F7', 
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

export default GetNoOfInstallmentsCalculator;
