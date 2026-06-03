import React from 'react';

function MenuControls({
  activeCategory,
  onSelectCategory
}) {

const categories = [

  { id: 'all', name: 'Offers' },

  { id: 'burgers', name: 'Burgers' },

  { id: 'fries', name: 'Fries' },

  { id: 'snacks', name: 'Snacks' },

  { id: 'salads', name: 'Salads' },

  { id: 'cold-drinks', name: 'Cold drinks' },

  { id: 'happy-meal', name: 'Happy Meal®' },

  { id: 'desserts', name: 'Desserts' },

  { id: 'hot-drinks', name: 'Hot drinks' },

  { id: 'sauces', name: 'Sauces' },

  { id: 'orbit', name: 'Orbit®' },

  /* NEW SECTION NAVIGATION */

  { id: 'information', name: 'Information' },

  { id: 'map', name: 'Map' },

  { id: 'reviews', name: 'Customer Reviews' },

  { id: 'contact', name: 'Contact Us' },

];

  return (

    <>

      {/* CATEGORY BAR */}

      <div className="categories-bar">

        <div className="container">

          <div className="categories-scroll">

            {categories.map((cat) => (

              <button
  key={cat.id}

  className={`category-tab ${
    activeCategory === cat.id
      ? 'active'
      : ''
  }`}

  onClick={() => {

    if(
      cat.id === 'information' ||
      cat.id === 'map' ||
      cat.id === 'reviews' ||
      cat.id === 'contact'
    ){

      document
        .getElementById(cat.id)
        ?.scrollIntoView({
          behavior:'smooth'
        });

      return;
    }

    onSelectCategory(cat.id);
  }}
>

  {cat.name}

</button>

            ))}

          </div>

        </div>

      </div>

      {/* PAGE NAVIGATION */}

      <div className="section-nav-wrapper">

        <div className="container">

          <div className="section-navigation">

            <a href="#information">
              Information
            </a>

            <a href="#map">
              Map
            </a>

            <a href="#reviews">
              Customer Reviews
            </a>

            <a href="#contact">
              Contact Info
            </a>

          </div>

        </div>

      </div>

    </>

  );
}

export default MenuControls;