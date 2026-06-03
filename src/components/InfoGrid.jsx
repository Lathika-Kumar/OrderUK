import React from 'react';

function InfoGrid() {

  return (

    <section
      className="container info-section"
      id="information"
    >

      <div className="info-grid">

        {/* DELIVERY COLUMN */}

        <div className="info-col">

          <h4 className="info-col-title">

            <i className="fa-solid fa-motorcycle"></i>

            Delivery Information

          </h4>

          <ul className="info-list">

            <li className="info-item">

              <strong>
                Available Days
              </strong>

              <span>
                Monday - Sunday
                (7 Days a week)
              </span>

            </li>

            <li className="info-item">

              <strong>
                Delivery Hours
              </strong>

              <span>
                07:00 AM - 03:00 AM
              </span>

            </li>

            <li className="info-item">

              <strong>
                Delivery Area
              </strong>

              <span>
                East London,
                Docklands,
                Hackney,
                Bow
              </span>

            </li>

            <li className="info-item">

              <strong>
                Delivery Charge
              </strong>

              <span>
                £2.50
                (Free for orders over £25)
              </span>

            </li>

          </ul>

        </div>

        {/* CONTACT COLUMN */}

        <div className="info-col">

          <h4 className="info-col-title">

            <i className="fa-solid fa-phone"></i>

            Contact Information

          </h4>

          <ul className="info-list">

            <li className="info-item">

              <strong>
                Phone Number
              </strong>

              <span>
                +44 20 7123 4567
              </span>

            </li>

            <li className="info-item">

              <strong>
                Email Support
              </strong>

              <span>
                support@orderuk-mcdonalds.co.uk
              </span>

            </li>

            <li className="info-item">

              <strong>
                Restaurant Address
              </strong>

              <span>
                123 Commercial Road,
                London,
                E1 2BY
              </span>

            </li>

            <li className="info-item">

              <strong>
                Official Web
              </strong>

              <a
                href="#"
                className="info-link"
              >
                mcdonalds-eastlondon.co.uk
              </a>

            </li>

          </ul>

        </div>

        {/* OPERATIONAL TIMES */}

        <div className="info-col dark">

          <h4 className="info-col-title">

            <i className="fa-regular fa-clock"></i>

            Operational Times

          </h4>

          <ul className="info-list">

            <li className="info-item">

              <strong>
                Monday - Thursday
              </strong>

              <span>
                07:00 AM - 02:00 AM
              </span>

            </li>

            <li className="info-item">

              <strong>
                Friday - Saturday
              </strong>

              <span>
                07:00 AM - 03:30 AM
              </span>

            </li>

            <li className="info-item">

              <strong>
                Sunday
              </strong>

              <span>
                08:00 AM - 01:00 AM
              </span>

            </li>

          </ul>

        </div>

      </div>

    </section>

  );
}

export default InfoGrid;