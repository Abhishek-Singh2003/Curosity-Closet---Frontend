import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li>
          <Link 
            to="/" 
            className={isActive('/') ? 'active' : ''}
          >
            Home
          </Link>
        </li>
        <li>
          <Link 
            to="/mens" 
            className={isActive('/mens') ? 'active' : ''}
          >
            Men's
          </Link>
        </li>
        <li>
          <Link 
            to="/womens" 
            className={isActive('/womens') ? 'active' : ''}
          >
            Women's
          </Link>
        </li>
        <li>
          <Link 
            to="/childrens" 
            className={isActive('/childrens') ? 'active' : ''}
          >
            Children's
          </Link>
        </li>
        <li>
          <Link 
            to="/accessories" 
            className={isActive('/accessories') ? 'active' : ''}
          >
            Accessories
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;