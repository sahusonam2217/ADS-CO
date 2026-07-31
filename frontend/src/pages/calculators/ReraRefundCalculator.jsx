import React, { useState, useEffect } from 'react';

const ReraRefundCalculator = () => {
  const [amountPaid, setAmountPaid] = useState('0');

  const [paymentDay, setPaymentDay] = useState('');
  const [paymentMonth, setPaymentMonth] = useState('');
  const [paymentYear, setPaymentYear] = useState('');

  const [stampDuty, setStampDuty] = useState('0');

  const [currentDay, setCurrentDay] = useState('');
  const [currentMonth, setCurrentMonth] = useState('');
  const [currentYear, setCurrentYear] = useState('');

  const [interestRate, setInterestRate] = useState('0');
  const [stampRefundPct, setStampRefundPct] = useState('0');
  const [refundAmount, setRefundAmount] = useState('0.00');

  // Default current date to today on load
  useEffect(() => {
    const today = new Date();
    setCurrentDay(String(today.getDate()).padStart(2, '0'));
    setCurrentMonth(String(today.getMonth() + 1).padStart(2, '0'));
    setCurrentYear(String(today.getFullYear()));
  }, []);

  const handleCalculate = (e) => {
    if (e) e.preventDefault();

    const amtPaidVal = parseFloat(amountPaid) || 0;
    const stampDutyVal = parseFloat(stampDuty) || 0;
    const interestRateVal = parseFloat(interestRate) || 0;
    const stampRefundVal = parseFloat(stampRefundPct) || 0;

    const datePayment = new Date(`${paymentMonth}/${paymentDay}/${paymentYear}`);
    const dateCurrent = new Date(`${currentMonth}/${currentDay}/${currentYear}`);

    if (isNaN(datePayment.getTime()) || isNaN(dateCurrent.getTime())) {
      alert("Please provide a valid Date of Payment and Current Date.");
      return;
    }

    const getDaysDiff = (d1, d2) => {
      const timeDiff = d1.getTime() - d2.getTime();
      return timeDiff / (1000 * 60 * 60 * 24);
    };

    const daysDiff = getDaysDiff(dateCurrent, datePayment);
    let interestRefund = amtPaidVal * (daysDiff / 365) * (interestRateVal / 100);
    if (interestRefund < 0) interestRefund = 0;

    const stampRefund = stampDutyVal * (stampRefundVal / 100);
    const total = interestRefund + amtPaidVal + stampRefund;

    setRefundAmount(total.toFixed(2));
  };

  const handleReset = () => {
    setAmountPaid('0');
    setPaymentDay('');
    setPaymentMonth('');
    setPaymentYear('');
    setStampDuty('0');
    
    const today = new Date();
    setCurrentDay(String(today.getDate()).padStart(2, '0'));
    setCurrentMonth(String(today.getMonth() + 1).padStart(2, '0'));
    setCurrentYear(String(today.getFullYear()));

    setInterestRate('0');
    setStampRefundPct('0');
    setRefundAmount('0.00');
  };

  const formRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '20px',
    alignItems: 'center'
  };

  const labelStyle = {
    flex: 1,
    fontSize: '14px',
    color: 'var(--text-primary)',
    fontWeight: '500',
    paddingRight: '20px',
    lineHeight: '1.5'
  };

  const inputStyle = {
    width: '240px',
    padding: '10px',
    border: '1px solid #CCC',
    borderRadius: '4px',
    fontSize: '14px',
    boxSizing: 'border-box',
    fontWeight: 'bold'
  };

  const dateInputsContainerStyle = {
    display: 'flex',
    gap: '5px',
    width: '240px'
  };

  const dateInputStyle = {
    padding: '10px',
    border: '1px solid #CCC',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: 'bold',
    textAlign: 'center',
    boxSizing: 'border-box'
  };

  const readOnlyStyle = {
    ...inputStyle,
    backgroundColor: '#F8F9FA',
    color: '#0F4C81',
    border: '1px solid #D0D4FC'
  };

  return (
    <div style={{ padding: '60px 20px', backgroundColor: 'var(--bg-alt)', minHeight: '80vh', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ maxWidth: '850px', margin: '0 auto', position: 'relative' }}>
        
        {/* Floating Header */}
        <div style={{ 
          position: 'absolute', 
          top: '-20px', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          backgroundColor: '#0F4C81', 
          color: 'white', 
          padding: '10px 30px', 
          borderRadius: '4px', 
          fontWeight: 'bold', 
          fontSize: '16px',
          zIndex: 1,
          boxShadow: 'var(--shadow-md)'
        }}>
          For Home Buyers (Refund Of Amount)
        </div>

        {/* Main Box */}
        <div style={{ 
          backgroundColor: 'white', 
          border: '1px solid var(--color-border)', 
          borderRadius: '8px', 
          padding: '50px 40px 30px 40px', 
          boxShadow: 'var(--shadow-sm)'
        }}>
          <form onSubmit={handleCalculate}>
            
            {/* Field 1: Amount Paid */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Amount Paid Towards Flat Cost (Excluding Stamp Duty, Registration And Other Taxes)
              </div>
              <input 
                type="number" 
                id="txtamtpaid"
                value={amountPaid} 
                onChange={(e) => setAmountPaid(e.target.value)} 
                style={inputStyle} 
                required
              />
            </div>

            {/* Field 2: Date Of Payment */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Date Of Payment
              </div>
              <div style={dateInputsContainerStyle}>
                <input 
                  type="number" 
                  min="1" 
                  max="31" 
                  placeholder="dd" 
                  id="txtdateofpaymentday"
                  value={paymentDay} 
                  onChange={(e) => setPaymentDay(e.target.value)} 
                  style={{ ...dateInputStyle, width: '60px' }} 
                  required
                />
                <input 
                  type="number" 
                  min="1" 
                  max="12" 
                  placeholder="MM" 
                  id="txtdateofpaymentmonth"
                  value={paymentMonth} 
                  onChange={(e) => setPaymentMonth(e.target.value)} 
                  style={{ ...dateInputStyle, width: '60px' }} 
                  required
                />
                <input 
                  type="number" 
                  min="1990" 
                  max="5000" 
                  placeholder="yyyy" 
                  id="txtdateofpaymentyear"
                  value={paymentYear} 
                  onChange={(e) => setPaymentYear(e.target.value)} 
                  style={{ ...dateInputStyle, width: '110px' }} 
                  required
                />
              </div>
            </div>

            {/* Field 3: Stamp Duty */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Amount Of Stamp Duty
              </div>
              <input 
                type="number" 
                id="txtAccountofstampduty"
                value={stampDuty} 
                onChange={(e) => setStampDuty(e.target.value)} 
                style={inputStyle} 
                required
              />
            </div>

            {/* Field 4: Current Date */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Current Date
              </div>
              <div style={dateInputsContainerStyle}>
                <input 
                  type="number" 
                  min="1" 
                  max="31" 
                  placeholder="dd" 
                  id="txtcurrentdateday"
                  value={currentDay} 
                  onChange={(e) => setCurrentDay(e.target.value)} 
                  style={{ ...dateInputStyle, width: '60px' }} 
                  required
                />
                <input 
                  type="number" 
                  min="1" 
                  max="12" 
                  placeholder="MM" 
                  id="txtcurrentdatemonth"
                  value={currentMonth} 
                  onChange={(e) => setCurrentMonth(e.target.value)} 
                  style={{ ...dateInputStyle, width: '60px' }} 
                  required
                />
                <input 
                  type="number" 
                  min="1990" 
                  max="5000" 
                  placeholder="yyyy" 
                  id="txtcurrentdateyear"
                  value={currentYear} 
                  onChange={(e) => setCurrentYear(e.target.value)} 
                  style={{ ...dateInputStyle, width: '110px' }} 
                  required
                />
              </div>
            </div>

            {/* Field 5: Interest Rate */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                % of Interest Rate For Refund Of Paid Amount Towards Flat Cost
              </div>
              <div style={{ display: 'flex', alignItems: 'center', width: '240px' }}>
                <input 
                  type="number" 
                  step="0.01"
                  id="txtintrestrate"
                  value={interestRate} 
                  onChange={(e) => setInterestRate(e.target.value)} 
                  style={{ ...inputStyle, width: '210px' }} 
                  required
                />
                <span style={{ marginLeft: '10px', fontWeight: 'bold', fontSize: '16px' }}>%</span>
              </div>
            </div>

            {/* Field 6: Refund Stamp Duty % */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                % Refund Of Stamp Duty (As Per Your State, If Applicable)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', width: '240px' }}>
                <input 
                  type="number" 
                  step="0.01"
                  id="txtrefundstamp"
                  value={stampRefundPct} 
                  onChange={(e) => setStampRefundPct(e.target.value)} 
                  style={{ ...inputStyle, width: '210px' }} 
                  required
                />
                <span style={{ marginLeft: '10px', fontWeight: 'bold', fontSize: '16px' }}>%</span>
              </div>
            </div>

            {/* Field 7: Output */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                REFUND AMOUNT (IN RS.)
              </div>
              <input 
                type="text" 
                id="txtRefund"
                value={refundAmount} 
                readOnly 
                style={readOnlyStyle} 
              />
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '30px' }}>
              <button 
                type="submit" 
                id="btncal"
                style={{ 
                  padding: '10px 30px', 
                  backgroundColor: '#0F4C81', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px', 
                  cursor: 'pointer', 
                  fontSize: '15px',
                  fontWeight: 'bold',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              >
                Calculate
              </button>
              <button 
                type="button" 
                onClick={handleReset}
                style={{ 
                  padding: '10px 30px', 
                  backgroundColor: 'white', 
                  color: '#0F4C81', 
                  border: '1px solid #0F4C81', 
                  borderRadius: '4px', 
                  cursor: 'pointer', 
                  fontSize: '15px',
                  fontWeight: 'bold'
                }}
              >
                Reset
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default ReraRefundCalculator;
