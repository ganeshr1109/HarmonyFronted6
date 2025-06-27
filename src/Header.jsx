import React, { useEffect, useState } from 'react';
import './App.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStateContext } from "./context/StateContext.jsx";
import { AiOutlineShopping, AiOutlineUser, AiOutlineLogout } from 'react-icons/ai';
import Cart from './Cart';
import Swal from 'sweetalert2';


function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const { showCart, setShowCart, totalQuantity } = useStateContext();

  const [hideHeaderTop, setHideHeaderTop] = useState(false);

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

  // 🔒 Logout Function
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
      Swal.fire('Logged out!', 'You have been logged out.', 'success').then(() => {
        window.location.href = '/login';
      });
    }
  });
};


  return (
    <header>
      {/* Header Top */}
      <div className={`header-top ${hideHeaderTop ? 'hidden' : ''}`}>
        <div className="content-margins">
          <div className="row">
            <div className="col-md-5 hidden-xs hidden-sm">
              <div className="entry"><b>contact us:</b> <a href="tel:+35235551238745">-----------</a></div>
              <div className="entry"><b>email:</b> <a href="mailto:office@exzo.com">------------</a></div>
            </div>
            <div className="col-md-7 col-md-text-right">
              <div className="entry">
                <a className="open-popup" data-rel="1"><b></b></a>&nbsp;&nbsp;
                <a className="open-popup" data-rel="2"><b></b></a>
              </div>
              <div className="hamburger-icon">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header Bottom */}
      <div className="header-bottom">
        <div className="content-margins">
          <div className="row">
            <div className="col-xs-3 col-sm-1">
              <Link id="logo" to="/">
                <img src="/img/logo/logo.png" alt="logo" style={{ height: "53px", width: "165px" }} />
              </Link>
            </div>

            <div className="col-xs-9 col-sm-11 text-right">
              <div className="nav-wrapper">
                <div className="nav-close-layer"></div>
                <nav>
                  <ul>
                    <li className={currentPath === '/' ? 'active' : ''}>
                      <Link to="/">Home</Link>
                    </li>
                    <li className={currentPath === '/About' ? 'active' : ''}>
                      <Link to="/About">about us</Link>
                    </li>
                    <li className={`megamenu-wrapper ${currentPath === '/Product' ? 'active' : ''}`}>
                      <Link to="/Product">products</Link>
                    </li>
                    <li className={currentPath === '/Contact' ? 'active' : ''}>
                      <Link to="/Contact">Contact</Link>
                    </li>

                    {/* Cart Icon */}
                    <li>
                      <a type="button" className="cart-icon" onClick={() => setShowCart(true)}>
                        <AiOutlineShopping size={22} />
                        <span className="cart-item-qty">{totalQuantity}</span>
                      </a>
                      {showCart && <Cart />}
                    </li>

                    {/* Profile Icon */}
                    <li>
                      <a type="button" className="profile-icon" onClick={() => navigate('/Profile')}>
                        <AiOutlineUser size={22} />
                      </a>
                    </li>

                    {/* Logout Icon */}
                    <li>
                      <a type="button" className="logout-icon" onClick={handleLogout}>
                        <AiOutlineLogout size={22} />
                      </a>
                    </li>
                  </ul>

                  <div className="navigation-title">
                    Navigation
                    <div className="hamburger-icon active">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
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
