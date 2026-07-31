import React, { useState } from 'react';

const CareerPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: '0',
    position: '',
    dob: '',
    qualification: '',
    portfolio: 'http://',
    resume: null,
    organization: '',
    expYear: '-1',
    expMonth: '-1',
    reference: ''
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const [submitStatus, setSubmitStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus('Application submitted successfully!');
    setTimeout(() => {
      setSubmitStatus('');
    }, 4000);
  };

  // Common styles
  const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: '600',
    color: '#000000',
    marginBottom: '6px'
  };

  const inputStyle = (fieldName) => ({
    width: '100%',
    padding: '8px 12px',
    border: `1px solid ${focusedField === fieldName ? 'var(--brand-orange)' : '#cccccc'}`,
    outline: 'none',
    borderRadius: '2px',
    fontSize: '13px',
    transition: 'border-color 0.3s ease',
    boxSizing: 'border-box'
  });

  const rowStyle = {
    display: 'flex',
    gap: 'var(--space-6)',
    marginBottom: 'var(--space-4)',
    flexWrap: 'wrap'
  };

  const colStyle = {
    flex: '1 1 300px',
    display: 'flex',
    flexDirection: 'column'
  };

  return (
    <div style={{ backgroundColor: 'var(--neutral-bg-offwhite)', minHeight: '100vh', padding: 'var(--space-12) var(--space-4)', display: 'flex', justifyContent: 'center' }}>
      <div style={{ backgroundColor: 'white', maxWidth: '1200px', width: '100%', padding: '60px', borderRadius: '4px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        
        {/* Header */}
        <h2 style={{ textAlign: 'center', color: 'var(--brand-navy)', fontSize: '28px', marginBottom: '16px' }}>
          -Apply Here-
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--neutral-gray-dark)', fontSize: '15px', lineHeight: '1.6', marginBottom: 'var(--space-8)' }}>
          We nurture and cultivate a sense of pride in the work and create team leaders. Your growth chart will be governed by well-defined transparent policies of the firm. Apply via the form given below and meet us for face to face interview.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          
          {/* Row 1 */}
          <div style={rowStyle}>
            <div style={colStyle}>
              <label style={labelStyle}>First name <span style={{ color: 'red' }}>*</span></label>
              <input 
                type="text" 
                name="firstName" 
                maxLength="50" 
                required 
                style={inputStyle('firstName')} 
                value={formData.firstName} 
                onChange={handleChange}
                onFocus={() => setFocusedField('firstName')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
            <div style={colStyle}>
              <label style={labelStyle}>Last name <span style={{ color: 'red' }}>*</span></label>
              <input 
                type="text" 
                name="lastName" 
                maxLength="50" 
                required 
                style={inputStyle('lastName')} 
                value={formData.lastName} 
                onChange={handleChange}
                onFocus={() => setFocusedField('lastName')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
          </div>

          {/* Row 2 */}
          <div style={rowStyle}>
            <div style={colStyle}>
              <label style={labelStyle}>Email <span style={{ color: 'red' }}>*</span></label>
              <input 
                type="email" 
                name="email" 
                maxLength="100" 
                required 
                style={inputStyle('email')} 
                value={formData.email} 
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
            <div style={colStyle}>
              <label style={labelStyle}>Mobile No <span style={{ color: 'red' }}>*</span></label>
              <input 
                type="tel" 
                name="phone" 
                maxLength="10" 
                pattern="[0-9]{10}"
                title="Please enter a valid 10-digit mobile number"
                required 
                style={inputStyle('phone')} 
                value={formData.phone} 
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, ''); // Digits only
                  handleChange({ target: { name: 'phone', value: val } });
                }}
                onFocus={() => setFocusedField('phone')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
          </div>

          {/* Row 3 */}
          <div style={rowStyle}>
            <div style={colStyle}>
              <label style={labelStyle}>Gender <span style={{ color: 'red' }}>*</span></label>
              <select 
                name="gender" 
                required 
                style={{ ...inputStyle('gender'), backgroundColor: 'white' }} 
                value={formData.gender} 
                onChange={handleChange}
                onFocus={() => setFocusedField('gender')}
                onBlur={() => setFocusedField(null)}
              >
                <option value="0" disabled>Select..</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div style={colStyle}>
              <label style={labelStyle}>Position you are applying for</label>
              <input 
                type="text" 
                name="position" 
                maxLength="100" 
                style={inputStyle('position')} 
                value={formData.position} 
                onChange={handleChange}
                onFocus={() => setFocusedField('position')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
          </div>

          {/* Row 4 */}
          <div style={rowStyle}>
            <div style={colStyle}>
              <label style={labelStyle}>Date Of Birth (DD/MM/YYYY) <span style={{ color: 'red' }}>*</span></label>
              <input 
                type="date" 
                name="dob" 
                required 
                style={inputStyle('dob')} 
                value={formData.dob} 
                onChange={handleChange}
                onFocus={() => setFocusedField('dob')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
            <div style={colStyle}>
              <label style={labelStyle}>Highest Qualification</label>
              <input 
                type="text" 
                name="qualification" 
                maxLength="100" 
                style={inputStyle('qualification')} 
                value={formData.qualification} 
                onChange={handleChange}
                onFocus={() => setFocusedField('qualification')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
          </div>

          {/* Row 5 */}
          <div style={rowStyle}>
            <div style={colStyle}>
              <label style={labelStyle}>Portfolio website</label>
              <input 
                type="text" 
                name="portfolio" 
                maxLength="255" 
                style={inputStyle('portfolio')} 
                value={formData.portfolio} 
                onChange={handleChange}
                onFocus={() => setFocusedField('portfolio')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
            <div style={colStyle}>
              <label style={labelStyle}>Upload Resume <span style={{ color: 'red' }}>*</span> ( Max size 1 mb )</label>
              <input 
                type="file" 
                name="resume" 
                accept=".pdf,.doc,.docx"
                required 
                style={{ ...inputStyle('resume'), padding: '7px 12px' }} 
                onChange={handleChange}
                onFocus={() => setFocusedField('resume')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
          </div>

          {/* Row 6 */}
          <div style={rowStyle}>
            <div style={colStyle}>
              <label style={labelStyle}>Last company you worked for</label>
              <input 
                type="text" 
                name="organization" 
                maxLength="100" 
                style={inputStyle('organization')} 
                value={formData.organization} 
                onChange={handleChange}
                onFocus={() => setFocusedField('organization')}
                onBlur={() => setFocusedField(null)}
              />
            </div>
            <div style={colStyle}>
              <label style={labelStyle}>Years Of Experience</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <select 
                  name="expYear" 
                  style={{ ...inputStyle('expYear'), flex: 1, backgroundColor: 'white' }} 
                  value={formData.expYear} 
                  onChange={handleChange}
                  onFocus={() => setFocusedField('expYear')}
                  onBlur={() => setFocusedField(null)}
                >
                  <option value="-1">Select Year</option>
                  {[...Array(26)].map((_, i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
                <select 
                  name="expMonth" 
                  style={{ ...inputStyle('expMonth'), flex: 1, backgroundColor: 'white' }} 
                  value={formData.expMonth} 
                  onChange={handleChange}
                  onFocus={() => setFocusedField('expMonth')}
                  onBlur={() => setFocusedField(null)}
                >
                  <option value="-1">Select Month</option>
                  {[...Array(12)].map((_, i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Row 7 */}
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <label style={labelStyle}>Reference / Comments / Questions</label>
            <textarea 
              name="reference" 
              rows="3" 
              style={{ ...inputStyle('reference'), resize: 'vertical' }} 
              value={formData.reference} 
              onChange={handleChange}
              onFocus={() => setFocusedField('reference')}
              onBlur={() => setFocusedField(null)}
            ></textarea>
          </div>

          {/* Submit Button */}
          <div style={{ textAlign: 'center', marginTop: 'var(--space-6)' }}>
            <button 
              type="submit"
              style={{
                backgroundColor: 'var(--brand-navy)',
                color: 'white',
                border: 'none',
                padding: '12px 40px',
                fontSize: '14px',
                fontWeight: '600',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--brand-orange)'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--brand-navy)'}
            >
              Submit
            </button>
          </div>
          {submitStatus && (
            <div style={{ textAlign: 'center', marginTop: '15px', color: submitStatus.includes('successfully') ? 'green' : 'red' }}>
              {submitStatus}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default CareerPage;
