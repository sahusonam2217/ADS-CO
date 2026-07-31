import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TaxCalculator = () => {
  // Top fields
  const [assesseeName, setAssesseeName] = useState('0');
  const [financialYear, setFinancialYear] = useState('2026-2027');
  const [status, setStatus] = useState('Individual');
  const [gender, setGender] = useState('Male');
  const [seniorCitizen, setSeniorCitizen] = useState('Not Senior Citizen');
  const [regime, setRegime] = useState('old');

  // Income fields
  const [salary, setSalary] = useState('');
  const [houseProperty, setHouseProperty] = useState('');
  const [businessIncome, setBusinessIncome] = useState('');
  
  // Capital Gains
  const [cgShortStt, setCgShortStt] = useState('0');
  const [cgShortOthers1, setCgShortOthers1] = useState('0');
  const [cgShortOthers2, setCgShortOthers2] = useState('0');
  
  const [cgLong125, setCgLong125] = useState('0');
  const [cgLong20_1, setCgLong20_1] = useState('0');
  const [cgLong20_2, setCgLong20_2] = useState('0');

  // Other Sources
  const [otherIncomeNormal, setOtherIncomeNormal] = useState('0');
  const [agriIncome, setAgriIncome] = useState('0');
  const [lotteryIncome, setLotteryIncome] = useState('0');

  // Deductions
  const [ded80C, setDed80C] = useState('0');
  const [ded80D, setDed80D] = useState('0');
  const [ded80TTA, setDed80TTA] = useState('0');
  const [dedOtherOld, setDedOtherOld] = useState('0');
  const [dedOtherNew, setDedOtherNew] = useState('0');

  // Tax Paid
  const [tds, setTds] = useState('0');
  const [advanceTax, setAdvanceTax] = useState('0');
  const [selfAssessment, setSelfAssessment] = useState('0');

  const [totalTaxPaid, setTotalTaxPaid] = useState('0');

  const navigate = useNavigate();

  const handleCalculate = () => {
    const t = (parseFloat(tds) || 0) + (parseFloat(advanceTax) || 0) + (parseFloat(selfAssessment) || 0);
    setTotalTaxPaid(t.toString());
    alert("Calculations complete! Total Tax Paid updated at the bottom of the statement.");
  };

  const inputStyle = { width: '100%', padding: '4px', border: '1px solid #CCC', textAlign: 'right', fontSize: '13px' };
  const labelColStyle = { padding: '8px 12px', fontSize: '13px', fontWeight: 'bold', color: '#333' };
  const valColStyle = { padding: '4px', width: '200px' };
  const sectionHeaderStyle = { padding: '6px 12px', fontSize: '14px', fontWeight: 'bold', backgroundColor: '#E0E0E0', color: '#000' };

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#FDFDFD', paddingBottom: '40px' }}>
      
      {/* Title */}
      <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#FDFDFD', borderBottom: '1px solid #E0E0E0' }}>
        <h2 style={{ margin: 0, fontSize: '20px', color: '#333' }}>Income Tax Calculator</h2>
      </div>

      {/* Top Controls Header */}
      <div style={{ backgroundColor: '#EAEAEA', padding: '10px 20px' }}>
        
        {/* Row 1 */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '10px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
            <span style={{ fontSize: '13px', fontWeight: 'bold', minWidth: '130px' }}>Assessee Name</span>
            <input type="text" value={assesseeName} onChange={e => setAssesseeName(e.target.value)} style={{ padding: '4px', flex: 1, border: '1px solid #CCC' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
            <span style={{ fontSize: '13px', fontWeight: 'bold', minWidth: '100px', textAlign: 'right' }}>Financial Year</span>
            <select value={financialYear} onChange={e => setFinancialYear(e.target.value)} style={{ padding: '4px', flex: 1, border: '1px solid #CCC' }}>
              <option value="2026-2027">2026-2027</option>
            </select>
          </div>
        </div>

        {/* Row 2 */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '10px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
            <span style={{ fontSize: '13px', fontWeight: 'bold', minWidth: '130px' }}>Status of Tax Payer</span>
            <select value={status} onChange={e => setStatus(e.target.value)} style={{ padding: '4px', flex: 1, border: '1px solid #CCC' }}>
              <option value="Individual">Individual</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
            <span style={{ fontSize: '13px', fontWeight: 'bold', minWidth: '100px', textAlign: 'right' }}>Gender</span>
            <select value={gender} onChange={e => setGender(e.target.value)} style={{ padding: '4px', flex: 1, border: '1px solid #CCC' }}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
            <span style={{ fontSize: '13px', fontWeight: 'bold', minWidth: '100px', textAlign: 'right' }}>Senior Citizen</span>
            <select value={seniorCitizen} onChange={e => setSeniorCitizen(e.target.value)} style={{ padding: '4px', flex: 1, border: '1px solid #CCC' }}>
              <option value="Not Senior Citizen">Not Senior Citizen</option>
              <option value="Senior Citizen">Senior Citizen</option>
              <option value="Super Senior Citizen">Super Senior Citizen</option>
            </select>
          </div>
        </div>

        {/* Row 3 */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', backgroundColor: '#DFDFDF', padding: '8px', margin: '0 auto', width: 'fit-content' }}>
          <span style={{ fontSize: '13px', fontWeight: 'bold' }}>Slab Rate Calculation As Per:</span>
          <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Old Regime: <input type="radio" name="reg" value="old" checked={regime === 'old'} onChange={() => setRegime('old')} />
          </label>
          <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', marginLeft: '10px' }}>
            New Regime: <input type="radio" name="reg" value="new" checked={regime === 'new'} onChange={() => setRegime('new')} />
          </label>
        </div>

      </div>

      <div style={{ textAlign: 'center', padding: '10px', fontSize: '14px', fontWeight: 'bold', borderBottom: '1px solid #E0E0E0' }}>
        Statement of Income and Tax
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#F4F4F4' }}>
        <tbody>
          {/* INCOME SECTION */}
          <tr>
            <td colSpan="3" style={sectionHeaderStyle}>Income:</td>
            <td style={{ ...sectionHeaderStyle, textAlign: 'right' }}>Rs.</td>
          </tr>
          <tr>
            <td colSpan="3" style={labelColStyle}>Salary (Enter taxable salary after standard deduction of Rs.50000)</td>
            <td style={valColStyle}><input type="text" value={salary} onChange={e => setSalary(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr style={{ backgroundColor: '#EAEAEA' }}>
            <td colSpan="3" style={labelColStyle}>Income from House Property (Enter Income after Standard Deduction Of 30% as per Sec.24(a))</td>
            <td style={valColStyle}><input type="text" value={houseProperty} onChange={e => setHouseProperty(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr>
            <td colSpan="3" style={labelColStyle}>Business Income</td>
            <td style={valColStyle}><input type="text" value={businessIncome} onChange={e => setBusinessIncome(e.target.value)} style={inputStyle} /></td>
          </tr>

          {/* CAPITAL GAINS */}
          <tr style={{ backgroundColor: '#EAEAEA' }}>
            <td style={labelColStyle}>Capital gains</td>
            <td style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'center' }}>STT @20%</td>
            <td style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'center' }}>Others</td>
            <td></td>
          </tr>
          <tr>
            <td style={{ ...labelColStyle, paddingLeft: '30px' }}>(a) Short term</td>
            <td style={{ padding: '4px', width: '100px' }}><input type="text" value={cgShortStt} onChange={e => setCgShortStt(e.target.value)} style={inputStyle} /></td>
            <td style={{ padding: '4px', width: '100px' }}><input type="text" value={cgShortOthers1} onChange={e => setCgShortOthers1(e.target.value)} style={inputStyle} /></td>
            <td style={valColStyle}><input type="text" value={cgShortOthers2} onChange={e => setCgShortOthers2(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr style={{ backgroundColor: '#EAEAEA' }}>
            <td></td>
            <td style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'center' }}>@12.5%</td>
            <td style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'center' }}>@20%</td>
            <td></td>
          </tr>
          <tr>
            <td style={{ ...labelColStyle, paddingLeft: '30px' }}>(b) Long term</td>
            <td style={{ padding: '4px' }}><input type="text" value={cgLong125} onChange={e => setCgLong125(e.target.value)} style={inputStyle} /></td>
            <td style={{ padding: '4px' }}><input type="text" value={cgLong20_1} onChange={e => setCgLong20_1(e.target.value)} style={inputStyle} /></td>
            <td style={valColStyle}><input type="text" value={cgLong20_2} onChange={e => setCgLong20_2(e.target.value)} style={inputStyle} /></td>
          </tr>

          {/* INCOME FROM OTHER SOURCES */}
          <tr style={{ backgroundColor: '#EAEAEA' }}>
            <td colSpan="4" style={labelColStyle}>Income from other sources</td>
          </tr>
          <tr>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>(a) Incomes(including interest,Dividend etc.)</td>
            <td style={valColStyle}><input type="text" value={otherIncomeNormal} onChange={e => setOtherIncomeNormal(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr style={{ backgroundColor: '#EAEAEA' }}>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>(b) Agriculture Income</td>
            <td style={valColStyle}><input type="text" value={agriIncome} onChange={e => setAgriIncome(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>(c) Winning from lotteries 30%</td>
            <td style={valColStyle}><input type="text" value={lotteryIncome} onChange={e => setLotteryIncome(e.target.value)} style={inputStyle} /></td>
          </tr>

          {/* DEDUCTIONS */}
          <tr>
            <td colSpan="4" style={sectionHeaderStyle}>Deduction under chapter VIA:</td>
          </tr>
          <tr>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>Deduction u/s 80C,80CCC,80CCD</td>
            <td style={valColStyle}><input type="text" value={ded80C} onChange={e => setDed80C(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr style={{ backgroundColor: '#EAEAEA' }}>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>Deduction u/s 80 D (Mediclaim)</td>
            <td style={valColStyle}><input type="text" value={ded80D} onChange={e => setDed80D(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>Deduction u/s 80TTA</td>
            <td style={valColStyle}><input type="text" value={ded80TTA} onChange={e => setDed80TTA(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr style={{ backgroundColor: '#EAEAEA' }}>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>Other deduction(Old Regime)</td>
            <td style={valColStyle}><input type="text" value={dedOtherOld} onChange={e => setDedOtherOld(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>Other deduction(New regime)</td>
            <td style={valColStyle}><input type="text" value={dedOtherNew} onChange={e => setDedOtherNew(e.target.value)} style={inputStyle} /></td>
          </tr>

          {/* DETAIL OF TAX PAID */}
          <tr>
            <td colSpan="4" style={sectionHeaderStyle}>Detail of Tax Paid:</td>
          </tr>
          <tr style={{ backgroundColor: '#EAEAEA' }}>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>Tax Deducted at Source</td>
            <td style={valColStyle}><input type="text" value={tds} onChange={e => setTds(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>Advance tax paid</td>
            <td style={valColStyle}><input type="text" value={advanceTax} onChange={e => setAdvanceTax(e.target.value)} style={inputStyle} /></td>
          </tr>
          <tr style={{ backgroundColor: '#EAEAEA' }}>
            <td colSpan="3" style={{ ...labelColStyle, paddingLeft: '30px' }}>Self assessment tax paid</td>
            <td style={valColStyle}><input type="text" value={selfAssessment} onChange={e => setSelfAssessment(e.target.value)} style={inputStyle} /></td>
          </tr>
          
          {/* TOTAL TAX PAID */}
          <tr>
            <td colSpan="3" style={{ ...labelColStyle, textAlign: 'right' }}>Total Taxpaid</td>
            <td style={valColStyle}><input type="text" readOnly value={totalTaxPaid} style={{ ...inputStyle, backgroundColor: '#EEE' }} /></td>
          </tr>
        </tbody>
      </table>

      {/* Buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', gap: '8px', position: 'relative' }}>
        <button onClick={handleCalculate} style={{ padding: '6px 16px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', border: '1px solid #CCC', backgroundColor: '#F8F8F8' }}>Calculate</button>
        <button onClick={() => navigate(-1)} style={{ padding: '6px 16px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', border: '1px solid #CCC', backgroundColor: '#F8F8F8' }}>Back</button>
        <button onClick={() => window.print()} style={{ padding: '6px 16px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', border: '1px solid #CCC', backgroundColor: '#F8F8F8' }}>Print</button>
        
        <button onClick={() => navigate('/knowledge-bank/calculators/hra')} style={{ position: 'absolute', right: '20px', backgroundColor: 'var(--brand-navy)', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          HRA Calculator
        </button>
      </div>

    </div>
  );
};

export default TaxCalculator;
