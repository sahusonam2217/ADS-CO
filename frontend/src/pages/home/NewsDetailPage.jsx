import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';

const NewsDetailPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    // Read title or details passed via search parameters if available, or generate from id
    const titleParam = searchParams.get('title');
    const dateParam = searchParams.get('date') || new Date().toLocaleDateString('en-GB');

    const decodedTitle = titleParam 
      ? decodeURIComponent(titleParam) 
      : (id ? id.replace(/-/g, ' ') : "Latest Business & Financial Update");

    setArticle({
      id,
      title: decodedTitle,
      date: dateParam,
      category: "Corporate & Financial News",
      source: "ADS & CO Market Intelligence",
      content: [
        `Official announcement regarding: ${decodedTitle}.`,
        "Key highlights and developments from the latest regulatory and corporate filings.",
        "The market has witnessed significant activities following recent strategic announcements by leading financial institutions and regulatory bodies.",
        "Industry experts suggest that these measures will contribute positively towards operational efficiency, regulatory compliance, and market transparency across sectors.",
        "For further official notifications, please consult the respective statutory updates and official press releases."
      ]
    });
  }, [id, searchParams]);

  const handleClose = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      window.close();
    }
  };

  if (!article) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading news detail...</div>;
  }

  return (
    <div style={{ 
      backgroundColor: 'var(--bg-alt, #F8FAFC)', 
      minHeight: '100vh', 
      padding: '40px 20px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '850px', 
        backgroundColor: '#FFFFFF', 
        borderRadius: '10px', 
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        border: '1px solid var(--neutral-border-light, #E5E7EB)'
      }}>
        
        {/* Header Bar */}
        <div style={{ 
          backgroundColor: 'var(--brand-navy, #0F4C81)', 
          color: '#FFFFFF', 
          padding: '16px 24px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center' 
        }}>
          <span style={{ fontSize: '14px', fontWeight: '600', letterSpacing: '0.5px' }}>
            NEWS & UPDATES
          </span>
          <button 
            onClick={handleClose}
            title="Close"
            style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: '#FFF',
              border: 'none',
              borderRadius: '50%',
              width: '28px',
              height: '28px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#C0392B'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div style={{ padding: '32px 36px', color: '#111827', lineHeight: '1.7' }}>
          
          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            alignItems: 'center', 
            marginBottom: '16px',
            fontSize: '13px',
            color: '#6B7280'
          }}>
            <span style={{ 
              backgroundColor: '#FEF3C7', 
              color: '#D97706', 
              padding: '4px 10px', 
              borderRadius: '4px', 
              fontWeight: '600' 
            }}>
              {article.category}
            </span>
            <span>•</span>
            <span>Date: {article.date}</span>
          </div>

          <h1 style={{ 
            fontSize: '24px', 
            fontWeight: '700', 
            color: 'var(--brand-navy, #0F4C81)', 
            marginBottom: '24px',
            lineHeight: '1.4'
          }}>
            {article.title}
          </h1>

          <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {article.content.map((p, idx) => (
              <p key={idx} style={{ margin: 0, fontSize: '15px', color: '#374151' }}>
                {p}
              </p>
            ))}
          </div>

          <div style={{ marginTop: '32px', borderTop: '1px solid #E5E7EB', paddingTop: '20px', textAlign: 'right' }}>
            <button 
              onClick={handleClose}
              style={{
                padding: '8px 20px',
                backgroundColor: 'var(--brand-navy, #0F4C81)',
                color: '#FFF',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Back / Close
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default NewsDetailPage;
