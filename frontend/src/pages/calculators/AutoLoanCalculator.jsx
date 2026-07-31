import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const AutoLoanCalculator = () => {
  const [paymentFrequency, setPaymentFrequency] = useState('Monthly');
  const [priceBeforeTax, setPriceBeforeTax] = useState(0);
  const [gst, setGst] = useState(0);
  const [downPayment, setDownPayment] = useState(0);
  const [interestRate, setInterestRate] = useState(0);
  const [numberOfPayments, setNumberOfPayments] = useState(0);

  const [priceAfterTax, setPriceAfterTax] = useState(0);
  const [loanAmount, setLoanAmount] = useState(0);
  const [installmentAmount, setInstallmentAmount] = useState(0);
  const [totalRepayment, setTotalRepayment] = useState(0);

  useEffect(() => {
    const pBeforeTax = parseFloat(priceBeforeTax) || 0;
    const gstRate = parseFloat(gst) || 0;
    const dp = parseFloat(downPayment) || 0;
    const rate = parseFloat(interestRate) || 0;
    const n = parseFloat(numberOfPayments) || 0;

    const pAfterTax = pBeforeTax * (1 + gstRate / 100);
    const loan = Math.max(0, pAfterTax - dp);
    
    setPriceAfterTax(pAfterTax);
    setLoanAmount(loan);

    if (loan > 0 && n > 0 && rate > 0) {
      let r = rate / 100;
      if (paymentFrequency === 'Monthly') r = r / 12;
      else if (paymentFrequency === 'Quarterly') r = r / 4;
      else if (paymentFrequency === 'Yearly') r = r / 1; // Assuming p.a.
      
      const emi = (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setInstallmentAmount(emi);
      setTotalRepayment(emi * n);
    } else if (loan > 0 && n > 0 && rate === 0) {
      setInstallmentAmount(loan / n);
      setTotalRepayment(loan);
    } else {
      setInstallmentAmount(0);
      setTotalRepayment(0);
    }
  }, [priceBeforeTax, gst, downPayment, interestRate, numberOfPayments, paymentFrequency]);

  const chartData = [
    { name: 'Installment Amount', value: installmentAmount },
    { name: 'Principal', value: loanAmount },
    { name: 'Total Repayment', value: totalRepayment },
  ];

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
    width: '240px',
    fontSize: '12px',
    color: '#555',
    paddingRight: '10px',
    textAlign: 'left'
  };

  const inputStyle = {
    width: '100px',
    padding: '4px',
    border: '1px solid #CCC',
    fontSize: '13px',
    textAlign: 'center',
    boxSizing: 'border-box'
  };
  
  const readOnlyStyle = {
    ...inputStyle,
    backgroundColor: '#FFF'
  };

  const sliderStyle = {
    flex: 1,
    marginLeft: '20px'
  };

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#FDFDFD', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
        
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
          Auto Loan Calculator
        </div>

        {/* Main Box - Split Layout */}
        <div style={{ 
          backgroundColor: '#EFEFEF', 
          border: '1px solid #CCC', 
          borderRadius: '4px',
          display: 'flex',
          gap: '20px',
          padding: '40px 20px 20px 20px'
        }}>
          
          {/* Left Side: Inputs */}
          <div style={{ flex: '1 1 50%', backgroundColor: '#EFEFEF', border: '1px solid #CCC', padding: '20px', borderRadius: '4px' }}>
            
            <div style={formRowStyle}>
              <div style={labelStyle}>Payments are made:</div>
              <select value={paymentFrequency} onChange={e => setPaymentFrequency(e.target.value)} style={{ padding: '4px', border: '1px solid #CCC', width: '120px', fontSize: '13px' }}>
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Yearly">Yearly</option>
              </select>
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Total Purchase Price (Before Tax)(Rs.):</div>
              <input type="number" value={priceBeforeTax || ''} onChange={e => setPriceBeforeTax(e.target.value)} style={inputStyle} />
              <input type="range" value={priceBeforeTax} onChange={e => setPriceBeforeTax(e.target.value)} max="10000000" style={sliderStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>GST (%):</div>
              <div style={{ position: 'relative', width: '100px' }}>
                <input type="number" value={gst || ''} onChange={e => setGst(e.target.value)} style={{...inputStyle, width: '100%', paddingRight: '20px'}} />
                <span style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', fontSize: '13px' }}>%</span>
              </div>
              <input type="range" value={gst} onChange={e => setGst(e.target.value)} max="50" style={sliderStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Total Purchase Price (After Tax):</div>
              <input type="text" value={priceAfterTax.toFixed(2)} readOnly style={readOnlyStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Down Payment or Rebates(Rs.):</div>
              <input type="number" value={downPayment || ''} onChange={e => setDownPayment(e.target.value)} style={inputStyle} />
              <input type="range" value={downPayment} onChange={e => setDownPayment(e.target.value)} max="5000000" style={sliderStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Loan Amount:</div>
              <input type="text" value={loanAmount.toFixed(2)} readOnly style={readOnlyStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Interest Rate (p.a.) (%):</div>
              <div style={{ position: 'relative', width: '100px' }}>
                <input type="number" value={interestRate || ''} onChange={e => setInterestRate(e.target.value)} style={{...inputStyle, width: '100%', paddingRight: '20px'}} />
                <span style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', fontSize: '13px' }}>%</span>
              </div>
              <input type="range" value={interestRate} onChange={e => setInterestRate(e.target.value)} max="30" step="0.1" style={sliderStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Number of payments:</div>
              <input type="number" value={numberOfPayments || ''} onChange={e => setNumberOfPayments(e.target.value)} style={inputStyle} />
              <input type="range" value={numberOfPayments} onChange={e => setNumberOfPayments(e.target.value)} max="120" style={sliderStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Auto Payment Installment(Rs.):</div>
              <input type="text" value={installmentAmount.toFixed(2)} readOnly style={readOnlyStyle} />
            </div>
            
            <div style={{ borderTop: '1px solid #CCC', marginTop: '10px' }}></div>
            <div style={{ borderTop: '1px solid #CCC', marginTop: '4px' }}></div>

          </div>

          {/* Right Side: Graph */}
          <div style={{ flex: '1 1 50%', backgroundColor: 'white', border: '1px solid #CCC', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '10px 15px', color: '#666', fontSize: '13px' }}>Graph</div>
            <div style={{ flex: 1, padding: '20px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 40 }}>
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
          </div>

        </div>
      </div>
    </div>
  );
};

export default AutoLoanCalculator;
