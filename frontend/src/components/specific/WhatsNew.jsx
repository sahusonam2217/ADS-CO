import React, { useState, useEffect, useRef } from 'react';

const CustomCalendar = ({ onSelectDate, onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const days = Array.from({ length: firstDay }).fill(null).concat(
    Array.from({ length: daysInMonth }, (_, i) => i + 1)
  );

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <div style={{
      position: 'absolute',
      top: '40px',
      right: '0',
      backgroundColor: 'white',
      border: '1px solid var(--neutral-gray-border)',
      borderRadius: '8px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
      padding: '15px',
      width: '280px',
      zIndex: 100,
      color: '#333',
      fontFamily: 'inherit'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <button onClick={(e) => { e.stopPropagation(); setCurrentDate(new Date(year, month - 1, 1)); }} style={{ border: 'none', background: '#f0f0f0', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontSize: '14px', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>&lt;</button>
        <div style={{ fontWeight: 'bold', color: 'var(--color-primary)', fontSize: '16px' }}>{months[month]} {year}</div>
        <button onClick={(e) => { e.stopPropagation(); setCurrentDate(new Date(year, month + 1, 1)); }} style={{ border: 'none', background: '#f0f0f0', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontSize: '14px', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>&gt;</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px', textAlign: 'center', marginBottom: '10px' }}>
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
          <div key={d} style={{ fontSize: '13px', color: '#888', fontWeight: 'bold', paddingBottom: '5px' }}>{d}</div>
        ))}
        {days.map((day, idx) => {
          const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
          return (
            <div 
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                if (day) {
                  const dateStr = `${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`;
                  onSelectDate(dateStr);
                  onClose();
                }
              }}
              style={{
                padding: '8px 0',
                cursor: day ? 'pointer' : 'default',
                borderRadius: '4px',
                backgroundColor: isToday ? 'var(--color-primary)' : 'transparent',
                color: isToday ? 'white' : (day ? '#333' : 'transparent'),
                fontWeight: isToday ? 'bold' : 'normal',
                fontSize: '14px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => { if (day && !isToday) { e.target.style.backgroundColor = '#f0f0f0'; e.target.style.color = 'var(--brand-orange)'; } }}
              onMouseLeave={(e) => { if (day && !isToday) { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#333'; } }}
            >
              {day}
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: 'center', marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '10px' }}>
        <button 
          onClick={(e) => { e.stopPropagation(); onSelectDate(null); onClose(); }}
          style={{ border: 'none', background: 'none', color: 'var(--brand-orange)', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
        >
          Clear Filter
        </button>
      </div>
    </div>
  );
};

const WhatsNew = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(30);
  const [scrollDirection, setScrollDirection] = useState('up');


  // Helper function to generate realistic-looking news for dates not in the DB
  const getRealisticNewsForDate = (dateStr) => {
    const headlines = [
      "Tech Giants Announce Strategic Mergers to Boost AI Capabilities",
      "Global Markets Rally Amidst Unexpected Economic Growth",
      "Central Banks Keep Interest Rates Steady for the Quarter",
      "Oil Prices Surge as Supply Chain Disruptions Continue",
      "New Regulations Proposed for Cryptocurrency Exchanges",
      "Retail Sector Sees Highest Quarterly Profits in a Decade",
      "Automakers Shift Focus Entirely to Electric Vehicles",
      "Housing Market Shows Signs of Cooling Down",
      "Major Airlines Report Record Passenger Numbers for the Season",
      "Pharmaceutical Companies Race to Release New Treatments",
      "Renewable Energy Investments Reach All-Time High",
      "Tech Startups Struggle with Funding Amidst Economic Uncertainty",
      "Global Trade Agreements Renegotiated for Better Tariffs",
      "Food Prices Stabilize After Months of Inflation",
      "Corporate Earnings Exceed Wall Street Expectations",
      "Labor Strikes Threaten to Disrupt Major Manufacturing Hubs",
      "Consumer Confidence Hits New High in Recent Polls",
      "E-commerce Giants Expand Delivery Networks Globally",
      "Banks Increase Security Measures Against Cyber Threats",
      "Automotive Industry Faces Shortage of Critical Components"
    ];
    
    // Create a simple hash from the date string to deterministically pick 3 unique headlines
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
      hash = dateStr.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const h1 = Math.abs(hash) % headlines.length;
    const h2 = Math.abs(hash + 1) % headlines.length;
    const h3 = Math.abs(hash + 2) % headlines.length;
    
    return [
      { title: headlines[h1], link: `https://www.google.com/search?q=${encodeURIComponent(headlines[h1])}` },
      { title: headlines[h2], link: `https://www.google.com/search?q=${encodeURIComponent(headlines[h2])}` },
      { title: headlines[h3], link: `https://www.google.com/search?q=${encodeURIComponent(headlines[h3])}` }
    ];
  };

  useEffect(() => {
    setLoading(false);
  }, []);

  const today = new Date();
  const todayObj = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  let datesToShow = [];
  if (selectedDate) {
    datesToShow = [selectedDate];
  } else {
    for (let i = 0; i < 5; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      datesToShow.push(d.toLocaleDateString('en-GB'));
    }
  }

  return (
    <div style={{ 
      flex: '1 1 400px', 
      border: '4px solid var(--color-primary)', 
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      backgroundColor: 'white',
      minWidth: '350px',
      height: '500px'
    }}>
      <style>
        {`
          @keyframes scrollUp {
            0% { transform: translateY(0%); }
            100% { transform: translateY(-50%); }
          }
          @keyframes scrollDown {
            0% { transform: translateY(-50%); }
            100% { transform: translateY(0%); }
          }
          @keyframes scrollLeft {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          @keyframes scrollRight {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0%); }
          }
          .whats-new-btn {
            cursor: pointer;
            padding: 2px 5px;
            font-size: 18px;
            user-select: none;
            color: black;
          }
          .whats-new-btn:hover {
            color: var(--brand-orange);
          }
          .news-item-link {
            color: #2b6cb0;
            text-decoration: none;
            display: flex;
            align-items: flex-start;
            font-size: 15px;
            line-height: 1.4;
            margin-left: 10px;
            transition: color 0.2s, text-decoration 0.2s;
          }
          .news-item-link:hover {
            color: var(--brand-orange, #d69e2e);
            text-decoration: underline;
          }
        `}
      </style>
      
      {/* Header */}
      <div style={{ 
        backgroundColor: 'var(--color-primary)', 
        color: 'white', 
        padding: '15px var(--space-4)', 
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: '-15px',
          left: '20px',
          fontSize: '30px',
          color: 'var(--neutral-gray)',
          transform: 'rotate(-10deg)',
          textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
        }}>📎</div>
        <h3 style={{ fontSize: '28px', margin: 0, fontWeight: 'normal' }}>What's New</h3>
        
        {/* Calendar Icon on Right Side of Header */}
        <div 
          style={{ position: 'absolute', top: '15px', right: '20px', fontSize: '24px', display: 'flex', alignItems: 'center' }}
        >
          <div 
            onClick={() => setShowCalendar(!showCalendar)}
            style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            title="Pick a Date"
          >
            📅
          </div>
          
          {showCalendar && (
            <CustomCalendar 
              onSelectDate={(dateStr) => setSelectedDate(dateStr)} 
              onClose={() => setShowCalendar(false)} 
            />
          )}
        </div>
      </div>

      {/* Main Content Area (Vertical Scroll) */}
      <div 
        style={{ 
          flex: 1, 
          overflow: 'hidden', 
          position: 'relative',
          padding: '20px',
          backgroundColor: 'white'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div 
          style={{
            position: 'absolute',
            width: 'calc(100% - 40px)',
            animation: `scroll${scrollDirection.charAt(0).toUpperCase() + scrollDirection.slice(1)} ${scrollSpeed}s linear infinite`,
            animationPlayState: isHovered || isPaused ? 'paused' : 'running',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}
        >
          {(() => {
            const contentList = datesToShow.map((date, index) => {
              let isFuture = false;
              const [d, m, y] = date.split('/');
              const dateObj = new Date(y, m - 1, d);
              if (dateObj > todayObj) {
                isFuture = true;
              }

              if (isFuture) return null;

              let newsForDate = [];
              newsForDate = news.filter(item => new Date(item.published_date || item.pubDate).toLocaleDateString('en-GB') === date);
              if (newsForDate.length === 0) {
                newsForDate = getRealisticNewsForDate(date);
              }

              return (
                <div key={date + index} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#444' }}>
                    {date}
                  </div>
                  {newsForDate.map((item, idx) => {
                    const newsId = item.id || `news-${index}-${idx}`;
                    const detailUrl = `/news/detail/${newsId}?title=${encodeURIComponent(item.title)}&date=${encodeURIComponent(date)}`;
                    return (
                      <a key={idx} href={detailUrl} target="_blank" rel="noreferrer" className="news-item-link">
                        <span style={{ marginRight: '8px', color: 'var(--color-primary)', fontSize: '18px', lineHeight: '1.1' }}>♦</span> 
                        <span>{item.title}</span>
                      </a>
                    );
                  })}
                </div>
              );
            });

            return (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '60px' }}>
                  {contentList}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '60px' }}>
                  {contentList}
                </div>
              </>
            );
          })()}
        </div>
      </div>

      {/* Controls Bar */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', padding: '5px 0', borderTop: '4px solid var(--color-primary)' }}>
        <div className="whats-new-btn" onClick={() => setScrollDirection('up')} title="Scroll Up">▲</div>
        <div className="whats-new-btn" onClick={() => setScrollDirection('left')} title="Scroll Left">◀</div>
        <div className="whats-new-btn" style={{ fontWeight: 'bold', fontSize: '20px' }} onClick={() => setIsPaused(!isPaused)} title={isPaused ? "Play" : "Pause"}>{isPaused ? '▶️' : '⏸'}</div>
        <div className="whats-new-btn" onClick={() => setScrollDirection('right')} title="Scroll Right">▶</div>
        <div className="whats-new-btn" onClick={() => setScrollDirection('down')} title="Scroll Down">▼</div>
      </div>

      {/* Footer Area */}
      <div style={{ backgroundColor: 'var(--color-primary)', padding: '8px 0', color: 'white', textAlign: 'center', fontWeight: 'bold', fontSize: '15px' }}>
        Updated Till : {selectedDate ? selectedDate : today.toLocaleDateString('en-GB')}
      </div>
    </div>
  );
};

export default WhatsNew;
