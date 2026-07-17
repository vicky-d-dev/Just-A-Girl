import React from "react";
import Hero from "./Hero";
import TopSellers from "./TopSellers";
import AboutSection from "./AboutSection";
import HotSearch from "./HotSearch";
import TestimonialSection from "./TestimonialSection";
import WhyShop from "./WhyShop";
import FAQ from "./FAQ";
import HomeSearch from "./HomeSearch";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      <div className="home-intro">
        <HomeSearch />
        <Hero />
      </div>
      <WhyShop />
      <TopSellers />
      <AboutSection />
      <HotSearch />
      <TestimonialSection />
      <FAQ />
    </div>
  );
};

export default Home;
