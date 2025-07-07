import React from 'react';

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: '#2c2c2c',
        color: '#bbb',
        padding: '20px 15px',
        width: '100%',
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
          <div
            style={{ letterSpacing: '30px' }}
            className="col-md-6 col-sm-12 text-center mb-3 mb-md-0"
          >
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
              src="/img/thumbnail-7.jpg"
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
