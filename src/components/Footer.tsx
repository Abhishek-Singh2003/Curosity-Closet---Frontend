import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer>
      <ul className="online-store">
        <li><h3>Online Store</h3></li>
        <li><Link to="/mens">Men's Clothing</Link></li>
        <li><Link to="/womens">Women's Clothing</Link></li>
        <li><Link to="/childrens">Children's Clothing</Link></li>
        <li><Link to="/accessories">Accessories</Link></li>
      </ul>
      
      <ul className="helpful-links">
        <li><h3>Helpful Links</h3></li>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/">About</Link></li>
        <li><Link to="/">Contact</Link></li>
      </ul>
      
      <ul className="patners">
        <li><h3>Partners</h3></li>
        <li><span style={{ cursor: 'default' }}>Zara</span></li>
        <li><span style={{ cursor: 'default' }}>Pantaloons</span></li>
        <li><span style={{ cursor: 'default' }}>Levis</span></li>
        <li><span style={{ cursor: 'default' }}>Ucb</span></li>
        <li><span style={{ cursor: 'default' }}>+ Many More</span></li>
      </ul>
      
      <ul className="address">
        <li><h3>Address</h3></li>
        <li>Building 101</li>
        <li>Central Avenue</li>
        <li>486001</li>
        <li>Rewa (M.P)</li>
      </ul>
    </footer>
  );
};

export default Footer;