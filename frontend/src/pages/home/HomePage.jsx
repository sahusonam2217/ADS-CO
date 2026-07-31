import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroCarousel from '../../components/specific/HeroCarousel';
import NewsTicker from '../../components/specific/NewsTicker';
import WhatsNew from '../../components/specific/WhatsNew';
import heroSecImage from '../../../public_assets/hero_img1.png';
import CounterSection from '../../components/specific/CounterSection';
import mapBgImage from '../../../public_assets/map-bg.png';
import ourTeamImage from '../../components/layout/our_team.png';
import chooseUsImage from '../../assets/choose_us.png';
import contactUsAsset from '../../assets/contact_us.png';
const HomePage = () => {
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('');

  const handleContactChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactStatus('Success! We will be in touch soon.');
    setContactForm({ name: '', phone: '', email: '', message: '' });
    setTimeout(() => {
      setContactStatus('');
    }, 4000);
  };

  const servicesScrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = servicesScrollRef.current;
    if (!scrollContainer) return;

    let animationId;
    const scroll = () => {
      if (scrollContainer) {
        scrollContainer.scrollLeft += 1;
        // Reset scroll when reaching the halfway point (the duplicated set)
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => { animationId = requestAnimationFrame(scroll); };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    animationId = requestAnimationFrame(scroll);

    return () => {
      cancelAnimationFrame(animationId);
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
        scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  // Updated services to match the screenshot content
  const services = [
    {
      title: 'Corporate Services',
      description: 'Incorporation of company. Consultancy on Company Law matters. Planning for Mergers, Acquisitions, De-mergers, and Corporate re-organizations.',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
    },
    {
      title: 'Audit',
      description: 'Indepth study of existing systems, procedures and controls for proper understanding. Suggestions for improvement and strengthening..',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
    },
    {
      title: 'Corporate Finance',
      description: 'Preparations of Project Reports. Preparation of CMA data for bank loans. Private placement of shares, Inter-Corporate Deposit, Terms loans, working capital limits, etc',
      image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
    },
    {
      title: 'Income Tax',
      description: 'Consultancy on various intricate matters pertaining to Income tax. Effective Tax Management and Advisory Services. Tax Planning for Corporates and others...',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
    }
  ];

  const sectionStyle = {
    padding: 'var(--space-8) var(--space-4)',
    maxWidth: '1200px',
    margin: '0 auto',
    textAlign: 'center'
  };

  const sectionHeadingStyle = {
    color: 'var(--text-primary)',
    marginBottom: 'var(--space-6)',
    fontSize: 'var(--text-2xl)',
    position: 'relative',
    display: 'inline-block'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>

      {/* 1. What's New (News Ticker) */}
      <NewsTicker />

      {/* 2. Hero Carousel */}
      <HeroCarousel />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
        {/* 3. About Us Section */}
        <div style={{
          backgroundColor: 'white',
          backgroundImage: `url(${mapBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          color: 'var(--text-primary)',
          position: 'relative',
          overflow: 'hidden',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>

          {/* Decorative Green Triangles (corners) */}
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '100px',
            height: '100px',
            backgroundColor: 'var(--brand-orange)', // Green accent
            transform: 'rotate(45deg)'
          }}></div>
          <div style={{
            position: 'absolute',
            bottom: '-50px',
            right: '5%',
            width: '150px',
            height: '100px',
            backgroundColor: 'var(--brand-orange)',
            transform: 'skewX(-45deg)'
          }}></div>

          <section id="about" style={{ ...sectionStyle, maxWidth: '1200px', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'var(--space-12)' }}>

            <h2 style={{ fontSize: '32px', marginBottom: 'var(--space-8)', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-primary)' }}>
              ABOUT <span style={{ color: 'var(--brand-orange)' }}>US</span>
              <div style={{
                width: '50px',
                height: '2px',
                backgroundColor: 'var(--brand-orange)',
                margin: '10px auto 0',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-4px',
                  left: '20px',
                  width: '10px',
                  height: '10px',
                  borderBottom: '2px solid var(--brand-orange)',
                  borderRight: '2px solid var(--brand-orange)',
                  transform: 'rotate(45deg)',
                  backgroundColor: 'white'
                }}></div>
              </div>
            </h2>

            <div style={{ display: 'flex', gap: 'var(--space-8)', textAlign: 'left', flexWrap: 'wrap', alignItems: 'center' }}>

              {/* Text Content */}
              <div style={{ flex: '1 1 500px' }}>
                <p style={{ marginBottom: 'var(--space-4)', fontSize: '15px', lineHeight: '1.6' }}>
                  <strong>ADS & CO</strong> is a chartered accountancy firm rendering comprehensive professional services which include audit, management consultancy, tax consultancy, accounting services, manpower management, secretarial services etc.
                </p>
                <p style={{ marginBottom: 'var(--space-6)', fontSize: '15px', lineHeight: '1.6' }}>
                  <strong>ADS & CO</strong> is a professionally managed firm. The team consists of distinguished chartered accountants, corporate financial advisors and tax consultants. The firm represents a combination of specialized skills, which are geared to offers sound financial advice and personalized proactive services. Those associated with the firm have regular interaction with industry and other professionals which enables the firm to keep pace with contemporary developments and to meet the needs of its clients.
                </p>

                <a href="/#about" style={{ textDecoration: 'none' }}>
                  <button style={{
                    backgroundColor: 'transparent',
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-primary)',
                    padding: '10px 24px',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = 'var(--color-primary)';
                    }}
                  >
                    READ MORE
                  </button>
                </a>
              </div>

              {/* Image Content */}
              <div style={{ flex: '1 1 400px', position: 'relative', zIndex: 1 }}>
                <div style={{
                  border: '4px solid var(--color-primary)',
                  padding: '4px',
                  backgroundColor: 'white'
                }}>
                  <div style={{
                    height: '300px',
                    backgroundColor: 'var(--neutral-gray-border)',
                    backgroundImage: `url(${heroSecImage})`, // Replaced placeholder with requested image
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}></div>
                </div>
              </div>

            </div>

          </section>
        </div>

        {/* NEW: Running Counter Section */}
        <CounterSection />

        {/* 4. Our Services Section */}
        <div style={{ backgroundColor: 'white', padding: '100px 0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <section id="services" className="services-container-mobile" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '40px', alignItems: 'center', padding: '0 20px' }}>

            {/* Left Column: Heading */}
            <div className="services-heading-mobile" style={{ flex: '0 0 300px' }}>
              <h2 style={{ fontSize: '42px', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-primary)', lineHeight: '1.2' }}>
                OUR <br /><span style={{ color: 'var(--brand-orange)' }}>SERVICES</span>
              </h2>
              <div style={{
                width: '60px',
                height: '4px',
                backgroundColor: 'var(--brand-orange)',
                marginTop: '20px',
                borderRadius: '2px'
              }}></div>
              <p style={{ marginTop: '24px', color: 'var(--neutral-gray)', fontSize: '16px', lineHeight: '1.6' }}>
                Swipe through our core offerings tailored to meet your comprehensive business and legal needs.
              </p>
            </div>

            {/* Right Column: Horizontal Scroll */}
            <div ref={servicesScrollRef} className="hide-scrollbar" style={{
              flex: '1',
              display: 'flex',
              overflowX: 'hidden',
              gap: '24px',
              paddingBottom: '20px'
            }}>
              {[...services, ...services].map((service, index) => (
                <div key={index} className="service-card-mobile" style={{
                  position: 'relative',
                  display: 'flex',
                  backgroundColor: 'var(--color-primary)',
                  color: 'white',
                  minWidth: '380px',
                  height: '280px',
                  overflow: 'hidden',
                  textAlign: 'left',
                  borderRadius: '8px',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                }}>
                  {/* Background Image with Gradient Overlay on the right */}
                  <div className="service-img-mobile" style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '60%',
                    height: '100%',
                    backgroundImage: `url(${service.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    zIndex: 1
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(to right, var(--color-primary) 0%, rgba(41,55,93,0.7) 40%, transparent 100%)'
                    }}></div>
                  </div>

                  {/* Text Content */}
                  <div className="service-text-mobile" style={{
                    position: 'relative',
                    zIndex: 2,
                    width: '60%',
                    padding: 'var(--space-6)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start'
                  }}>
                    <h3 style={{ fontSize: '18px', marginBottom: 'var(--space-3)' }}>{service.title}</h3>
                    <p style={{ fontSize: '13px', lineHeight: '1.6', marginBottom: 'var(--space-4)', color: 'rgba(255,255,255,0.9)' }}>
                      {service.description}
                    </p>

                    <div style={{ marginTop: 'auto' }}>
                      <a href="/#services" style={{ textDecoration: 'none' }}>
                        <button style={{
                          backgroundColor: 'transparent',
                          color: 'white',
                          border: '1px dashed rgba(255,255,255,0.5)',
                          padding: '6px 12px',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          transition: 'all 0.3s'
                        }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.backgroundColor = 'white';
                            e.currentTarget.style.color = 'var(--color-primary)';
                            e.currentTarget.style.border = '1px solid white';
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = 'white';
                            e.currentTarget.style.border = '1px dashed rgba(255,255,255,0.5)';
                          }}
                        >
                          Read more
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 5. Our Team and What's New Section (Side by Side) */}
        <div style={{ backgroundColor: 'white', padding: 'var(--space-12) var(--space-4)', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <section id="team" style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: 'var(--space-8)', flexWrap: 'wrap', alignItems: 'stretch' }}>

            <div style={{
              flex: '1 1 550px',
              backgroundColor: 'var(--brand-footer)',
              backgroundImage: `linear-gradient(135deg, rgba(15, 76, 129, 0.85) 0%, rgba(11, 31, 58, 0.95) 100%), url(${ourTeamImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              color: 'white',
              padding: '60px 40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              textAlign: 'left',
              boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
              borderRight: '1px solid rgba(255,255,255,0.1)',
              animation: 'boxPulse 3s infinite ease-in-out'
            }}>
              <style>
                {`
                @keyframes boxPulse {
                  0% { opacity: 1; box-shadow: 0 10px 30px rgba(0,0,0,0.15); }
                  50% { opacity: 0.85; box-shadow: 0 10px 40px rgba(245, 158, 11, 0.2); }
                  100% { opacity: 1; box-shadow: 0 10px 30px rgba(0,0,0,0.15); }
                }
              `}
              </style>
              <h2 style={{
                fontSize: '36px',
                fontWeight: 'bold',
                marginBottom: '30px',
                color: 'var(--brand-orange)'
              }}>
                <span style={{ color: 'white' }}>OUR</span> team is <span style={{ color: 'white' }}>OUR</span> priority
              </h2>

              <p style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '18px',
                lineHeight: '1.8',
                marginBottom: '30px',
                maxWidth: '500px'
              }}>
                Our dedicated team comprises of competent people with extensive knowledge and experience.<br /><br />Our professionalism and expertise help us to service our clients to their satisfaction.
              </p>

              <a href="/#team" style={{ textDecoration: 'none' }}>
                <button
                  onMouseEnter={(e) => { e.target.style.backgroundColor = 'white'; e.target.style.color = 'var(--brand-orange)'; }}
                  onMouseLeave={(e) => { e.target.style.backgroundColor = 'var(--brand-orange)'; e.target.style.color = 'white'; }}
                  style={{
                    backgroundColor: 'var(--brand-orange)',
                    color: 'white',
                    border: '2px solid var(--brand-orange)',
                    padding: '12px 30px',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}>
                  READ MORE
                </button>
              </a>
            </div>

            {/* Right Column: What's New (Live scrolling API integration) */}
            <WhatsNew />

          </section>
        </div>

        {/* 6. Why Choose Us Section */}
        <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* Background Gradient */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            background: 'radial-gradient(ellipse at 90% 50%, rgba(245, 158, 11, 0.18) 0%, rgba(15, 76, 129, 0.5) 45%, var(--color-primary) 100%)'
          }}></div>

          <section style={{ maxWidth: '1200px', margin: '0 auto', padding: 'var(--space-12) var(--space-4)', position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: '32px', marginBottom: '80px', textTransform: 'uppercase', letterSpacing: '2px', color: 'white', textAlign: 'center' }}>
              WHY <span style={{ color: 'var(--brand-orange)' }}>CHOOSE</span> US
              <div style={{ width: '50px', height: '2px', backgroundColor: 'white', margin: '10px auto 0', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-4px', left: '20px', width: '10px', height: '10px', borderBottom: '2px solid white', borderRight: '2px solid white', transform: 'rotate(45deg)', backgroundColor: 'transparent' }}></div>
              </div>
            </h2>

            <div style={{ display: 'flex', gap: 'var(--space-12)', flexWrap: 'wrap', alignItems: 'center' }}>
              {/* Left Column: Seamlessly Blended Image */}
              <div style={{ flex: '1 1 480px', display: 'flex', justifyContent: 'center' }}>
                <div style={{
                  position: 'relative',
                  borderRadius: '24px',
                  padding: '10px',
                  background: 'radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, rgba(15,76,129,0.5) 70%, transparent 100%)',
                  boxShadow: '0 0 60px rgba(0,0,0,0.3), 0 20px 40px rgba(0,0,0,0.4)',
                  transition: 'transform 0.4s ease'
                }}>
                  <img
                    src={chooseUsImage}
                    alt="Why Choose Us"
                    style={{
                      width: '100%',
                      maxWidth: '540px',
                      borderRadius: '20px',
                      display: 'block',
                      WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 60%, rgba(0,0,0,0.85) 82%, rgba(0,0,0,0) 100%)',
                      maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 60%, rgba(0,0,0,0.85) 82%, rgba(0,0,0,0) 100%)',
                      objectFit: 'cover'
                    }}
                  />
                  {/* Soft Vignette Overlay Blending Edges into Background */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    borderRadius: '24px',
                    background: 'radial-gradient(ellipse at center, transparent 50%, rgba(15,76,129,0.4) 78%, rgba(15,76,129,0.9) 100%)'
                  }}></div>
                </div>
              </div>

              {/* Right Column: Introductory Text + List */}
              <div style={{ flex: '1 1 450px', display: 'flex', flexDirection: 'column', gap: '24px', color: 'white' }}>
                <p style={{ fontSize: '20px', lineHeight: '1.6', margin: 0 }}>
                  Aside from the fact that we deal with every situation with practicality and common sense, we are also proud of the following:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  {[
                    'Affordable Services',
                    'Experienced & Trusted',
                    'Proven Track Record',
                    'Complete Ownership',
                    'Perfectionist Attitude',
                    'Passionate Team',
                    'Client-Centric Approach'
                  ].map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '16px', color: 'white', fontSize: '20px', fontWeight: 'bold' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'white', color: 'var(--brand-orange)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '16px', flexShrink: 0 }}>✓</div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* 7. Contact Us Section */}
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <section id="contact" style={{ maxWidth: '1200px', margin: '0 auto', padding: 'var(--space-12) var(--space-4)', position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: '32px', marginBottom: 'var(--space-10)', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-primary)', textAlign: 'center' }}>
              CONTACT <span style={{ color: 'var(--brand-orange)' }}>US</span>
              <div style={{ width: '50px', height: '2px', backgroundColor: 'var(--brand-orange)', margin: '10px auto 0', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-4px', left: '20px', width: '10px', height: '10px', borderBottom: '2px solid var(--brand-orange)', borderRight: '2px solid var(--brand-orange)', transform: 'rotate(45deg)', backgroundColor: 'var(--neutral-bg-offwhite)' }}></div>
              </div>
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start', width: '100%' }}>
              {/* Left Side: Contact Form */}
              <div style={{ width: '100%' }}>
                <form onSubmit={handleContactSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '26px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '16px', fontWeight: '500', color: '#4B5563' }}>Name<span style={{ color: '#EF4444', marginLeft: '2px' }}>*</span></label>
                    <input type="text" name="name" value={contactForm.name} onChange={handleContactChange} required style={{ width: '100%', boxSizing: 'border-box', padding: '14px 18px', fontSize: '16px', border: '1px solid #D1D5DB', borderRadius: '10px', outline: 'none', backgroundColor: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', transition: 'border-color 0.2s' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '16px', fontWeight: '500', color: '#4B5563' }}>Phone<span style={{ color: '#EF4444', marginLeft: '2px' }}>*</span></label>
                    <input type="tel" name="phone" value={contactForm.phone} onChange={handleContactChange} required style={{ width: '100%', boxSizing: 'border-box', padding: '14px 18px', fontSize: '16px', border: '1px solid #D1D5DB', borderRadius: '10px', outline: 'none', backgroundColor: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', transition: 'border-color 0.2s' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '16px', fontWeight: '500', color: '#4B5563' }}>Email<span style={{ color: '#EF4444', marginLeft: '2px' }}>*</span></label>
                    <input type="email" name="email" value={contactForm.email} onChange={handleContactChange} required style={{ width: '100%', boxSizing: 'border-box', padding: '14px 18px', fontSize: '16px', border: '1px solid #D1D5DB', borderRadius: '10px', outline: 'none', backgroundColor: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', transition: 'border-color 0.2s' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '16px', fontWeight: '500', color: '#4B5563' }}>Message</label>
                    <textarea rows="5" name="message" value={contactForm.message} onChange={handleContactChange} style={{ width: '100%', boxSizing: 'border-box', padding: '14px 18px', fontSize: '16px', border: '1px solid #D1D5DB', borderRadius: '10px', resize: 'vertical', outline: 'none', backgroundColor: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', minHeight: '140px', transition: 'border-color 0.2s' }}></textarea>
                  </div>
                  {contactStatus && <div style={{ color: contactStatus.includes('Success') ? '#10B981' : '#EF4444', textAlign: 'center', fontWeight: '600' }}>{contactStatus}</div>}
                  <div style={{ textAlign: 'left', marginTop: '16px' }}>
                    <button type="submit"
                      onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--brand-orange)'; e.target.style.borderColor = 'var(--brand-orange)'; }}
                      onMouseLeave={(e) => { e.target.style.backgroundColor = 'var(--brand-navy)'; e.target.style.borderColor = 'var(--brand-navy)'; }}
                      style={{
                        backgroundColor: 'var(--brand-navy)',
                        color: 'white',
                        border: '2px solid var(--brand-navy)',
                        padding: '12px 48px',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontSize: '16px',
                        boxShadow: '0 4px 12px rgba(15, 76, 129, 0.25)',
                        transition: 'all 0.3s ease'
                      }}>Submit</button>
                  </div>
                </form>
              </div>

              {/* Right Side: Perfectly Aligned Contact Us Image */}
              <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '32px' }}>
                <div style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '620px',
                  borderRadius: '24px',
                  padding: '8px',
                  background: 'radial-gradient(circle at center, rgba(255,255,255,0.9) 0%, rgba(248,249,250,0.5) 70%, transparent 100%)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.08), 0 5px 15px rgba(0,0,0,0.04)'
                }}>
                  <img 
                    src={contactUsAsset} 
                    alt="Contact Us" 
                    style={{ 
                      width: '100%', 
                      maxWidth: '650px', 
                      borderRadius: '20px', 
                      display: 'block',
                      objectFit: 'cover',
                      WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 70%, rgba(0,0,0,0.85) 86%, rgba(0,0,0,0) 100%)',
                      maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 70%, rgba(0,0,0,0.85) 86%, rgba(0,0,0,0) 100%)'
                    }} 
                  />
                  {/* Soft Vignette Glow to Blend Edges */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    borderRadius: '24px',
                    background: 'radial-gradient(ellipse at center, transparent 50%, rgba(248,249,250,0.3) 78%, rgba(248,249,250,0.85) 100%)'
                  }}></div>
                </div>
              </div>
            </div>
          </section>
        </div>

      </div>

    </div>
  );
};

export default HomePage;
