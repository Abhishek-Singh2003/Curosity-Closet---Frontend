import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { isLoggedIn } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleAccessoriesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (location.pathname !== '/home') {
      window.location.href = '/home#accessories';
    } else {
      const element = document.getElementById('accessories');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div id="top-bar">
      <div className="logo">
        <Link to={isLoggedIn ? "/home" : "/login"}>
          <h4><span>CURIOSITY</span> CLOSET</h4>
        </Link>
      </div>
      
      <ul className={`nav-links ${isMenuOpen ? 'nav-active' : ''}`}>
        <li>
          <Link 
            to="/home" 
            className={isActive('/home') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
        </li>
        <li>
          <Link 
            to="/mens" 
            className={isActive('/mens') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Men's
          </Link>
        </li>
        <li>
          <Link 
            to="/womens" 
            className={isActive('/womens') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Women's
          </Link>
        </li>
        <li>
          <Link 
            to="/childrens" 
            className={isActive('/childrens') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Children's
          </Link>
        </li>
        <li>
          <a 
            href="#accessories"
            onClick={handleAccessoriesClick}
          >
            Accessories
          </a>
        </li>
      </ul>
      
      <div className="icons">
        <i 
          className={isDarkMode ? 'fa fa-sun-o' : 'fa fa-moon-o'} 
          onClick={toggleTheme}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          style={{ cursor: 'pointer' }}
        ></i>
        <div className="cart" id="cartIcon">
          <Link to="/cart">
            <i className="fa fa-shopping-cart">
              {cartCount > 0 && <span id="cart-count">{cartCount}</span>}
            </i>
          </Link>
        </div>
        <div className="user-menu-container" ref={userMenuRef}>
          <i className="fa fa-user-circle-o" onClick={toggleUserMenu}></i>
          {isUserMenuOpen && (
            <div className="user-dropdown">
              <Link to="/profile" onClick={() => setIsUserMenuOpen(false)}>
                <i className="fa fa-user"></i> My Profile
              </Link>
              <Link to="/order-history" onClick={() => setIsUserMenuOpen(false)}>
                <i className="fa fa-shopping-bag"></i> Order History
              </Link>
            </div>
          )}
        </div>
        <div className={`burger ${isMenuOpen ? 'toggle' : ''}`} onClick={toggleMenu}>
          <div className="line1"></div>
          <div className="line2"></div>
          <div className="line3"></div>
        </div>
      </div>
    </div>
  );
};

export default Header;