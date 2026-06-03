import React from 'react';

function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        {/* Info Left */}
        <div className="hero-info">
          <span className="hero-tag">I'm lovin' it</span>
          <h2 className="hero-title">McDonald's East London</h2>
          
          <div className="hero-meta">
            <div className="meta-item">
              <i className="fa-solid fa-receipt"></i> Minimum Order: £10.00
            </div>
            <div className="meta-item">
              <i className="fa-solid fa-motorcycle"></i> Delivery in 20-30 mins
            </div>
          </div>
        </div>

        {/* Image Right with Rating Overlay */}
        <div className="hero-image-container">
          <img src="assets/hero_meal.png" alt="McDonald's delicious meal: burger, fries, and drink" id="hero-img" />
          {/* Floating Rating Card */}
          <div className="hero-rating-card">
            <span className="hero-rating-num">3.4</span>
            <div className="hero-rating-stars">
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-regular fa-star"></i>
            </div>
            <span className="hero-rating-count">1,360 reviews</span>
          </div>
        </div>
      </div>

      {/* Banner bottom open indicator */}
      <div className="hero-open-tag">
        <i className="fa-solid fa-circle-check"></i> Open until 03:00 AM
      </div>
    </section>
  );
}

export default Hero;
