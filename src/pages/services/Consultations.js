import React from "react";
import ServicePageLayout from "../../shared/ServicePageLayout";
import consultationHero from "../../assets/hero/skin5.jpg";
import routineImage from "../../assets/glow-room/skin7.webp";
import goalsImage from "../../assets/glow-room/skin11.webp";
import recommendationsImage from "../../assets/glow-room/skin3.jpg";

const Consultations = () => {
  return (
    <ServicePageLayout
      eyebrow="Beauty  Consultations for Your Skin Goals"
      heroImage={consultationHero}
      heroAlt="Beauty consultation service"
      title="Beauty consultations"
      intro="Get help choosing products that fit your skin goals, routine, and comfort level so shopping feels guided instead of overwhelming."
      sections={[
        {
          heading: "Routine support",
          body: "We help you build a simple routine around the basics, from cleansers and serums to moisturizers and sunscreen, so each step feels clear and intentional.",
          image: routineImage,
        },
        {
          heading: "Skin-goal guidance",
          body: "Whether you are focused on hydration, glow, dark spots, acne support, or sensitivity, this service helps narrow your options to what actually fits your needs.",
          image: goalsImage,
        },
        {
          heading: "Product recommendations",
          body: "When you are not sure what to pick, we can guide you toward products that work well together so you can shop with more confidence.",
          image: recommendationsImage,
          to: "/contact-us",
          cta: "Get beauty help",
        },
      ]}
    />
  );
};

export default Consultations;
