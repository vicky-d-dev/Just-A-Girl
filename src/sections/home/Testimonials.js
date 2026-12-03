import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faQuoteLeft,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import person1 from "../../assets/testimonial/person1.png";
import person2 from "../../assets/testimonial/person2.png";
import person3 from "../../assets/testimonial/person3.png";
import person4 from "../../assets/testimonial/person4.png";
import "../../styles/sections/home/Testimonials.css";

const Testimonial = () => {
  const testimonials = [
    {
      quote:
        "I was honestly surprised by the quality. Everything felt so well curated and premium. Definitely shopping again.",
      img: person1,
      author: "Faustina Chisom",
    },
    {
      quote:
        "Shopping here just feels different. It's smooth, and I always find pieces that match my style perfectly.",
      img: person2,
      author: "Catherina Ada",
    },
    {
      quote:
        "I love how everything is already curated. It makes choosing so much easier and I always feel confident with my picks.",
      img: person3,
      author: "Victoria Ethel",
    },
    {
      quote:
        "Delivery was fast and everything came exactly as expected. No stress, just a really good shopping experience.",
      img: person4,
      author: "Uche Nancy",
    },
    {
      quote:
        "This store just gets it. From beauty to fashion, everything feels intentional and stylish.",
      img: person1,
      author: "Favour Chimdimma",
    },
    {
      quote:
        "One of the few places I actually trust to shop online. Quality, packaging, everything was on point.",
      img: person2,
      author: "Loveth Chidera",
    },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visibleCards = 3;

  const nextSlide = () => {
    if (startIndex + visibleCards < testimonials.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const prevSlide = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  const visibleTestimonials = testimonials.slice(
    startIndex,
    startIndex + visibleCards
  );

  return (
    <div className="testimonial">
      <div className="testimonial-header">
        <h2>What Girls Are Saying</h2>

        <div className="testimonial-buttons">
          <button onClick={prevSlide} disabled={startIndex === 0}>
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <button
            onClick={nextSlide}
            disabled={startIndex + visibleCards >= testimonials.length}
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>
      </div>

      <div className="testimonial-container">
        {visibleTestimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <FontAwesomeIcon icon={faQuoteLeft} className="quote-icon" />
            <p className="testimonial-quote">{item.quote}</p>

            <div className="testimonial-author">
              <img src={item.img} alt={item.author} />
              <span>{item.author}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
