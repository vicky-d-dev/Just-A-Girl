import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faShieldAlt,
  faCheckCircle
} from "@fortawesome/free-solid-svg-icons";

import "../../styles/sections/home/WhyShop.css";

const WhyShop = () => {
  const trustItems = [
    {
      icon: faHeart,
      title: "Curated for Her",
      description:
        "Beauty, fashion, and decor picks chosen to feel personal, feminine, and easy to love."
    },
    {
      icon: faCheckCircle,
      title: "Quality You Can Trust",
      description:
        "Carefully selected pieces and products that help shopping feel more confident and worth it."
    },
    {
      icon: faShieldAlt,
      title: "Easy, Feel-Good Shopping",
      description:
        "From browsing to checkout, everything is designed to feel simple, smooth, and stress-free."
    }
  ];

  return (
    <section className="whyshop-section">
      <div className="whyshop-header">
        <h2>Why Girls Love It Here</h2>
        <p>Thoughtful picks, trusted quality, and a shopping experience that feels soft and easy.</p>
      </div>

      <div className="whyshop-grid">
        {trustItems.map((item, index) => (
          <div className="whyshop-card" key={index}>
            
            <FontAwesomeIcon icon={item.icon} className="whyshop-icon" />

            <h3>{item.title}</h3>
            <p>{item.description}</p>

          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyShop;
