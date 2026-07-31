import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const HomeLoanCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(0);
  const [loanRate, setLoanRate] = useState(0);
  const [compoundPeriod, setCompoundPeriod] = useState('Annually');
  const [amortizationPeriod, setAmortizationPeriod] = useState(0);
  const [firstPaymentDate, setFirstPaymentDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentFrequency, setPaymentFrequency] = useState('Monthly');
  const [extraPayment, setExtraPayment] = useState(0);

  const [payment, setPayment] = useState(0);
  const [interestRatePerPayment, setInterestRatePerPayment] = useState(0);
  const [totalPayments, setTotalPayments] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [actualNumberOfPayments, setActualNumberOfPayments] = useState(0);
  const [lastPaymentDate, setLastPaymentDate] = useState('');

  useEffect(() => {
    const P = parseFloat(loanAmount) || 0;
    const R = parseFloat(loanRate) || 0;
    const Y = parseFloat(amortizationPeriod) || 0;
    const E = parseFloat(extraPayment) || 0;

    let f = 12; // default monthly
    if (paymentFrequency === 'Monthly') f = 12;
    else if (paymentFrequency === 'Bi-Weekly') f = 26;
    else if (paymentFrequency === 'Weekly') f = 52;
    else if (paymentFrequency === 'Semi-Monthly') f = 24;

    const n = Y * f;
    const r = (R / 100) / f; // Simplified interest per payment
    setInterestRatePerPayment(r * 100); // Display as %

    if (P > 0 && n > 0 && r > 0) {
      const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setPayment(emi);
      
      let bal = P;
      let count = 0;
      let totInt = 0;
      let maxCount = n * 2; // safety
      
      while (bal > 0 && count < maxCount) {
        count++;
        let intForPeriod = bal * r;
        totInt += intForPeriod;
        let principalPaid = (emi + E) - intForPeriod;
        if (principalPaid >= bal) {
          bal = 0;
        } else {
          bal -= principalPaid;
        }
      }
      
      setActualNumberOfPayments(count);
      setTotalPayments(P + totInt);
      setTotalInterest(totInt);
      
      // Calculate last payment date
      if (firstPaymentDate) {
        const d = new Date(firstPaymentDate);
        if (paymentFrequency === 'Monthly') d.setMonth(d.getMonth() + count);
        else if (paymentFrequency === 'Weekly') d.setDate(d.getDate() + count * 7);
        else if (paymentFrequency === 'Bi-Weekly') d.setDate(d.getDate() + count * 14);
        setLastPaymentDate(d.toISOString().split('T')[0]);
      }
      
    } else if (P > 0 && n > 0 && r === 0) {
      const emi = P / n;
      setPayment(emi);
      
      const count = E > 0 ? Math.ceil(P / (emi + E)) : n;
      setActualNumberOfPayments(count);
      setTotalPayments(P);
      setTotalInterest(0);
      
      if (firstPaymentDate) {
        const d = new Date(firstPaymentDate);
        if (paymentFrequency === 'Monthly') d.setMonth(d.getMonth() + count);
        else if (paymentFrequency === 'Weekly') d.setDate(d.getDate() + count * 7);
        else if (paymentFrequency === 'Bi-Weekly') d.setDate(d.getDate() + count * 14);
        setLastPaymentDate(d.toISOString().split('T')[0]);
      }
    } else {
      setPayment(0);
      setTotalPayments(0);
      setTotalInterest(0);
      setActualNumberOfPayments(0);
      setLastPaymentDate('');
    }
  }, [loanAmount, loanRate, compoundPeriod, amortizationPeriod, paymentFrequency, extraPayment, firstPaymentDate]);

  const chartData = [
    { name: 'Instalment Amount', value: payment },
    { name: 'Principal', value: parseFloat(loanAmount) || 0 },
    { name: 'Total Repayment', value: totalPayments },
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
    width: '180px',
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
    marginLeft: '15px'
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
          Home Loan Calculator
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
          <div style={{ flex: '1 1 50%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Top Inputs Section */}
            <div style={{ backgroundColor: '#EFEFEF', border: '1px solid #CCC', padding: '20px', borderRadius: '4px' }}>
              
              <div style={formRowStyle}>
                <div style={labelStyle}>Loan Amount(Rs.):</div>
                <input type="number" value={loanAmount || ''} onChange={e => setLoanAmount(e.target.value)} style={inputStyle} />
                <input type="range" value={loanAmount} onChange={e => setLoanAmount(e.target.value)} max="50000000" style={sliderStyle} />
              </div>

              <div style={formRowStyle}>
                <div style={labelStyle}>Loan Rate(%):</div>
                <div style={{ position: 'relative', width: '100px' }}>
                  <input type="number" value={loanRate || ''} onChange={e => setLoanRate(e.target.value)} style={{...inputStyle, width: '100%', paddingRight: '20px'}} />
                  <span style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', fontSize: '13px' }}>%</span>
                </div>
                <input type="range" value={loanRate} onChange={e => setLoanRate(e.target.value)} max="20" step="0.1" style={sliderStyle} />
              </div>

              <div style={formRowStyle}>
                <div style={labelStyle}>Compound Period</div>
                <select value={compoundPeriod} onChange={e => setCompoundPeriod(e.target.value)} style={{ padding: '4px', border: '1px solid #CCC', width: '120px', fontSize: '13px' }}>
                  <option value="Annually">Annually</option>
                  <option value="Semi-Annually">Semi-Annually</option>
                  <option value="Monthly">Monthly</option>
                </select>
              </div>
              
              <div style={formRowStyle}>
                <div style={labelStyle}>Amortization Period (in years):</div>
                <input type="number" value={amortizationPeriod || ''} onChange={e => setAmortizationPeriod(e.target.value)} style={inputStyle} />
                <input type="range" value={amortizationPeriod} onChange={e => setAmortizationPeriod(e.target.value)} max="30" style={sliderStyle} />
              </div>

              <div style={formRowStyle}>
                <div style={labelStyle}>First Payment Date:</div>
                <input type="date" value={firstPaymentDate} onChange={e => setFirstPaymentDate(e.target.value)} style={{...inputStyle, width: '120px'}} />
              </div>
              
              <div style={formRowStyle}>
                <div style={labelStyle}>Payment Frequency</div>
                <select value={paymentFrequency} onChange={e => setPaymentFrequency(e.target.value)} style={{ padding: '4px', border: '1px solid #CCC', width: '120px', fontSize: '13px' }}>
                  <option value="Monthly">Monthly</option>
                  <option value="Semi-Monthly">Semi-Monthly</option>
                  <option value="Bi-Weekly">Bi-Weekly</option>
                  <option value="Weekly">Weekly</option>
                </select>
              </div>

              <div style={formRowStyle}>
                <div style={labelStyle}>Payment:</div>
                <input type="text" value={payment.toFixed(2)} readOnly style={readOnlyStyle} />
              </div>

              <div style={formRowStyle}>
                <div style={labelStyle}>Extra Payment(Rs.):</div>
                <input type="number" value={extraPayment || ''} onChange={e => setExtraPayment(e.target.value)} style={inputStyle} />
                <input type="range" value={extraPayment} onChange={e => setExtraPayment(e.target.value)} max="500000" style={sliderStyle} />
              </div>

            </div>

            {/* Fully Amortized Section */}
            <div style={{ backgroundColor: '#EFEFEF', border: '1px solid #CCC', padding: '20px', borderRadius: '4px' }}>
              <div style={{ fontSize: '16px', color: '#555', marginBottom: '20px' }}>Fully Amortized</div>
              
              <div style={formRowStyle}>
                <div style={labelStyle}>Interest Rate (per payment):</div>
                <input type="text" value={interestRatePerPayment.toFixed(3) + '%'} readOnly style={readOnlyStyle} />
              </div>
              
              <div style={formRowStyle}>
                <div style={labelStyle}>Total Payments (Rs.):</div>
                <input type="text" value={totalPayments.toFixed(2)} readOnly style={readOnlyStyle} />
              </div>
              
              <div style={formRowStyle}>
                <div style={labelStyle}>Total Interest (Rs.):</div>
                <input type="text" value={totalInterest.toFixed(2)} readOnly style={readOnlyStyle} />
              </div>
              
              <div style={formRowStyle}>
                <div style={labelStyle}>Number of Payments:</div>
                <input type="text" value={actualNumberOfPayments} readOnly style={readOnlyStyle} />
              </div>
              
              <div style={formRowStyle}>
                <div style={labelStyle}>Last Payment Date:</div>
                <input type="text" value={lastPaymentDate} readOnly style={readOnlyStyle} />
              </div>

            </div>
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

export default HomeLoanCalculator;
