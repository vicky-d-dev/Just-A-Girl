import React from "react";
import { Link } from "react-router-dom";
import abtImage from "../../assets/hero/about-section.png";
import "../../styles/sections/home/HomeAbout.css";

const HomeAbout = () => {
  return (
    <section className="about-section">
      <div className="about-image">
        <img src={abtImage} alt="About Just A Girl" />
      </div>

      <div className="about-content">
        <h2>About Just A Girl</h2>
        <p>
          Just A Girl is more than just an online store - it is a curated space
          created to celebrate femininity, confidence, and personal style. We
          bring together beauty, fashion, and lifestyle essentials in one
          seamless shopping experience.
        </p>

        <p>
          Our collection is thoughtfully selected to reflect both trendy and
          timeless pieces, helping every girl express herself with ease,
          confidence, and elegance. At Just A Girl, shopping is not only about
          what you buy - it is about how you feel while discovering pieces that
          truly match your vibe.
        </p>

        <Link className="about-btn" to="/aboutUs">
          Learn More
        </Link>
      </div>
    </section>
  );
};

export default HomeAbout;
