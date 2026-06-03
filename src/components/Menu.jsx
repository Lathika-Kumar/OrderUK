import React from 'react';

function Menu({ items, onAdd }) {

  /* ALL CATEGORIES */

  const categories = [

    { id: 'burgers', title: 'Burgers' },

    { id: 'fries', title: 'Fries' },

    { id: 'snacks', title: 'Snacks' },

    { id: 'salads', title: 'Salads' },

    { id: 'cold-drinks', title: 'Cold Drinks' },

    { id: 'happy-meal', title: 'Happy Meal®' },

    { id: 'desserts', title: 'Desserts' },

    { id: 'hot-drinks', title: 'Hot Drinks' },

    { id: 'sauces', title: 'Sauces' },

    { id: 'orbit', title: 'Orbit®' }

  ];

  return (

    <div className="menu-container">

      {categories.map((cat) => {

        const catItems =
          items.filter(
            (item) =>
              item.category === cat.id
          );

        /* HIDE EMPTY */

        if(catItems.length === 0)
          return null;

        return (

          <section
            key={cat.id}
            className="container menu-section"
            id={`menu-${cat.id}`}
          >

            {/* TITLE */}

            <h3 className="menu-category-title">

              {cat.title}

            </h3>

            {/* GRID */}

            <div className="menu-grid">

              {catItems.map((item) => (

                <div
                  key={item.id}
                  className="food-card"
                >

                  {/* LEFT */}

                  <div className="food-info">

                    <div>

                      <h4 className="food-name">

                        {item.name}

                      </h4>

                      <p className="food-desc">

                        {item.desc}

                      </p>

                    </div>

                    <div className="food-price-row">

                      <span className="food-price">

                        £{item.price.toFixed(2)}

                      </span>

                      <button
                        className="add-btn"
                        onClick={() =>
                          onAdd && onAdd(item)
                        }
                      >

                        +

                      </button>

                    </div>

                  </div>

                  {/* RIGHT */}

                  <div className="food-img-container">

                    <img
                      src={item.img}
                      alt={item.name}
                      className="food-img"
                    />

                  </div>

                </div>

              ))}

            </div>

          </section>

        );

      })}

      {/* EMPTY */}

      {items.length === 0 && (

        <div
          className="container"
          style={{
            textAlign:'center',
            padding:'40px 0',
            color:'var(--text-muted)'
          }}
        >

          <i
            className="fa-solid fa-cookie-bite"
            style={{
              fontSize:'48px',
              marginBottom:'16px',
              color:'var(--primary-color)'
            }}
          ></i>

          <p>

            No menu items found
            matching your search.

          </p>

        </div>

      )}

    </div>
  );
}

export default Menu;