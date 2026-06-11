import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Review from "./Review";

const starterTestimonials = [
  {
    id: 1,
    name: "Anu",
    location: "Delhi",
    rating: 5,
    text: "Travel Wise made our Manali trip unforgettable! The vehicle rental process was smooth and the budget dashboard helped us track expenses perfectly.",
    image: "/t/anu.jpg",
  },
  {
    id: 2,
    name: "Rohit Thakur",
    location: "Mumbai",
    rating: 5,
    text: "Amazing experience! The motorcycle rental to Spiti Valley was the highlight of our adventure. Highly recommended for thrill seekers.",
    image: "/t/rohit.jpg",
  },
  {
    id: 3,
    name: "Jyoti",
    location: "Bangalore",
    rating: 5,
    text: "The customer support is incredible! They helped us with everything from vehicle selection to trip planning. Best travel companion app!",
    image: "/t/jyoti.jpg",
  },
  {
    id: 4,
    name: "Vivek Kumar",
    location: "Pune",
    rating: 4,
    text: "Great platform for planning Himalayan trips. The vehicle options are diverse and the booking process is straightforward.",
    image: "/t/vivek.jpg",
  },
];

export default function Testimonials({ id = "testimonials" }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [testimonials, setTestimonials] = useState(starterTestimonials);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const handleSubmitReview = (newReview) => {
    setTestimonials((prev) => [newReview, ...prev]);
    setCurrentIndex(0);
  };

  return (
    <section id={id} className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What Our Travelers Say</h2>
          <p className="section-subtitle">
            Join thousands of happy adventurers who have trusted Travel Wise
          </p>
        </div>

        <div className="testimonial-layout">
          {/* Review Form - Left Side */}
          <Review onSubmitReview={handleSubmitReview} showTitle={true} />

          {/* Testimonials Carousel - Right Side */}
          <div className="testimonials-carousel-container">
            <div className="testimonials-carousel">
              {testimonials.map((testimonial, index) => (
                <article
                  key={testimonial.id}
                  className={`testimonial-card ${
                    index === currentIndex ? "active" : ""
                  }`}
                >
                  <div className="testimonial-badge">
                    <span className="badge-text">⭐ Verified Traveler</span>
                  </div>

                  <div className="testimonial-top-row">
                    <img
                      className="testimonial-photo"
                      src={testimonial.image || "/t/anu.jpg"}
                      alt={testimonial.name}
                      onError={(e) => {
                        e.currentTarget.src = "/t/anu.jpg";
                      }}
                    />
                    <div className="testimonial-rating">
                      {Array.from({ length: testimonial.rating }).map(
                        (_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className="star-icon"
                            fill="currentColor"
                          />
                        ),
                      )}
                    </div>
                  </div>

                  <p className="testimonial-text">"{testimonial.text}"</p>

                  <div className="testimonial-author">
                    <div className="author-info">
                      <div className="author-name">{testimonial.name}</div>
                      <div className="author-location">
                        📍 {testimonial.location}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="carousel-controls">
          <button
            className="carousel-btn prev-btn"
            onClick={prev}
            aria-label="Previous review"
            title="Previous"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="carousel-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentIndex ? "active" : ""}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            className="carousel-btn next-btn"
            onClick={next}
            aria-label="Next review"
            title="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
