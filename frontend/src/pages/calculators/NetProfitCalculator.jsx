import React, { useState } from 'react';

const CalculateNetProfit = () => {
  const [fields, setFields] = useState({
    f1: '',
    f2: '',
    f3: '',
    f4: '',
    f5: '',
    f6: '',
    f7: '',
    f8: '',
    f9: '',
    f10: '',
    f11: '',
    f12: '',
    f13: '',
    f14: '',
    f15: '',
    f16: '',
    f17: '',
    f18: '',
  });

  const [netProfit, setNetProfit] = useState('');

  const handleChange = (e) => {
    setFields({
      ...fields,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Parse all fields to floats
    const v = Object.keys(fields).reduce((acc, key) => {
      acc[key] = parseFloat(fields[key]) || 0;
      return acc;
    }, {});

    // Net Profit Before Tax (Base)
    const base = v.f1;

    // Add back these expenses/provisions
    const addBacks = v.f2 + v.f3 + v.f4 + v.f5 + v.f6 + v.f7 + v.f8 + v.f9 + v.f10 + v.f11 + v.f12 + v.f13;

    // Deduct these incomes/capital receipts
    const deductions = v.f14 + v.f15 + v.f16 + v.f17 + v.f18;

    const calculatedNetProfit = base + addBacks - deductions;
    setNetProfit(calculatedNetProfit.toString());
    alert("Net Profit calculated successfully! The result is updated at the bottom of the form.");
  };

  const formRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
    alignItems: 'flex-start'
  };

  const labelStyle = {
    flex: 1,
    fontSize: '12px',
    color: '#000',
    paddingRight: '20px',
    lineHeight: '1.4'
  };

  const inputStyle = {
    width: '180px',
    padding: '4px',
    border: '1px solid #CCC',
    fontSize: '12px',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#FDFDFD', minHeight: '80vh', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
        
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
          Calculate Net Profit
        </div>

        {/* Main Box */}
        <div style={{ 
          backgroundColor: '#EFEFEF', 
          border: '1px solid #CCC', 
          borderRadius: '4px', 
          padding: '40px 30px', 
          paddingTop: '50px'
        }}>
          <form onSubmit={handleSubmit}>
            
            <div style={formRowStyle}>
              <div style={labelStyle}>Net Profit before Tax:</div>
              <input type="number" name="f1" value={fields.f1} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Loss On Sale of Fixed Assets/ Undertaking (Net):</div>
              <input type="number" name="f2" value={fields.f2} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Provision for Doubtful Debts:</div>
              <input type="number" name="f3" value={fields.f3} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Charity & Donations:</div>
              <input type="number" name="f4" value={fields.f4} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Misc Expenses:</div>
              <input type="number" name="f5" value={fields.f5} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Fixed Assets Written Off:</div>
              <input type="number" name="f6" value={fields.f6} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Amortization of Lease Hold Land Premium:</div>
              <input type="number" name="f7" value={fields.f7} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>News Print Claim Written-off:</div>
              <input type="number" name="f8" value={fields.f8} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Amalgamation Expenses Written Off:</div>
              <input type="number" name="f9" value={fields.f9} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Discount on Commercial Papers:</div>
              <input type="number" name="f10" value={fields.f10} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Any change in carrying amount of an asset or of a liability recognised in equity reserves including surplus in profit and loss account on measurement of the asset or the liability at fair value:</div>
              <input type="number" name="f11" value={fields.f11} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Any compensation, damages or payments made voluntarily, that is to say, otherwise than compensation or damages to be paid in virtue of any legal liability including a liability arising from a breach of contract:</div>
              <input type="number" name="f12" value={fields.f12} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Any other expenses, which has been deducted from the profits:</div>
              <input type="number" name="f13" value={fields.f13} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Profit by way of premium on issue of shares:</div>
              <input type="number" name="f14" value={fields.f14} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Profit on sale of forefited shares:</div>
              <input type="number" name="f15" value={fields.f15} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Profit of capital nature including profit from sale of undertaking:</div>
              <input type="number" name="f16" value={fields.f16} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Profit from sale of immovable property /fixed assets of capital nature:</div>
              <input type="number" name="f17" value={fields.f17} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <div style={labelStyle}>Any change in carrying amount of an asset or of a liability recognised in equity reserves including surplus in profit and loss account on measurement of the asset or the liability at fair value:</div>
              <input type="number" name="f18" value={fields.f18} onChange={handleChange} style={inputStyle} />
            </div>

            <div style={{ ...formRowStyle, marginTop: '10px' }}>
              <div style={{ ...labelStyle, fontSize: '18px', color: '#000' }}>Net Profit:</div>
              <input type="text" readOnly value={netProfit} style={inputStyle} />
            </div>

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <button type="submit" style={{ padding: '8px 24px', backgroundColor: '#0F4C81', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}>
                Submit
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default CalculateNetProfit;
