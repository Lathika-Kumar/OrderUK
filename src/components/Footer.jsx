import React, { useState } from 'react';

function Footer({ onSubscribe }) {

  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {

    e.preventDefault();

    if(email){

      if(onSubscribe){
        onSubscribe(email);
      }

      setEmail('');
    }
  };

  return (

    <footer
      className="main-footer"
      id="contact"
    >

      {/* TOP SECTION */}

      <div className="container footer-top">

        {/* BRAND */}

        <div className="footer-brand">

          <h2 className="brand-logo">

            Order<span>UK</span>

          </h2>

          <div className="store-buttons">

            <a href="#">

              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
                className="store-btn"
              />

            </a>

            <a href="#">

              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="store-btn"
              />

            </a>

          </div>

          <p className="footer-company-text">

            Company # 490039-445,
            Registered with House of companies.

          </p>

        </div>

        {/* NEWSLETTER */}

        <div className="footer-newsletter">

          <h4>

            Get Exclusive Deals in your Inbox

          </h4>

          <form
            className="newsletter-form"
            onSubmit={handleSubmit}
          >

            <input
              type="email"
              placeholder="youremail@gmail.com"
              className="newsletter-input"
              value={email}
              onChange={(e)=>
                setEmail(e.target.value)
              }
              required
            />

            <button
              type="submit"
              className="newsletter-btn"
            >

              Subscribe

            </button>

          </form>

          <p className="newsletter-desc">

            we wont spam,
            read our email policy

          </p>

          {/* SOCIAL */}

          <div className="social-links">

            <a
              href="#"
              className="social-icon"
            >

              <i className="fa-brands fa-facebook-f"></i>

            </a>

            <a
              href="#"
              className="social-icon"
            >

              <i className="fa-brands fa-instagram"></i>

            </a>

            <a
              href="#"
              className="social-icon"
            >

              <i className="fa-brands fa-tiktok"></i>

            </a>

            <a
              href="#"
              className="social-icon"
            >

              <i className="fa-brands fa-snapchat"></i>

            </a>

          </div>

        </div>

        {/* LINKS */}

        <div className="footer-links">

          {/* LEGAL */}

          <div className="links-col">

            <h4>

              Legal Pages

            </h4>

            <ul className="links-list">

              <li>
                <a href="#">
                  Terms and conditions
                </a>
              </li>

              <li>
                <a href="#">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#">
                  Cookies
                </a>
              </li>

              <li>
                <a href="#">
                  Modern Slavery Statement
                </a>
              </li>

            </ul>

          </div>

          {/* IMPORTANT */}

          <div className="links-col">

            <h4>

              Important Links

            </h4>

            <ul className="links-list">

              <li>
                <a href="#">
                  Get Help
                </a>
              </li>

              <li>
                <a href="#">
                  Add your Restaurant
                </a>
              </li>

              <li>
                <a href="#">
                  Sign up to Deliver
                </a>
              </li>

              <li>
                <a href="#">
                  Create a Business Account
                </a>
              </li>

            </ul>

          </div>

        </div>

      </div>

      {/* BOTTOM */}

      <div className="footer-bottom">

        <div className="container footer-bottom-content">

          <p>

            Order.uk Copyright 2024,
            All Rights Reserved.

          </p>

          <div className="footer-bottom-links">

            <a href="#">
              Privacy Policy
            </a>

            <a href="#">
              Terms
            </a>

            <a href="#">
              Pricing
            </a>

            <a href="#">
              Do not sell or share
              my personal information
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;