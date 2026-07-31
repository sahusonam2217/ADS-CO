import React, { useState, useEffect } from 'react';
import heroImage from '../../../public_assets/hero_img1.png';
import heroImage2 from '../../../public_assets/hero_img2.png';
import heroImage3 from '../../../public_assets/hero_img3.png';
import heroLogo from '../../assets/hero page_logo.png';

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Using the newly provided hero image for the first slide
  const slides = [
    { id: 1, image: heroImage, text: '' }, // Text can be empty if it's baked into the image, or we can overlay it
    { id: 2, image: heroImage2, text: '' }, // Added the second uploaded image
    { id: 3, image: heroImage3, text: '' }  // Added the third uploaded image
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Auto-scroll every 5 seconds
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      backgroundColor: slides[currentSlide].color || 'transparent',
      backgroundImage: slides[currentSlide].image ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${slides[currentSlide].image})` : 'none',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.5s ease-in-out',
      overflow: 'hidden'
    }}>
      
      <div style={{ 
        textAlign: 'center', 
        zIndex: 10,
        animation: 'fadeIn 1s',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '30px'
      }}>
        <h1 style={{ 
          fontFamily: '"Times New Roman", Times, serif',
          fontSize: 'clamp(32px, 5vw, 64px)', 
          fontWeight: 'bold', 
          lineHeight: '1.4',
          textShadow: '2px 4px 8px rgba(0,0,0,0.6)',
          margin: 0,
          letterSpacing: '1px'
        }}>
          WELCOME TO <br/>
          <span style={{ color: 'var(--brand-orange)' }}>ADS & CO</span> <br/>
          CHARTERED ACCOUNTANTS
        </h1>
        <img 
          src={heroLogo} 
          alt="ADS & CO Logo" 
          style={{ 
            width: '85px', 
            height: '85px',
            objectFit: 'contain',
            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'
          }} 
        />
      </div>
      
      {/* Simple navigation dots */}
      <div style={{
        position: 'absolute',
        bottom: 'var(--space-4)',
        display: 'flex',
        gap: 'var(--space-2)'
      }}>
        {slides.map((_, index) => (
          <div 
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: currentSlide === index ? 'white' : 'rgba(255,255,255,0.5)',
              cursor: 'pointer'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
