import React from 'react';
import './footer.css';
import { FaTwitter, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">
          <img src="/divine-gate.png" alt="divine-gate Logo" className="logo-icon" />
          <h2>DIVINE-GATE<br /><span>ALUMINIUM PRODUCT LTD</span></h2>
        </div>
        <div className="social-icons">
          <FaTwitter />
          <FaFacebookF />
          <FaInstagram />
          <FaYoutube />
        </div>
      </div>
      <hr />
      <div className="footer-content">
        <div className="footer-section">
          <h3>Head Office:</h3>
          <p>Km 3 Aba-Enugu Express Road,<br />
           Osisioma-Aba,<br />
            Abia State, Nigeria.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>About Us</li>
            <li>Manufacturing</li>
            <li>Industries</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Important Links</h3>
          <ul>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p><strong>Email:</strong><br /> info@divinegate-aluminium.com<br/>
info-phc@divinegate-aluminium.com</p>
          <p><strong>Call us:</strong><br /> +234 070 307 84193</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
