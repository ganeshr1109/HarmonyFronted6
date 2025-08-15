import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStateContext } from "./context/StateContext.jsx";
import { AiOutlineShopping, AiOutlineUser, AiOutlineLogout } from 'react-icons/ai';
import Swal from 'sweetalert2';
import './Header.css';

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const { cartItems } = useStateContext();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsLoggedIn(!!user);
  }, [location]);

  const handleLogout = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will be logged out!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, logout!'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        Swal.fire('Logged out!', 'You have been logged out.', 'success').then(() => {
          window.location.href = '/login';
        });
      }
    });
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header>
      <div className="header-main">
        {/* Left: Logo */}
        <div className="header-left">
          <Link id="logo" to="/">
            <img src="/img/logo/logo.png" alt="logo" />
          </Link>
        </div>

        {/* Center: Nav Links + Icons */}
        <nav className={`main-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <ul className="nav-list">
            <li className={currentPath === '/' ? 'active' : ''}>
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>HOME</Link>
            </li>
            <li className={currentPath === '/About' ? 'active' : ''}>
              <Link to="/About" onClick={() => setMobileMenuOpen(false)}>ABOUT US</Link>
            </li>
            <li className={currentPath === '/Product' ? 'active' : ''}>
              <Link to="/Product" onClick={() => setMobileMenuOpen(false)}>PRODUCTS</Link>
            </li>
            <li className={currentPath === '/Contact' ? 'active' : ''}>
              <Link to="/Contact" onClick={() => setMobileMenuOpen(false)}>CONTACT</Link>
            </li>

           <li
  className={`icon-item ${currentPath === '/cart' ? 'active' : ''}`}
  onClick={() => {
    navigate('/cart');
    setMobileMenuOpen(false);
  }}
>
  <AiOutlineShopping size={22} />
  <span className="cart-item-qty">
    {cartItems.length}
  </span>
</li>




<li className={`icon-item ${currentPath === '/Profile' ? 'active' : ''}`} onClick={() => { navigate('/Profile'); setMobileMenuOpen(false); }}>
  <AiOutlineUser size={22} />
</li>

            {isLoggedIn && (
              <li className="icon-item" onClick={handleLogout}>
                <AiOutlineLogout size={22} />
              </li>
            )}
          </ul>
        </nav>

        {/* Hamburger Icon */}
        <div className="hamburger-icon" onClick={toggleMobileMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}

export default Header;
