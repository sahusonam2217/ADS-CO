import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const CalculateEffectiveCapital = () => {
  const [fields, setFields] = useState({
    plus1: 0,
    plus2: 0,
    plus3: 0,
    plus4: 0,
    plus5: 0,
    min1: 0,
    min2: 0,
    min3: 0
  });

  const [showGraph, setShowGraph] = useState(true);

  const handleChange = (e) => {
    setFields({
      ...fields,
      [e.target.name]: parseInt(e.target.value) || 0
    });
  };

  const calculateTotal = () => {
    return (fields.plus1 + fields.plus2 + fields.plus3 + fields.plus4 + fields.plus5) - 
           (fields.min1 + fields.min2 + fields.min3);
  };

  // Data for the graph
  const chartData = [
    { name: 'Paid Share Capital', value: fields.plus1 },
    { name: 'Share Premium', value: fields.plus2 },
    { name: 'Reserves & Surplus', value: fields.plus3 },
    { name: 'Long Term Loans', value: fields.plus4 },
    { name: 'Deposits', value: fields.plus5 },
    { name: 'Investments', value: fields.min1 },
    { name: 'Accumulated Losses', value: fields.min2 },
    { name: 'Preliminary Expenses', value: fields.min3 },
  ];

  const CustomXAxisTick = ({ x, y, payload }) => {
    // Basic text wrapping for long labels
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
    width: '320px',
    fontSize: '12px',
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

  const sectionHeaderStyle = {
    fontSize: '14px',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#333'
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
          Effective Capital
        </div>

        {/* Main Box */}
        <div style={{ 
          backgroundColor: '#EFEFEF', 
          border: '1px solid #CCC', 
          borderRadius: '4px', 
          paddingTop: '50px'
        }}>
          
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '40px', color: '#000', textAlign: 'center' }}>
            Total Effective Capital: Rs.{calculateTotal()}
          </h3>

          <div style={{ padding: '0 30px' }}>
            <div style={sectionHeaderStyle}>Personal Property:</div>
            
            <div style={formRowStyle}>
              <div style={labelStyle}>Paid Share Capital:</div>
              <input type="number" name="plus1" value={fields.plus1} onChange={handleChange} style={inputStyle} />
              <input type="range" name="plus1" value={fields.plus1} onChange={handleChange} max="1000000" style={sliderStyle} />
            </div>
            
            <div style={formRowStyle}>
              <div style={labelStyle}>Share Premium (in Rs.):</div>
              <input type="number" name="plus2" value={fields.plus2} onChange={handleChange} style={inputStyle} />
              <input type="range" name="plus2" value={fields.plus2} onChange={handleChange} max="1000000" style={sliderStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Reserves & Surplus (excluding revaluation reserves) (in Rs.):</div>
              <input type="number" name="plus3" value={fields.plus3} onChange={handleChange} style={inputStyle} />
              <input type="range" name="plus3" value={fields.plus3} onChange={handleChange} max="1000000" style={sliderStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Long Term Loans (in Rs.):</div>
              <input type="number" name="plus4" value={fields.plus4} onChange={handleChange} style={inputStyle} />
              <input type="range" name="plus4" value={fields.plus4} onChange={handleChange} max="1000000" style={sliderStyle} />
            </div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Deposits(in Rs.):</div>
              <input type="number" name="plus5" value={fields.plus5} onChange={handleChange} style={inputStyle} />
              <input type="range" name="plus5" value={fields.plus5} onChange={handleChange} max="1000000" style={sliderStyle} />
            </div>
          </div>

          <div style={{ borderTop: '1px solid #CCC', margin: '20px 0' }}></div>

          <div style={{ padding: '0 30px' }}>
            <div style={sectionHeaderStyle}>Investments:</div>

            <div style={formRowStyle}>
              <div style={labelStyle}>Investments (in Rs.):</div>
              <input type="number" name="min1" value={fields.min1} onChange={handleChange} style={inputStyle} />
              <input type="range" name="min1" value={fields.min1} onChange={handleChange} max="1000000" style={sliderStyle} />
            </div>
            
            <div style={formRowStyle}>
              <div style={labelStyle}>Accumulated Losses (in Rs.):</div>
              <input type="number" name="min2" value={fields.min2} onChange={handleChange} style={inputStyle} />
              <input type="range" name="min2" value={fields.min2} onChange={handleChange} max="1000000" style={sliderStyle} />
            </div>
            
            <div style={formRowStyle}>
              <div style={labelStyle}>Preliminary Expenses (in Rs.):</div>
              <input type="number" name="min3" value={fields.min3} onChange={handleChange} style={inputStyle} />
              <input type="range" name="min3" value={fields.min3} onChange={handleChange} max="1000000" style={sliderStyle} />
            </div>
          </div>

          {/* Graph Section */}
          <div style={{ marginTop: '40px' }}>
            <div 
              style={{ 
                backgroundColor: '#F7F7F7', 
                borderTop: '1px solid #CCC', 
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
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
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
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default CalculateEffectiveCapital;
