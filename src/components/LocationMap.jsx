import React from 'react';

function LocationMap() {

  return (

    <section
      className="container location-section"
      id="map"
    >

      <div className="map-wrapper">

        {/* GOOGLE MAP */}

        <iframe
          title="Google Map"

          className="google-map"

          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19800.801985706293!2d-0.128049!3d51.507351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604c9c2f9f0ab%3A0x1f2c3f1b6d8e2f9!2sMcDonald%27s!5e0!3m2!1sen!2sin!4v1719999999999!5m2!1sen!2sin"

          allowFullScreen=""

          loading="lazy"

          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        {/* INFO CARD */}

        <div className="map-card">

          <h2 className="map-title">
            McDonald’s
          </h2>

          <p className="map-subtitle">
            South London
          </p>

          <p className="map-address">

            Tooley St,
            London Bridge,
            London SE1 2TF,
            United Kingdom

          </p>

          <div className="map-contact">

            <h4>
              Phone Number
            </h4>

            <p>
              +934443-43
            </p>

          </div>

          <div className="map-contact">

            <h4>
              Website
            </h4>

            <p>
              http://mcdonalds.uk/
            </p>

          </div>

        </div>

        {/* LOCATION PIN */}

        <div className="map-pin">

          <i className="fa-solid fa-location-dot"></i>

        </div>

      </div>

    </section>
  );
}

export default LocationMap;