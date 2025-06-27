import React, { useState, useEffect } from 'react';

const Footer = () => {
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const scrollPosition = window.innerHeight + window.scrollY;
      setShowFooter(scrollHeight - scrollPosition < 100);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100vw',
        backgroundColor: '#2c2c2c',
        color: '#bbb',
        zIndex: 1,
        transform: showFooter ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 0.3s ease-in-out',
        padding: '20px 15px',
      }}
    >
      <div className="container-fluid">
        <div className="row align-items-center justify-content-between">
          {/* Logo */}
          <div className="col-md-3 col-sm-12 text-center text-md-left mb-3 mb-md-0">
            <img
              src="/img/logo/H-logo.png"
              alt="Harmony Logo"
              style={{ maxWidth: '150px' }}
            />
          </div>

          {/* Social Links */}
          <div style={{ letterSpacing: '30px' }} className="col-md-6 col-sm-12 text-center mb-3 mb-md-0">
            <a href="#" className="mx-2" style={{ color: '#bbb' }} aria-label="Facebook">
              <i className="fa fa-facebook fa-lg"></i>
            </a>
            <a href="#" className="mx-2" style={{ color: '#bbb' }} aria-label="Twitter">
              <i className="fa fa-twitter fa-lg"></i>
            </a>
            <a href="#" className="mx-2" style={{ color: '#bbb' }} aria-label="LinkedIn">
              <i className="fa fa-linkedin fa-lg"></i>
            </a>
            <a href="#" className="mx-2" style={{ color: '#bbb' }} aria-label="Instagram">
              <i className="fa fa-instagram fa-lg"></i>
            </a>
          </div>

          {/* Payment Icons */}
          <div className="col-md-3 col-sm-12 text-center text-md-right">
            <img
              src='/img/thumbnail-7.jpg'
              alt="Visa"
              style={{ height: '24px', marginLeft: '10px' }}
            />
            <img
              src="/img/thumbnail-8.jpg"
              alt="Mastercard"
              style={{ height: '24px', marginLeft: '10px' }}
            />
          </div>
        </div>

        {/* Bottom Text */}
        <div className="row mt-3 border-top border-secondary pt-2">
          <div className="col text-center">
            <small>
              &copy; 2024 All rights reserved.{' '}
              <a href="#" style={{ color: '#bbb' }}>
                HARMONY
              </a>
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
