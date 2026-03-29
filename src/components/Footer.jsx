import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer animate-fade-in" style={{ animationDelay: '1.5s' }}>
      <div className="footer-divider"></div>
      <p className="footer-tagline">
        Beauty &bull; Self-Care &bull; Radiant Skin
      </p>
      <p className="footer-brand">GOSSIP GLOW MACAU</p>
      <p className="footer-copyright">
        &copy; {new Date().getFullYear()} Gossip Glow Macau. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
