import React, { useState, useMemo } from 'react';

// Comprehensive TDS Section database for FY 2026-27
const TDS_SECTIONS = [
  {
    id: '194A_BANK',
    label: 'Interest - Banks / PO / Co-op (Sec 194A / 393(1))',
    description: 'Interest - Banks / PO / Co-op (Sec 194A / 393(1))',
    detail: 'Standard ceiling is ₹50,000. Scales straight to ₹1,00,000 for Senior Citizens.',
    baseRate: 10,
    threshold: 50000,
    seniorThreshold: 100000,
    section: '194A',
  },
  {
    id: '194A_OTHER',
    label: 'Interest other than from Banks (Sec 194A)',
    description: 'Interest other than from Banks / PO / Co-op',
    detail: 'Standard ceiling is ₹5,000 for interest earned from other sources.',
    baseRate: 10,
    threshold: 5000,
    seniorThreshold: 5000,
    section: '194A',
  },
  {
    id: '192',
    label: 'Salary (Sec 192)',
    description: 'Payment of Salary',
    detail: 'TDS on salary is calculated based on the applicable income tax slab rates after deductions.',
    baseRate: 0,
    threshold: 0,
    seniorThreshold: 0,
    section: '192',
    isSalary: true,
  },
  {
    id: '193',
    label: 'Interest on Securities (Sec 193)',
    description: 'Interest on Securities',
    detail: 'TDS at 10% on interest from debentures, securities etc. Threshold: ₹10,000.',
    baseRate: 10,
    threshold: 10000,
    seniorThreshold: 10000,
    section: '193',
  },
  {
    id: '194',
    label: 'Dividend (Sec 194)',
    description: 'Dividend from Domestic Companies',
    detail: 'TDS at 10% on dividend declared/paid by domestic companies. Threshold: ₹5,000.',
    baseRate: 10,
    threshold: 5000,
    seniorThreshold: 5000,
    section: '194',
  },
  {
    id: '194B',
    label: 'Winnings from Lottery/Puzzle (Sec 194B)',
    description: 'Winnings from Lottery, Crossword Puzzle, Card Game',
    detail: 'TDS at 30% on winnings. No threshold — TDS applies from Re.1.',
    baseRate: 30,
    threshold: 10000,
    seniorThreshold: 10000,
    section: '194B',
  },
  {
    id: '194C_SINGLE',
    label: 'Payment to Contractor - Single Transaction (Sec 194C)',
    description: 'Payment to Contractor (Single Transaction)',
    detail: 'TDS at 1% (Individual/HUF) or 2% (Others). Threshold for single payment: ₹30,000.',
    baseRate: 1,
    baseRateOther: 2,
    threshold: 30000,
    seniorThreshold: 30000,
    section: '194C',
  },
  {
    id: '194C_AGGREGATE',
    label: 'Payment to Contractor - Aggregate (Sec 194C)',
    description: 'Payment to Contractor (Aggregate in FY)',
    detail: 'TDS at 1% (Individual/HUF) or 2% (Others). Threshold for aggregate FY payment: ₹1,00,000.',
    baseRate: 1,
    baseRateOther: 2,
    threshold: 100000,
    seniorThreshold: 100000,
    section: '194C',
  },
  {
    id: '194D',
    label: 'Insurance Commission (Sec 194D)',
    description: 'Insurance Commission',
    detail: 'TDS at 5% on insurance commission. Threshold: ₹15,000.',
    baseRate: 5,
    threshold: 15000,
    seniorThreshold: 15000,
    section: '194D',
  },
  {
    id: '194H',
    label: 'Commission or Brokerage (Sec 194H)',
    description: 'Commission or Brokerage',
    detail: 'TDS at 5% on commission/brokerage. Threshold: ₹15,000.',
    baseRate: 5,
    threshold: 15000,
    seniorThreshold: 15000,
    section: '194H',
  },
  {
    id: '194I_A',
    label: 'Rent - Plant/Machinery/Equipment (Sec 194I(a))',
    description: 'Rent of Plant, Machinery or Equipment',
    detail: 'TDS at 2% on rent of plant, machinery or equipment. Threshold: ₹2,40,000 per FY.',
    baseRate: 2,
    threshold: 240000,
    seniorThreshold: 240000,
    section: '194I(a)',
  },
  {
    id: '194I_B',
    label: 'Rent - Land/Building/Furniture (Sec 194I(b))',
    description: 'Rent of Land, Building or Furniture',
    detail: 'TDS at 10% on rent of land, building, furniture. Threshold: ₹2,40,000 per FY.',
    baseRate: 10,
    threshold: 240000,
    seniorThreshold: 240000,
    section: '194I(b)',
  },
  {
    id: '194IA',
    label: 'Transfer of Immovable Property (Sec 194IA)',
    description: 'Purchase of Immovable Property',
    detail: 'TDS at 1% on sale consideration. Threshold: ₹50,00,000. No surcharge/cess.',
    baseRate: 1,
    threshold: 5000000,
    seniorThreshold: 5000000,
    section: '194IA',
  },
  {
    id: '194J_TECH',
    label: 'Technical Services Fees (Sec 194J)',
    description: 'Fees for Technical Services',
    detail: 'TDS at 2% on technical service fees. Threshold: ₹30,000.',
    baseRate: 2,
    threshold: 30000,
    seniorThreshold: 30000,
    section: '194J',
  },
  {
    id: '194J_PROF',
    label: 'Professional Services Fees (Sec 194J)',
    description: 'Fees for Professional Services / Director Remuneration',
    detail: 'TDS at 10% on professional fees/royalty. Threshold: ₹30,000.',
    baseRate: 10,
    threshold: 30000,
    seniorThreshold: 30000,
    section: '194J',
  },
  {
    id: '194Q',
    label: 'Purchase of Goods (Sec 194Q)',
    description: 'Purchase of Goods (by buyer)',
    detail: 'TDS at 0.1% on purchase of goods. Threshold: ₹50,00,000 in aggregate per vendor per FY.',
    baseRate: 0.1,
    threshold: 5000000,
    seniorThreshold: 5000000,
    section: '194Q',
  },
];

