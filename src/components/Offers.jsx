import React from 'react';

function Offers() {

  const offers = [
    {
      id: 1,
      title: 'First Order Discount',
      discount: '-20%',
      image:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
    },

    {
      id: 2,
      title: 'Vegan Discount',
      discount: '-20%',
      image:
        'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=1200&auto=format&fit=crop',
    },

    {
      id: 3,
      title: 'Free Ice Cream Offer',
      discount: '-100%',
      image:
        'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (

    <section className="offers-section" id="offers">

      <div className="container">

      
        {/* OFFERS GRID */}

        <div className="offers-grid">

          {offers.map((offer) => (

            <div className="offer-card" key={offer.id}>

              {/* IMAGE */}

              <img
                src={offer.image}
                alt={offer.title}
                className="offer-img"
              />

              {/* OVERLAY */}

              <div className="offer-overlay">

                {/* DISCOUNT BADGE */}

                <div className="offer-tag">
                  {offer.discount}
                </div>

                {/* RESTAURANT NAME */}

                <p className="offer-restaurant">
                  McDonald's East London
                </p>

                {/* TITLE */}

                <h3 className="offer-title">
                  {offer.title}
                </h3>

                {/* PLUS BUTTON */}

                <div className="offer-plus">
                  +
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Offers;