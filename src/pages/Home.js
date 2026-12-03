import React from "react";
import Hero from "../sections/home/Hero";
import TopSellers from "../sections/home/TopSellers";
import HomeAbout from "../sections/home/HomeAbout";
import HotSearch from "../sections/home/HotSearch";
import Testimonials from "../sections/home/Testimonials";
import WhyShop from "../sections/home/WhyShop";
import FAQ from "../sections/home/FAQ";
import "../styles/pages/Home.css";

const Home = () => {
  return (
    <div className="home-page">
      <div className="home-intro">
        
        <Hero />
      </div>
      <WhyShop />
      <TopSellers />
      <HomeAbout />
      <HotSearch />
      <Testimonials />
      <FAQ />
    </div>
  );
};

export default Home;