const FINANCIAL_YEARS = [
  'FY 2026-27 (TY 2026-27)',
  'FY 2025-26 (TY 2025-26)',
  'FY 2024-25 (TY 2024-25)',
  'FY 2023-24 (TY 2023-24)',
];

const DEDUCTEE_STATUS = [
  { value: 'resident_pan', label: 'Resident - PAN Available' },
  { value: 'resident_no_pan', label: 'Resident - No PAN (Section 206AA applies)' },
  { value: 'resident_no_pan_aadhaar', label: 'Resident - Aadhaar Linked (Relaxation u/s 206AA)' },
  { value: 'non_resident', label: 'Non-Resident (DTAA may apply)' },
];

const fmt = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const fmtDec = (n) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const TdsCalculator = () => {
  const [financialYear, setFinancialYear] = useState(FINANCIAL_YEARS[0]);
  const [selectedSectionId, setSelectedSectionId] = useState('194A_BANK');
  const [amount, setAmount] = useState('');
  const [deducteeStatus, setDeducteeStatus] = useState('resident_pan');
  const [isSeniorCitizen, setIsSeniorCitizen] = useState(false);
  const [result, setResult] = useState(null);

  const selectedSection = useMemo(
    () => TDS_SECTIONS.find(s => s.id === selectedSectionId),
    [selectedSectionId]
  );

  // Determine effective threshold based on senior citizen status
  const effectiveThreshold = useMemo(() => {
    if (!selectedSection) return 0;
    return isSeniorCitizen ? selectedSection.seniorThreshold : selectedSection.threshold;
  }, [selectedSection, isSeniorCitizen]);

  // Determine effective TDS rate based on deductee status
  const effectiveRate = useMemo(() => {
    if (!selectedSection) return 0;
    let rate = selectedSection.baseRate;
    // Section 206AA: if no PAN, rate is higher of 20% or prescribed rate
    if (deducteeStatus === 'resident_no_pan') {
      rate = Math.max(rate, 20);
    }
    return rate;
  }, [selectedSection, deducteeStatus]);

  const handleCompute = () => {
    if (!selectedSection || !amount) return;
    const amtNum = parseFloat(amount);
    if (isNaN(amtNum) || amtNum <= 0) return;

    if (amtNum <= effectiveThreshold) {
      setResult({
        notApplicable: true,
        amount: amtNum,
        threshold: effectiveThreshold,
        reason: `The payment amount (${fmt(amtNum)}) does not exceed the statutory threshold safeguard of ${fmt(effectiveThreshold)}${isSeniorCitizen ? ' (Senior Citizen limit)' : ''}. TDS is NOT applicable.`,
      });
      return;
    }

    const tdsAmount = amtNum * (effectiveRate / 100);
    let surcharge = 0;
    if (deducteeStatus !== 'non_resident' && amtNum > 10000000) surcharge = tdsAmount * 0.10;
    const healthCess = (tdsAmount + surcharge) * 0.04;
    const totalTds = tdsAmount + surcharge + healthCess;

    setResult({
      notApplicable: false,
      amount: amtNum,
      tdsRate: effectiveRate,
      tdsAmount,
      surcharge,
      healthCess,
      totalTds,
      netAmount: amtNum - totalTds,
    });
  };

  const handleClear = () => {
    setAmount('');
    setDeducteeStatus('resident_pan');
    setIsSeniorCitizen(false);
    setResult(null);
  };

  const selectStyle = {
    width: '100%', padding: '8px 12px', border: '1px solid #CCC',
    borderRadius: '4px', fontSize: '14px', backgroundColor: 'white', boxSizing: 'border-box'
  };
  const labelStyle = { fontSize: '14px', color: '#333', fontWeight: '500' };
  const rowStyle = { display: 'flex', alignItems: 'flex-start', marginBottom: '14px', gap: '20px' };
  const labelColStyle = { minWidth: '200px', paddingTop: '8px', ...labelStyle };

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '30px 20px', fontFamily: 'Inter, sans-serif' }}>
      
      {/* Main Card */}
      <div style={{ backgroundColor: '#FAFAFA', border: '1px solid #D0D0D0', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        
        {/* Header */}
        <div style={{ backgroundColor: 'var(--brand-navy)', color: 'white', padding: '14px 20px', textAlign: 'center', fontWeight: 'bold', fontSize: '18px', letterSpacing: '0.5px' }}>
          TDS Calculator
        </div>

        <div style={{ padding: '28px' }}>

          {/* Financial Year */}
          <div style={rowStyle}>
            <div style={labelColStyle}>Financial Year:</div>
            <div style={{ flex: 1 }}>
              <select value={financialYear} onChange={e => setFinancialYear(e.target.value)} style={selectStyle}>
                {FINANCIAL_YEARS.map(fy => <option key={fy} value={fy}>{fy}</option>)}
              </select>
            </div>
          </div>

          {/* Nature of Payment */}
          <div style={rowStyle}>
            <div style={labelColStyle}>Nature of Payment:</div>
            <div style={{ flex: 1 }}>
              <select 
                value={selectedSectionId} 
                onChange={e => { setSelectedSectionId(e.target.value); setResult(null); }} 
                style={selectStyle}
              >
                {TDS_SECTIONS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>

          {/* Section Info Card */}
          {selectedSection && (
            <div style={{ backgroundColor: '#F0F4F8', border: '1px solid #D0DEF0', borderRadius: '4px', padding: '14px 16px', marginBottom: '18px', position: 'relative' }}>
              <div style={{ fontSize: '14px', fontWeight: '500', color: '#2C3E50', marginBottom: '6px' }}>
                {selectedSection.description}
              </div>
              <div style={{ fontSize: '13px', color: '#555', marginBottom: '10px' }}>
                {selectedSection.detail}
              </div>
              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                <span>
                  <strong style={{ color: 'var(--brand-secondary)' }}>Baseline Prescribed Rate: {selectedSection.baseRate}%</strong>
                </span>
                <span>|</span>
                <span>
                  <strong style={{ color: 'var(--brand-secondary)' }}>
                    Statutory Threshold Safeguard: {fmt(isSeniorCitizen && selectedSection.seniorThreshold !== selectedSection.threshold ? selectedSection.seniorThreshold : selectedSection.threshold)}
                  </strong>
                </span>
              </div>
              {deducteeStatus === 'resident_no_pan' && (
                <div style={{ marginTop: '8px', padding: '6px 10px', backgroundColor: '#FFF3CD', borderRadius: '3px', fontSize: '12px', color: '#856404' }}>
                  ⚠️ Sec 206AA applies — Rate enhanced to <strong>{effectiveRate}%</strong> (Higher of 20% or prescribed rate)
                </div>
              )}
            </div>
          )}

          {/* Payment Amount */}
          <div style={rowStyle}>
            <div style={labelColStyle}>Payment Amount Component ₹:</div>
            <div style={{ flex: 1 }}>
              <input 
                type="number" 
                value={amount} 
                onChange={e => { setAmount(e.target.value); setResult(null); }} 
                placeholder="Enter transaction value"
                style={{ ...selectStyle, padding: '8px 12px' }}
              />
            </div>
          </div>

          {/* Deductee Legal Profile Status */}
          <div style={rowStyle}>
            <div style={labelColStyle}>Deductee Legal Profile Status:</div>
            <div style={{ flex: 1 }}>
              <select 
                value={deducteeStatus} 
                onChange={e => { setDeducteeStatus(e.target.value); setResult(null); }} 
                style={selectStyle}
              >
                {DEDUCTEE_STATUS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
              </select>
            </div>
          </div>

          {/* Deductee Age Verification */}
          <div style={{ ...rowStyle, marginBottom: '24px' }}>
            <div style={labelColStyle}>Deductee Age Verification:</div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '6px' }}>
              <input 
                type="checkbox" 
                id="seniorCitizen"
                checked={isSeniorCitizen} 
                onChange={e => { setIsSeniorCitizen(e.target.checked); setResult(null); }}
                style={{ width: '16px', height: '16px', cursor: 'pointer' }}
              />
              <label htmlFor="seniorCitizen" style={{ fontSize: '14px', color: '#333', cursor: 'pointer' }}>
                Is Senior Citizen (Age 60+)
              </label>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                onClick={handleCompute}
                style={{ backgroundColor: 'var(--brand-navy)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}
              >
                Compute Assessment
              </button>
              <button 
                onClick={handleClear}
                style={{ backgroundColor: 'white', color: '#333', border: '1px solid #CCC', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' }}
              >
                Clear Form
              </button>
            </div>
            <button 
              onClick={() => alert("The Old TDS Calculator has been deprecated for the current financial year. Please use the new, updated calculator above for accurate assessments according to the latest tax laws.")}
              style={{ backgroundColor: 'white', color: 'var(--brand-navy)', border: '1px solid var(--brand-navy)', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}
            >
              Old TDS Calculator
            </button>
          </div>

          {/* Result Panel */}
          {result && (
            <div style={{ borderTop: '2px solid var(--color-border)', paddingTop: '20px' }}>
              {result.notApplicable ? (
                <div style={{ backgroundColor: '#FFF3CD', border: '1px solid #FFEEBA', borderRadius: '4px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#856404', fontWeight: '600', marginBottom: '6px' }}>
                    <span>ℹ️</span> TDS Not Applicable
                  </div>
                  <p style={{ margin: 0, color: '#856404', fontSize: '14px' }}>{result.reason}</p>
                </div>
              ) : (
                <div>
                  {/* Summary Banner */}
                  <div style={{ backgroundColor: 'var(--brand-navy)', color: 'white', borderRadius: '6px', padding: '20px 24px', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '4px' }}>Total TDS to be Deducted</div>
                      <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{fmtDec(result.totalTds)}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '4px' }}>Net Amount to Deductee</div>
                      <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{fmtDec(result.netAmount)}</div>
                    </div>
                  </div>

                  {/* Detailed Breakdown */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #E0E0E0', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ backgroundColor: '#F5F7FA', padding: '10px 16px', fontWeight: 'bold', fontSize: '13px', color: '#444', borderBottom: '1px solid #E0E0E0' }}>
                      Assessment Breakdown
                    </div>
                    {[
                      ['Gross Payment Amount', result.amount, false],
                      [`TDS @ ${result.tdsRate}%`, result.tdsAmount, false],
                      ['Surcharge (if payment > ₹1 Crore)', result.surcharge, false],
                      ['Health & Education Cess @ 4%', result.healthCess, false],
                    ].map(([label, val, bold], i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 16px', borderBottom: '1px solid #F0F0F0', fontSize: '14px' }}>
                        <span style={{ color: '#555' }}>{label}</span>
                        <span style={{ fontWeight: bold ? 'bold' : '600', color: '#333' }}>{fmtDec(val)}</span>
                      </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', backgroundColor: '#E8F4FF', borderTop: '2px solid var(--brand-navy)', fontSize: '15px', fontWeight: 'bold', color: 'var(--brand-navy)' }}>
                      <span>Net TDS Payable to Government</span>
                      <span>{fmtDec(result.totalTds)}</span>
                    </div>
                  </div>

                  <div style={{ marginTop: '12px', fontSize: '12px', color: '#888', lineHeight: '1.5' }}>
                    * TDS must be deposited to the government by the 7th of the following month (30th April for March).<br />
                    * PAN of the deductee is mandatory. Failure may attract higher TDS under Section 206AA.
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default TdsCalculator;
