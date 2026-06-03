import React, { useState } from 'react';

function Header({ cartCount, onCartOpen }) {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
    
      {/* =========================
          TOP STRIP
      ========================= */}

      <div className="top-strip">

        <div className="container top-strip-content">

          {/* PROMO */}
          <div className="promo-text">
            Get 5% Off your first order,
            <span> Promo: ORDER5</span>
          </div>

          {/* LOCATION */}
          <div className="location-box">

            <i className="fa-solid fa-location-dot"></i>

            <span>
              Regent Street, A4, A4201, London
            </span>

            <a href="/">
              Change Location
            </a>

          </div>

          {/* CART */}
          <div className="top-cart-box">

            <div className="cart-left">
              <i className="fa-solid fa-basket-shopping"></i>
            </div>

            <div className="cart-center">
              <span>23 Items</span>
              <span>GBP 79.89</span>
            </div>

            <div className="cart-right">
              <i className="fa-solid fa-chevron-down"></i>
            </div>

          </div>

        </div>

      </div>

      {/* =========================
          MAIN HEADER
      ========================= */}

      <header className="main-header">

        <div className="container header-container">

          {/* LOGO */}
          <a href="/" className="logo-container">

            <h1 className="brand-logo">
              Order<span>UK</span>
            </h1>

          </a>

          {/* NAVIGATION */}

          <nav>

            <ul
              className={`nav-menu ${mobileMenuOpen ? 'mobile-open' : ''}`}
            >

              <li>
                <a
                  href="#"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#offers"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Special Offers
                </a>
              </li>

              <li>
                <a
                  href="#menu-burgers"
                  className="nav-link active"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Restaurants
                </a>
              </li>

              <li>
                <a
                  href="#info"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Track Order
                </a>
              </li>

            </ul>

          </nav>

          {/* HEADER ACTIONS */}

          <div className="header-actions">

            {/* LOGIN BUTTON */}

            <button className="login-btn">

              <i className="fa-solid fa-circle-user"></i>

              Login/Signup

            </button>

            {/* MOBILE MENU BUTTON */}

            <button
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >

              <i
                className={`fa-solid ${
                  mobileMenuOpen
                    ? 'fa-xmark'
                    : 'fa-bars'
                }`}
              ></i>

            </button>

          </div>

        </div>

      </header>

    </>
  );
}

export default Header;