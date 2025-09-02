import React from 'react';
import './Header.css';

function Header(props) {
  return (
    <header>
      <nav className="navbar">
        <div className="logo">{props.brandName}</div>
        <ul className="nav-menu">
          <li>Home</li>
          <li>Features</li>
          <li>How It Works</li>
          <li>Pricing</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}
export default Header;