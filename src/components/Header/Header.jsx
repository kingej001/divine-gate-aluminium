import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo Section */}
        <div className="logo-wrapper">
          <img src="/divine-gate.png" alt="Hardin Logo" className="logo-icon" />
          <div className="logo-text">
            <span className="logo-main">DIVINE-GATE</span>
            <span className="logo-sub">ALUMINIUM PRODUCT LTD</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="nav">
          <div className="nav-item dropdown">About us ▾</div>
          <div className="nav-item dropdown">Manufacturing ▾</div>
          <div className="nav-item">Industries</div>
          <a href="#" className="nav-button">
            Contact us
            <span className="nav-button-icon">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
