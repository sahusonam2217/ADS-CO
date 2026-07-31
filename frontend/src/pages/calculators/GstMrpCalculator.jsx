import React, { useState, useEffect } from 'react';

const GstMrpCalculator = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [oldMrp, setOldMrp] = useState('');
  const [calculationResult, setCalculationResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  // Debounced search
  useEffect(() => {
    if (!searchTerm) {
      setSearchResults([]);
      return;
    }

    const mockData = [
      { id: 1, description: 'Bread, pastries, cakes, biscuits and other bakers wares', hsnCode: '1905', oldRate: 0.18, newRate: 0.12 },
      { id: 2, description: 'Pizza bread', hsnCode: '1905', oldRate: 0.12, newRate: 0.05 },
      { id: 3, description: 'Rusks, toasted bread', hsnCode: '1905', oldRate: 0.05, newRate: 0.00 },
      { id: 4, description: 'Mineral water', hsnCode: '2201', oldRate: 0.18, newRate: 0.12 },
      { id: 5, description: 'Paints and varnishes', hsnCode: '3208', oldRate: 0.28, newRate: 0.18 },
      { id: 6, description: 'Computers and laptops', hsnCode: '8471', oldRate: 0.18, newRate: 0.18 },
      { id: 7, description: 'Mobile phones', hsnCode: '8517', oldRate: 0.12, newRate: 0.18 }
    ];

    const delayDebounceFn = setTimeout(() => {
      setIsSearching(true);
      const results = mockData.filter(item => 
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.hsnCode.includes(searchTerm)
      );
      setSearchResults(results);
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleCalculate = () => {
    if (!selectedItem) {
      alert("Please search and select a specific HSN item from the dropdown to get its tax rates.");
      return;
    }
    if (!oldMrp || isNaN(oldMrp)) {
      alert("Please enter a valid Old MRP amount.");
      return;
    }
    
    const mrp = parseFloat(oldMrp);
    
    // Formula based on reference: Base Price = Old MRP / (1 + Old GST Rate)
    const basePrice = mrp / (1 + selectedItem.oldRate);
    // New MRP = Math.round(Base Price * (1 + New GST Rate))
    const newMrp = Math.round(basePrice * (1 + selectedItem.newRate));
    // Savings = Old MRP - New MRP
    const savings = mrp - newMrp;

    setCalculationResult({
      newMrp,
      savings
    });
  };

  const handleReset = () => {
    setSearchTerm('');
    setSelectedItem(null);
    setOldMrp('');
    setCalculationResult(null);
    setSearchResults([]);
  };

  return (
    <div style={{
      maxWidth: '800px',
      margin: '40px auto',
      padding: '0 20px',
      fontFamily: 'Inter, sans-serif'
    }}>
      
      <div style={{
        position: 'relative',
        backgroundColor: '#EAEAEA',
        border: '1px solid #CCC',
        borderRadius: '4px',
        padding: '40px',
        marginTop: '20px'
      }}>
        
        {/* Floating Header */}
        <div style={{
          position: 'absolute',
          top: '-18px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'var(--brand-navy)',
          color: 'white',
          padding: '8px 24px',
          borderRadius: '4px',
          fontWeight: 'bold',
          fontSize: '18px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          New MRP Calculator
        </div>

        <div style={{ textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>
          Calculate new MRP after GST Rate change
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', marginBottom: selectedItem ? '20px' : '0' }}>
          <input 
            type="text" 
            placeholder="Search by item description or HSN code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '4px',
              border: '1px solid #CCC',
              fontSize: '14px'
            }}
          />
          
          {/* Dropdown Results */}
          {searchResults.length > 0 && !selectedItem && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'white',
              border: '1px solid #CCC',
              borderTop: 'none',
              borderRadius: '0 0 4px 4px',
              maxHeight: '200px',
              overflowY: 'auto',
              zIndex: 10
            }}>
              {searchResults.map(item => (
                <div 
                  key={item.id}
                  onClick={() => {
                    setSelectedItem(item);
                    setSearchTerm('');
                    setSearchResults([]);
                  }}
                  style={{
                    padding: '10px 12px',
                    borderBottom: '1px solid #EEE',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: 'white'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#F0F8FF'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                >
                  <div>
                    <div style={{ fontWeight: '500', fontSize: '14px' }}>{item.description}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>HSN: {item.hsnCode}</div>
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--color-success)' }}>
                    {(item.oldRate * 100).toFixed(1)}% → {(item.newRate * 100).toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Selected Item Display */}
        {selectedItem && (
          <div style={{
            backgroundColor: '#EAF3FA',
            border: '1px solid #B6D4FE',
            padding: '16px',
            borderRadius: '4px',
            marginBottom: '20px',
            position: 'relative'
          }}>
            <div style={{ fontSize: '14px', lineHeight: '1.5', color: '#004085', fontWeight: 'bold' }}>
              The following goods, namely: — - {selectedItem.description}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '14px' }}>
              <span style={{ fontWeight: 'bold', color: '#004085' }}>HSN Code: {selectedItem.hsnCode}</span>
              <span style={{ fontWeight: 'bold', color: 'var(--color-success)' }}>
                {(selectedItem.oldRate * 100).toFixed(1)}% → {(selectedItem.newRate * 100).toFixed(1)}%
              </span>
            </div>
            <button 
              onClick={() => setSelectedItem(null)}
              style={{
                position: 'absolute',
                top: '5px',
                right: '10px',
                background: 'none',
                border: 'none',
                fontSize: '16px',
                cursor: 'pointer',
                color: '#999'
              }}
            >
              ×
            </button>
          </div>
        )}

        {/* Old MRP Input */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '14px' }}>
            OLD MRP (₹)
          </label>
          <input 
            type="number" 
            value={oldMrp}
            onChange={(e) => setOldMrp(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '4px',
              border: '1px solid #CCC',
              fontSize: '14px'
            }}
          />
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
          <button 
            onClick={handleCalculate}
            style={{
              backgroundColor: 'var(--brand-navy)',
              color: 'white',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Calculate
          </button>
          <button 
            onClick={handleReset}
            style={{
              backgroundColor: '#F8F9FA',
              color: '#333',
              border: '1px solid #CCC',
              padding: '10px 24px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Reset
          </button>
        </div>

        {/* Results Container */}
        {calculationResult && (
          <div style={{
            backgroundColor: '#D4EDDA',
            border: '1px solid #C3E6CB',
            padding: '16px',
            borderRadius: '4px',
            display: 'flex',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#155724', marginBottom: '4px' }}>
                New MRP (₹)
              </div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#155724' }}>
                {calculationResult.newMrp}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#155724', marginBottom: '4px' }}>
                Savings (₹)
              </div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--color-success)' }}>
                {calculationResult.savings > 0 ? calculationResult.savings : 0}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default GstMrpCalculator;
