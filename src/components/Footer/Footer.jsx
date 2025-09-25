import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>TrendPulse</h3>
          <p>Real-time social media intelligence platform helping businesses stay ahead of viral trends and emerging conversations.</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#platforms">Platforms</a></li>
            <li><a href="#ai">AI Capabilities</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: hello@trendpulse.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <div className="social-links">
            <a href="#">📘</a>
            <a href="#">🐦</a>
            <a href="#">📷</a>
            <a href="#">💼</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 TrendPulse. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;