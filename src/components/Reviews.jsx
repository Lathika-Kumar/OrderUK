import React from 'react';

function Reviews() {

  const reviews = [

    {
      id:1,

      name:'St Glx',

      location:'South London',

      date:'24th September, 2023',

      review:
        'The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonalds standard — hot and satisfying.'
    },

    {
      id:2,

      name:'St Glx',

      location:'South London',

      date:'24th September, 2023',

      review:
        'The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonalds standard — hot and satisfying.'
    },

    {
      id:3,

      name:'St Glx',

      location:'South London',

      date:'24th September, 2023',

      review:
        'The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonalds standard — hot and satisfying.'
    }

  ];

  return (

    <section
      className="reviews-section"
      id="reviews"
    >

      <div className="container">

        {/* TOP ROW */}

        <div className="reviews-top">

          <h2 className="reviews-title">

            Customer Reviews

          </h2>

          <div className="reviews-arrows">

            <button className="review-arrow">

              <i className="fa-solid fa-chevron-left"></i>

            </button>

            <button className="review-arrow">

              <i className="fa-solid fa-chevron-right"></i>

            </button>

          </div>

        </div>

        {/* REVIEW GRID */}

        <div className="reviews-grid">

          {reviews.map((review)=>(

            <div
              className="review-card"
              key={review.id}
            >

              {/* HEADER */}

              <div className="review-header">

                <div className="review-user">

                  <div className="review-avatar">

                    SG

                  </div>

                  <div>

                    <h4 className="review-name">

                      {review.name}

                    </h4>

                    <p className="review-location">

                      {review.location}

                    </p>

                  </div>

                </div>

                <div className="review-date">

                  <div className="review-stars">

                    ★★★★★

                  </div>

                  <p>

                    {review.date}

                  </p>

                </div>

              </div>

              {/* REVIEW TEXT */}

              <p className="review-text">

                {review.review}

              </p>

            </div>

          ))}

        </div>

        {/* BOTTOM RATING */}

        <div className="reviews-rating">

          <h2>

            3.4

          </h2>

          <div className="rating-stars">

            ★★★★★

          </div>

          <p>

            1,360 reviews

          </p>

        </div>

      </div>

    </section>
  );
}

export default Reviews;