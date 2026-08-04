import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-content">
        <p className="footer-text">© {currentYear} Portfolio của Hoàng Văn Trung — Business Analyst.</p>
      </div>
    </footer>
  );
};

export default Footer;