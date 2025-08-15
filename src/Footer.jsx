import React from 'react';
import './Footer.css';
import { FaEnvelope } from 'react-icons/fa6';
import { FaFileContract, FaLock, FaMoneyBillAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const goToPrivacy = () => {
    navigate('/privacy');
  };
  const goToRefundPolicy = () => {
    navigate('/RefundPolicy');
  };
   const goToTandP = () => {
    navigate('/TandP');
  };

  return (
    <footer className="footer-section container-fluid" id="contact">
      <div className="row footer-row" style={{ padding: '0 15px', display: 'flex', flexWrap: 'nowrap' }}>
        {/* Address Left */}
        <div
          className="col-md-6 col-lg-5 col-xs-12 padded-class footer-left"
          style={{ marginLeft: '55px', marginRight: '80px', textAlign: 'left' }}
        >
          <h4 className="footer-title">Contact Us</h4>
          <p className="footer-address">
            YALAMANCHILI ELECTRICALS PRIVATE LIMITED<br />
            2nd Floor, 17, IIT Colony 1st Main Road, Varma Nursing<br />
            Home & Research Centre, Pallikaranai, Chennai,<br />
            Tamil Nadu, 600100, India
          </p>
          <p className="footer-item">
            <FaEnvelope className="footer-icon" />
            <a href="mailto:harmony@yalamanchili.in">harmony@yalamanchili.in</a>
          </p>
          <ul className="footer-links">
            <li>
              <FaFileContract className="footer-icon" />
              <a onClick={goToTandP}>Terms and Condition</a>
            </li>
            <li>
              <FaLock className="footer-icon" />
              <a onClick={goToPrivacy} style={{ cursor: 'pointer' }}>Privacy Policy</a>
            </li>
            <li>
              <FaMoneyBillAlt className="footer-icon" />
              <a onClick={goToRefundPolicy} >Refund Policy</a>
            </li>
          </ul>
        </div>

        {/* Map Right */}
        <div className="col-md-6 col-lg-7 col-xs-12 padded-class footer-right" style={{ maxWidth: '850px' }}>
        
          <iframe  
          title="Google Map"
           src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7777.032477269655!2d80.203559!3d12.938784!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525c35cf23c0ad%3A0x6fe3aba9933b0347!2sIIT%20Colony%2C%20Pallikaranai%2C%20Chennai%2C%20Tamil%20Nadu%20600100%2C%20India!5e0!3m2!1sen!2sus!4v1752294321522!5m2!1sen!2sus" 
           width="100%" 
          height="450"
           style={{ border: 0, height: '450px', width: '100%' }}
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade"
            ></iframe>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
