import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStateContext } from "./context/StateContext.jsx";
import { AiOutlineShopping, AiOutlineUser, AiOutlineLogout } from 'react-icons/ai';
import Cart from './Cart';
import Swal from 'sweetalert2';
import './Header.css';

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const { showCart, setShowCart, cartItems } = useStateContext();

  const [hideHeaderTop, setHideHeaderTop] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsLoggedIn(!!user);
  }, [location]);

  useEffect(() => {
    let lastScroll = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const screenHeight = window.innerHeight;
      const isInTop10Percent = currentScroll < screenHeight * 0.1;

      if (!isInTop10Percent && currentScroll > lastScroll) {
        setHideHeaderTop(true);
      } else if (isInTop10Percent) {
        setHideHeaderTop(false);
      }

      lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      <div className="header-bottom">
        <div className="content-margins">
          <div className="row">
            <div className="col-xs-6 col-sm-1">
              <Link id="logo" to="/">
                <img src="/img/logo/logo.png" alt="logo" style={{ height: "53px", width: "165px" }} />
              </Link>
            </div>

            <div className="col-xs-6 col-sm-11 text-right">
              <div className="nav-wrapper">
                <div className="nav-close-layer"></div>

                {/* Hamburger for mobile */}
                <div className="hamburger-icon" onClick={toggleMobileMenu}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                {/* Navigation */}
                <nav className={mobileMenuOpen ? 'mobile-open' : ''}>
                  <ul>
                    <li className={currentPath === '/' ? 'active' : ''}>
                      <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                    </li>
                    <li className={currentPath === '/About' ? 'active' : ''}>
                      <Link to="/About" onClick={() => setMobileMenuOpen(false)}>about us</Link>
                    </li>
                    <li className={`megamenu-wrapper ${currentPath === '/Product' ? 'active' : ''}`}>
                      <Link to="/Product" onClick={() => setMobileMenuOpen(false)}>products</Link>
                    </li>
                    <li className={currentPath === '/Contact' ? 'active' : ''}>
                      <Link to="/Contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                    </li>

                    {/* Cart */}
                    <li>
                     <a
  className="cart-icon"
  onClick={() => {
    setShowCart(false); // optional if not needed anymore
    navigate('/cart');
    setMobileMenuOpen(false); // close mobile menu if open
  }}
>
  <AiOutlineShopping size={22} />
  <span className="cart-item-qty">{cartItems.length}</span>
</a>


                    </li>

                    {/* Profile */}
                    <li>
                      <a className="profile-icon" onClick={() => {
                        navigate('/Profile');
                        setMobileMenuOpen(false);
                      }}>
                        <AiOutlineUser size={22} />
                      </a>
                    </li>

                    {/* Logout */}
                    {isLoggedIn && (
                      <li>
                        <a className="logout-icon" onClick={handleLogout}>
                          <AiOutlineLogout size={22} />
                        </a>
                      </li>
                    )}
                  </ul>

                  <div className="navigation-title">Navigation</div>
                </nav>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="header-search-wrapper">
            <div className="header-search-content">
              <div className="container-fluid">
                <div className="row">
                  <div className="col-sm-8 col-sm-offset-2 col-lg-6 col-lg-offset-3">
                    <form>
                      <div className="search-submit">
                        <i className="fa fa-search" aria-hidden="true"></i>
                        <input type="submit" />
                      </div>
                      <input className="simple-input style-1" type="text" placeholder="Enter keyword" />
                    </form>
                  </div>
                </div>
              </div>
              <div className="button-close"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
