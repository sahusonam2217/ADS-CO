import React, { useState } from 'react';

const ReraDeveloperCalculator = () => {
  const [estimatedCost, setEstimatedCost] = useState('0');
  const [costIncurred, setCostIncurred] = useState('0');
  const [amountWithdrawn, setAmountWithdrawn] = useState('0');
  const [grossAmount, setGrossAmount] = useState('0');
  const [netAmount, setNetAmount] = useState('0');

  const handleCalculate = (e) => {
    if (e) e.preventDefault();
    
    const est = parseFloat(estimatedCost) || 0;
    const incurred = parseFloat(costIncurred) || 0;
    const withdrawn = parseFloat(amountWithdrawn) || 0;

    let gross = 0;
    if (incurred > est * 0.70) {
      gross = est * 0.70;
    } else {
      gross = incurred;
    }

    const net = gross - withdrawn;

    setGrossAmount(gross.toFixed(2));
    setNetAmount(net.toFixed(2));
  };

  const handleReset = () => {
    setEstimatedCost('0');
    setCostIncurred('0');
    setAmountWithdrawn('0');
    setGrossAmount('0');
    setNetAmount('0');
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
          Developers Calculator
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
            
            {/* Field 1 */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Total Estimated Cost Of Real Estate Project (Only includes the ASR value of the Land and not the actual Purchase Cost of the Land)
              </div>
              <input 
                type="number" 
                id="totestimated"
                value={estimatedCost} 
                onChange={(e) => setEstimatedCost(e.target.value)} 
                style={inputStyle} 
                required
              />
            </div>

            {/* Field 2 */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Total Cost Incurred As On Date For The Project (Excluding Marketing, Advertising And Brokerage Expenses)
              </div>
              <input 
                type="number" 
                id="totcostincurred"
                value={costIncurred} 
                onChange={(e) => setCostIncurred(e.target.value)} 
                style={inputStyle} 
                required
              />
            </div>

            {/* Field 3 */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Gross Amount That Can Be Withdrawn From RERA A/C (70%)
              </div>
              <input 
                type="text" 
                id="totgrossamt"
                value={grossAmount} 
                readOnly 
                style={readOnlyStyle} 
              />
            </div>

            {/* Field 4 */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Amount Withdrawn Till Date For The Project
              </div>
              <input 
                type="number" 
                id="totamtwith"
                value={amountWithdrawn} 
                onChange={(e) => setAmountWithdrawn(e.target.value)} 
                style={inputStyle} 
                required
              />
            </div>

            {/* Field 5 */}
            <div style={formRowStyle}>
              <div style={labelStyle}>
                Net Amount That Can Be Withdrawn From The Project
              </div>
              <input 
                type="text" 
                id="totnetamt"
                value={netAmount} 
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

export default ReraDeveloperCalculator;
