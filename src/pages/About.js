import AboutIntro from "../sections/about/AboutIntro";
import BrandStory from "../sections/about/BrandStory";
import BrandValues from "../sections/about/BrandValues";
import BrandPromise from "../sections/about/BrandPromise";
import ExploreShop from "../sections/about/ExploreShop";
import "../styles/pages/About.css";

export default function About() {
  return (
    <main className="about">
      <AboutIntro />
      <BrandStory />
      <BrandValues />
      <BrandPromise />
      <ExploreShop />
    </main>
  );
}
