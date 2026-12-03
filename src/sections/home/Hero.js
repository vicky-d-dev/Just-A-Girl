import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import home from "../../assets/hero/home2.jpg";
import skincare from "../../assets/hero/skin3.jpg";
import fashion from "../../assets/hero/fash1.jpg";
import accessories from "../../assets/hero/access6.jpg";
import roomDecor from "../../assets/hero/decor7.jpg";
import "../../styles/sections/home/Hero.css";

const SLIDES = [
  {
    image: home,
    subheading: "She's Just A Girl, a girl who loves to shine",
    title: "A Space Made For Her Glow",
    description:
      "Step into Just A Girl, a curated world of beauty, fashion, and feminine elegance. Thoughtfully selected little luxuries designed to make you feel seen, stylish, and effortlessly special.",
    buttonText: "Start Exploring",
    link: "/shop",
  },
  {
    image: skincare,
    title: "Glow Starts Here",
    description:
      "Discover skincare essentials that soothe, nourish, and brighten because your glow deserves gentle care and thoughtful indulgence, every single day.",
    buttonText: "Shop Skincare",
    link: "/skinsanctuary",
  },
  {
    image: accessories,
    title: "Finish Every Look With Grace",
    description:
      "From dainty details to statement pieces, explore accessories that elevate your style, soft, chic, and effortlessly you.",
    buttonText: "View Accessories",
    link: "/accessories",
  },
  {
    image: fashion,
    title: "Dress With Confidence",
    description:
      "Step into styles that empower you, heels that turn heads, bags that speak elegance, and fashion that feels like confidence.",
    buttonText: "Explore Fashion",
    link: "/fashionedits",
  },
  {
    image: roomDecor,
    title: "Make Your Space A Mood",
    description:
      "Create a soft, stylish sanctuary with dreamy decor and aesthetic finds that feel uniquely you, calm, cozy, and beautifully personal.",
    buttonText: "Style My Space",
    link: "/girlyspacedecor",
  },
];

const Hero = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimate(false);

      setTimeout(() => {
        setSlideIndex((current) => (current + 1) % SLIDES.length);
        setAnimate(true);
      }, 200);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const currentSlide = SLIDES[slideIndex];

  return (
    <div className="slider-wrapper">
      <div
        className="slider"
        style={{ backgroundImage: `url(${currentSlide.image})` }}
      >
        <div className="slider-content">
          <div className="slide-overlay">
            <div className="overlay-inner">
              {currentSlide.subheading && (
                <p
                  className={`subheading ${
                    animate ? "fade-in fade-subheading" : "hidden-text"
                  }`}
                >
                  {currentSlide.subheading}
                </p>
              )}
              <h1
                className={`${animate ? "fade-in fade-title" : "hidden-text"}`}
              >
                {currentSlide.title}
              </h1>
              <p
                className={`description ${
                  animate ? "fade-in fade-description" : "hidden-text"
                }`}
              >
                {currentSlide.description}
              </p>
              <button
                className={`${animate ? "fade-in fade-button" : "hidden-text"}`}
                onClick={() => navigate(currentSlide.link)}
              >
                {currentSlide.buttonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

