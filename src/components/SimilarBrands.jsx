/* import React from "react";

import MCD from "../assets/MCD.png";
import PAPA from "../assets/PAPA.png";
import KFC from "../assets/KFC.png";
import TEXAS from "../assets/TEXAS.png";
import BURGERKING from "../assets/BURGERKING.png";
import SHARWARMA from "../assets/SHARWARMA.jpg";

function SimilarBrands() {

  const brands = [

    {
      name: "McDonald's London",
      image: MCD
    },

    {
      name: "Papa Johns",
      image: PAPA
    },

    {
      name: "KFC West London",
      image: KFC
    },

    {
      name: "Texas Chicken",
      image: TEXAS
    },

    {
      name: "Burger King",
      image: BURGERKING
    },

    {
      name: "Shaurma 1",
      image: SHARWARMA
    }

  ];

  return (

    <section className="similar-section">

      <h2 className="similar-title">
        Similar Restaurants
      </h2>

      <div className="similar-grid">

        {brands.map((brand,index)=>(

          <div
            className="similar-card"
            key={index}
          >

            <div className="similar-image-box">

              <img
                src={brand.image}
                alt={brand.name}
                className="similar-image"
              />

            </div>

            <div className="similar-footer">
              {brand.name}
            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default SimilarBrands; */