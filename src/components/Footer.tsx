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
        <li><a href="#accessories">Accessories</a></li>
      </ul>
      
      <ul className="helpful-links">
        <li><h3>Helpful Links</h3></li>
        <li><Link to="/">Home</Link></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
      
      <ul className="patners">
        <li><h3>Partners</h3></li>
        <li><a href="#">Zara</a></li>
        <li><a href="#">Pantaloons</a></li>
        <li><a href="#">Levis</a></li>
        <li><a href="#">Ucb</a></li>
        <li><a href="#">+ Many More</a></li>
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