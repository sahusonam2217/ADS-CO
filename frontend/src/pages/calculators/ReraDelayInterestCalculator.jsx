import React, { useState, useEffect } from 'react';

const ReraDelayInterestCalculator = () => {
  const [completionDay, setCompletionDay] = useState('');
  const [completionMonth, setCompletionMonth] = useState('');
  const [completionYear, setCompletionYear] = useState('');

  const [amountTillDate, setAmountTillDate] = useState('0');
  const [amountAfterDate, setAmountAfterDate] = useState('0');

  const [paymentDay, setPaymentDay] = useState('');
  const [paymentMonth, setPaymentMonth] = useState('');
  const [paymentYear, setPaymentYear] = useState('');

  const [currentDay, setCurrentDay] = useState('');
  const [currentMonth, setCurrentMonth] = useState('');
  const [currentYear, setCurrentYear] = useState('');

  const [mclrRate, setMclrRate] = useState('0');
  const [delayInterest, setDelayInterest] = useState('0.00');

  // Default current date to today on load
  useEffect(() => {
    const today = new Date();
    setCurrentDay(String(today.getDate()).padStart(2, '0'));
    setCurrentMonth(String(today.getMonth() + 1).padStart(2, '0'));
    setCurrentYear(String(today.getFullYear()));
  }, []);

  const handleCalculate = (e) => {
    if (e) e.preventDefault();

    const amtTill = parseFloat(amountTillDate) || 0;
    const amtAfter = parseFloat(amountAfterDate) || 0;
    const mclr = parseFloat(mclrRate) || 0;

    const dateCompletion = new Date(`${completionMonth}/${completionDay}/${completionYear}`);
    const dateAboveAmt = new Date(`${paymentMonth}/${paymentDay}/${paymentYear}`);
    const dateCurrent = new Date(`${currentMonth}/${currentDay}/${currentYear}`);

    if (isNaN(dateCompletion.getTime()) || isNaN(dateCurrent.getTime())) {
      alert("Please provide a valid Completion Date and Current Date.");
      return;
    }

    const getDaysDiff = (d1, d2) => {
      const timeDiff = d1.getTime() - d2.getTime();
      return timeDiff / (1000 * 60 * 60 * 24);
    };

    const diff1 = getDaysDiff(dateCurrent, dateCompletion);
    
    let interest1 = amtTill * (diff1 / 365) * (mclr / 100);
    if (interest1 < 0) interest1 = 0;

    let interest2 = 0;
    if (amtAfter > 0 && !isNaN(dateAboveAmt.getTime())) {
      const diff2 = getDaysDiff(dateCurrent, dateAboveAmt);
      interest2 = amtAfter * (diff2 / 365) * (mclr / 100);
      if (interest2 < 0) interest2 = 0;
    }

    const total = interest1 + interest2;
    setDelayInterest(total.toFixed(2));
  };

  const handleReset = () => {
    setCompletionDay('');
    setCompletionMonth('');
    setCompletionYear('');
    setAmountTillDate('0');
    setAmountAfterDate('0');
    setPaymentDay('');
    setPaymentMonth('');
    setPaymentYear('');
    
    const today = new Date();
    setCurrentDay(String(today.getDate()).padStart(2, '0'));
    setCurrentMonth(String(today.getMonth() + 1).padStart(2, '0'));
    setCurrentYear(String(today.getFullYear()));

    setMclrRate('0');
    setDelayInterest('0.00');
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
          For Home Buyers (Delay Interest)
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
            
            {/* Field 1: Completion Date */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Date Of Completion As Mentioned In Agreement For Sale
              </div>
              <div style={dateInputsContainerStyle}>
                <input 
                  type="number" 
                  min="1" 
                  max="31" 
                  placeholder="dd" 
                  id="txtdatecompletionday"
                  value={completionDay} 
                  onChange={(e) => setCompletionDay(e.target.value)} 
                  style={{ ...dateInputStyle, width: '60px' }} 
                  required
                />
                <input 
                  type="number" 
                  min="1" 
                  max="12" 
                  placeholder="MM" 
                  id="txtdatecompletionmonth"
                  value={completionMonth} 
                  onChange={(e) => setCompletionMonth(e.target.value)} 
                  style={{ ...dateInputStyle, width: '60px' }} 
                  required
                />
                <input 
                  type="number" 
                  min="1990" 
                  max="5000" 
                  placeholder="yyyy" 
                  id="txtdatecompletionyear"
                  value={completionYear} 
                  onChange={(e) => setCompletionYear(e.target.value)} 
                  style={{ ...dateInputStyle, width: '110px' }} 
                  required
                />
              </div>
            </div>

            {/* Field 2: Amount till completion */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Amount to be Paid Towards The Flat Cost Till The Date Of Completion As Mentioned In The Agreement For Sale (Excluding Stamp Duty, Registration And Other Taxes)
              </div>
              <input 
                type="number" 
                id="txtAmounttilldate"
                value={amountTillDate} 
                onChange={(e) => setAmountTillDate(e.target.value)} 
                style={inputStyle} 
                required
              />
            </div>

            {/* Field 3: Amount after completion */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Any Amount to be Paid After The Date Of Completion Of The Project As Per Agreement For Sale (Excluding Stamp Duty, Registration And Other Taxes)
              </div>
              <input 
                type="number" 
                id="txtAmountafterdate"
                value={amountAfterDate} 
                onChange={(e) => setAmountAfterDate(e.target.value)} 
                style={inputStyle} 
              />
            </div>

            {/* Field 4: Payment Date for above amount */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Date On Which The Above Amount Is Paid
              </div>
              <div style={dateInputsContainerStyle}>
                <input 
                  type="number" 
                  min="1" 
                  max="31" 
                  placeholder="dd" 
                  id="txtAboveamtdateday"
                  value={paymentDay} 
                  onChange={(e) => setPaymentDay(e.target.value)} 
                  style={{ ...dateInputStyle, width: '60px' }} 
                  required={parseFloat(amountAfterDate) > 0}
                />
                <input 
                  type="number" 
                  min="1" 
                  max="12" 
                  placeholder="MM" 
                  id="txtAboveamtdatemonth"
                  value={paymentMonth} 
                  onChange={(e) => setPaymentMonth(e.target.value)} 
                  style={{ ...dateInputStyle, width: '60px' }} 
                  required={parseFloat(amountAfterDate) > 0}
                />
                <input 
                  type="number" 
                  min="1990" 
                  max="5000" 
                  placeholder="yyyy" 
                  id="txtAboveamtdateyear"
                  value={paymentYear} 
                  onChange={(e) => setPaymentYear(e.target.value)} 
                  style={{ ...dateInputStyle, width: '110px' }} 
                  required={parseFloat(amountAfterDate) > 0}
                />
              </div>
            </div>

            {/* Field 5: Current Date */}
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

            {/* Field 6: MCLR Rate */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                MCLR Rate (Please fill this as per your bank)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', width: '240px' }}>
                <input 
                  type="number" 
                  step="0.01"
                  id="txtmclrrate"
                  value={mclrRate} 
                  onChange={(e) => setMclrRate(e.target.value)} 
                  style={{ ...inputStyle, width: '210px' }} 
                  required
                />
                <span style={{ marginLeft: '10px', fontWeight: 'bold', fontSize: '16px' }}>%</span>
              </div>
            </div>

            {/* Field 7: Delay Interest Output */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                DELAY INTEREST WORKING (IN RS.)
              </div>
              <input 
                type="text" 
                id="txtdelayintrest"
                value={delayInterest} 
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

export default ReraDelayInterestCalculator;
