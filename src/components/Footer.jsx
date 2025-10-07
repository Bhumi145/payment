import React from 'react';

const Footer = () => {
  return (
    <footer id="contact">
      <div className="footer-container">
        <div className="footer-grid">
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Contact Us</h3>
            <p>Email: info@razorpaydemo.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Social Links</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: '#60a5fa' }}>Facebook</a>
              <a href="#" style={{ color: '#60a5fa' }}>Twitter</a>
              <a href="#" style={{ color: '#60a5fa' }}>LinkedIn</a>
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>About</h3>
            <p>© 2023 Razorpay Demo. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
