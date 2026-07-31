import React from 'react';

const ServiceHighlightCard = ({ title, description, icon }) => {
  return (
    <div style={{
      backgroundColor: 'var(--bg-main)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-sm)',
      padding: 'var(--space-6)',
      border: '1px solid var(--color-border)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'pointer',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-4)'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
    }}
    >
      <div style={{
        backgroundColor: 'var(--bg-alt)',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 'var(--text-2xl)',
        color: 'var(--color-primary)'
      }}>
        {icon || '📊'}
      </div>
      <h3 style={{ fontSize: 'var(--text-lg)', color: 'var(--text-primary)' }}>
        {title}
      </h3>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
        {description}
      </p>
    </div>
  );
};

export default ServiceHighlightCard;
