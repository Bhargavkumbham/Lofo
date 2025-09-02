import React from 'react';
import './Footer.css';     
function Footer({ contactEmail }) {
  return (
    <footer>
      <p>Contact us: {contactEmail}</p>
      <p>© 2025 Lofo Inc.</p>
    </footer>
  );
}
export default Footer;